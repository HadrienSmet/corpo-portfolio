const CV_PATHS: Record<string, string> = {
    en: "/docs/cv_hadrien-smet_fullstack-developer.pdf",
    fr: "/docs/cv_hadrien-smet_developpeur-fullstack.pdf",
    nl: "/docs/cv_hadrien-smet_fullstack-developer_nl.pdf",
};

/** Path of the CV matching the given locale (falls back to the English version) */
export const getCvPath = (locale: string) => CV_PATHS[locale] ?? CV_PATHS.en;
