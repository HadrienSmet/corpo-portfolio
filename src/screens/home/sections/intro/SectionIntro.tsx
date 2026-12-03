import { useTranslation } from "react-i18next";

import { Download } from "@/assets";
import { getCvPath } from "@/data";
import { useCssVariable, useElementVisibility } from "@/hooks";

import "./sectionIntro.scss";

const DEVELOPPER_NAME = "Hadrien Smet";
export const SectionIntro = () => {
	const iconClr = useCssVariable("--clr-txt");
    const { elementRef: titleRef } = useElementVisibility({});
    const { elementRef: linkRef } = useElementVisibility({});
    const { i18n, t } = useTranslation();

    return (
        <section className="intro">
            <div className="intro-title-container">
                <h1
                    className="intro-title"
                    ref={titleRef}
                >
                    <span className="developper-name">{DEVELOPPER_NAME}</span>
                    <span className="profession">{t("profession")}</span>
                </h1>
            </div>

            <div
                className="cv-row"
                ref={linkRef}
            >
                <a
                    href={getCvPath(i18n.language)}
                    download
                >
                    <Download color={iconClr} />
					<span>cv</span>
                </a>
            </div>
        </section>
    );
};
