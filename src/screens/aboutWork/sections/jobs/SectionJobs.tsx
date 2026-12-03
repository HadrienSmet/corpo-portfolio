import { RefObject, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { Carousel, SCALE } from "@/components";
import { Experience, EXPERIENCE_TYPE, JOBS } from "@/data";
import { useElementVisibility, useWindowSize } from "@/hooks";

import { ExperienceCard, FutureExperienceCard } from "./card";
import "./sectionJobs.scss";

/** Vertical space the carousel adds around its items (padding-top + extra wrapper space) */
const CAROUSEL_VERTICAL_OFFSET = 16 + 2 + 8;

/**
 * Computes the item height so that the active (scaled) card fills
 * the available height of the given container.
 */
const useJobDimensions = (containerRef: RefObject<HTMLDivElement | null>) => {
    const [itemHeight, setItemHeight] = useState(0);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const observer = new ResizeObserver(([entry]) => {
            const availableHeight = entry.contentRect.height - CAROUSEL_VERTICAL_OFFSET;
            setItemHeight(Math.max(availableHeight / SCALE.max, 0));
        });

        observer.observe(container);
        return () => observer.disconnect();
    }, [containerRef]);

    return (itemHeight);
};

export const SectionJobs = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const { elementRef } = useElementVisibility({});
    const { t } = useTranslation();
    const { width } = useWindowSize();

    const onClick = (num: number) => setActiveIndex(num);

    const containerRef = useRef<HTMLDivElement>(null);
    const itemHeight = useJobDimensions(containerRef);

    const renderItem = (exp: Experience) => {
        if (exp.type === EXPERIENCE_TYPE.past) {
            return (
                <ExperienceCard
                    {...exp.item}
                    itemHeight={itemHeight}
                />
            );
        }

        return (
            <FutureExperienceCard
                {...exp.item}
                itemHeight={itemHeight}
            />
        );
    };

    return (
        <section
            className="section-experiences"
            ref={elementRef}
        >
            <h2>{t("experiences.title")}</h2>
            <div
                className="experiences-container"
                ref={containerRef}
            >
                <Carousel
                    items={JOBS}
                    itemHeight={itemHeight}
                    itemWidth={Math.min(width * .75, 1300)}
                    index={activeIndex}
                    onClick={onClick}
                    renderItem={renderItem}
                />
            </div>
        </section>
    );
};
