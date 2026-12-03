import React, { useRef, useEffect, useState } from "react";

import { SCALE } from "./carousel.constants";
import { CarouselItem } from "./item";
import "./carousel.scss";

const PADDING_INLINE = 16 as const;
/** Time (ms) without mouse activity before the navigation overlay fades out */
const OVERLAY_HIDE_DELAY = 1500 as const;
/** Minimum share of the carousel that must be on screen for the navigation overlay to show */
const OVERLAY_VISIBILITY_THRESHOLD = 0.75 as const;

type Side = "prev" | "next";

type CarouselProps<T> = {
    readonly index: number;
    readonly items: Array<T>;
    readonly itemHeight: number;
    readonly itemWidth: number;
    readonly onClick?: (index: number) => void;
    readonly perspective?: boolean;
    readonly renderItem: (item: T, isActive: boolean) => React.ReactNode;
};
export const Carousel = <T,>({
    items,
    itemHeight,
    itemWidth,
    index,
    onClick,
    perspective = true,
    renderItem,
}: CarouselProps<T>) => {
    const [scrollLeft, setScrollLeft] = useState(0);

    const containerRef = useRef<HTMLDivElement>(null);
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current || !wrapperRef.current) return;

        const wrapperWidth = wrapperRef.current.clientWidth;
        const sidePadding = (wrapperWidth - itemWidth) / 2;

        containerRef.current.style.paddingInline = "0px";
        containerRef.current.style.paddingInline = `${sidePadding}px`;

        containerRef.current.scrollTo({
            left: itemWidth * index,
            behavior: "smooth",
        });
    }, [index, itemWidth]);
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleScroll = () => setScrollLeft(container.scrollLeft);

        container.addEventListener("scroll", handleScroll);
        return () => container.removeEventListener("scroll", handleScroll);
    }, []);

    const canGoPrev = index > 0;
    const canGoNext = index < items.length - 1;

    const [hoveredSide, setHoveredSide] = useState<Side | null>(null);
    const hideTimeoutRef = useRef<number | undefined>(undefined);
    const isMostlyVisibleRef = useRef(false);

    const getSide = (clientX: number): Side | null => {
        const wrapper = wrapperRef.current;
        if (!wrapper) return null;

        // When only one direction is available, the whole carousel leads there
        if (!canGoPrev) return canGoNext ? "next" : null;
        if (!canGoNext) return "prev";

        const rect = wrapper.getBoundingClientRect();
        return clientX < rect.left + rect.width / 2 ? "prev" : "next";
    };
    const revealOverlay = (clientX: number) => {
        if (!onClick || !isMostlyVisibleRef.current) return;

        setHoveredSide(getSide(clientX));
        window.clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = window.setTimeout(() => setHoveredSide(null), OVERLAY_HIDE_DELAY);
    };
    const hideOverlay = () => {
        window.clearTimeout(hideTimeoutRef.current);
        setHoveredSide(null);
    };
    const onWrapperClick = (event: React.MouseEvent<HTMLDivElement>) => {
        if (!onClick) return;
        // Ignore clicks that end a text selection
        if (window.getSelection()?.toString()) return;

        const side = getSide(event.clientX);
        if (side === "prev") onClick(index - 1);
        if (side === "next") onClick(index + 1);
    };

    useEffect(() => () => window.clearTimeout(hideTimeoutRef.current), []);
    // The overlay is only shown once enough of the carousel is on screen
    useEffect(() => {
        const wrapper = wrapperRef.current;
        if (!wrapper) return;

        const observer = new IntersectionObserver(([entry]) => {
            isMostlyVisibleRef.current = entry.intersectionRatio >= OVERLAY_VISIBILITY_THRESHOLD;
            if (!isMostlyVisibleRef.current) {
                window.clearTimeout(hideTimeoutRef.current);
                setHoveredSide(null);
            }
        }, { threshold: [0, OVERLAY_VISIBILITY_THRESHOLD, 1] });

        observer.observe(wrapper);
        return () => observer.disconnect();
    }, []);
    // Hide the overlay of a side that can no longer be navigated to
    useEffect(() => {
        if ((hoveredSide === "prev" && !canGoPrev) || (hoveredSide === "next" && !canGoNext)) {
            setHoveredSide(null);
        }
    }, [hoveredSide, canGoPrev, canGoNext]);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        if (!wrapper || !onClick) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            const rect = wrapper.getBoundingClientRect();
            const isOnScreen = rect.top < window.innerHeight && rect.bottom > 0;
            if (!isOnScreen) return;

            if (event.key === "ArrowLeft" && index > 0) onClick(index - 1);
            if (event.key === "ArrowRight" && index < items.length - 1) onClick(index + 1);
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [index, items.length, onClick]);

    const wrapperHeight = (itemHeight * SCALE.max) + (16 + 2 + 8);

    return (
        <div
            className={`carousel-wrapper ${hoveredSide ? "navigable" : ""}`}
            onClick={onWrapperClick}
            onMouseLeave={hideOverlay}
            onMouseMove={(event) => revealOverlay(event.clientX)}
            onWheel={(event) => revealOverlay(event.clientX)}
            ref={wrapperRef}
            style={{ minHeight: wrapperHeight}}
        >
            <div
                className="carousel"
                ref={containerRef}
                style={{
                    minHeight: wrapperHeight,
                    paddingTop: PADDING_INLINE,
                }}
            >
                {items.map((item, i) => (
                    <CarouselItem
                        i={i}
                        index={index}
                        item={item}
                        itemHeight={itemHeight}
                        itemWidth={itemWidth}
                        key={i}
                        perspective={perspective}
                        renderItem={renderItem}
                        scrollLeft={scrollLeft}
                        wrapperRef={wrapperRef}
                    />
                ))}
            </div>
            {onClick && (["prev", "next"] as const).map((side) => (
                <div
                    aria-hidden="true"
                    className={`carousel__overlay carousel__overlay--${side} ${hoveredSide === side ? "visible" : ""}`}
                    key={side}
                >
                    <svg viewBox="0 0 24 24">
                        <path d={side === "prev" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} />
                    </svg>
                </div>
            ))}
        </div>
    );
};
