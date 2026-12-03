export const LOGO_SHAPE = {
    circle: "circle",
    square: "square",
} as const;
export type LogoShape = typeof LOGO_SHAPE[keyof typeof LOGO_SHAPE];
export type JobItem = {
    readonly company: string;
    readonly descriptionsAmount: number;
    readonly id: string;
    readonly logoShape: LogoShape;
    readonly period: {
        readonly end?: string;
        readonly start: string;
    };
    readonly stacks: Array<string>;
    readonly title: string;
};
export const EXPERIENCE_TYPE = {
    past: "past",
    future: "future",
} as const;
type PastExperience = {
    type: typeof EXPERIENCE_TYPE["past"];
    item: JobItem;
};
type FutureExperience = {
    type: typeof EXPERIENCE_TYPE["future"];
    item: { readonly i18nKey: string };
};
export type Experience =
    | PastExperience
    | FutureExperience
export const JOBS: Array<Experience> = [
    {
        item: {
            company: "Reach Up",
            id: "reachup",
            logoShape: LOGO_SHAPE.circle,
            descriptionsAmount: 3,
            period: {
                start: "31/10/2023",
                end: "30/09/2025",
            },
            stacks: ["React", "React-Native", "TypeScript", "NodeJS", "AWS"],
            title: "Front-end developer",
        },
        type: EXPERIENCE_TYPE.past,
    },
    {
        item: {
            company: "Funds For Good",
            id: "ffg",
            logoShape: LOGO_SHAPE.square,
            descriptionsAmount: 3,
            period: {
                start: "01/04/2026",
                end: "30/06/2026",
            },
            stacks: ["React", "TypeScript", "Mantine", "NodeJS", "AWS"],
            title: "Full-Stack Developer",
        },
        type: EXPERIENCE_TYPE.past,
    },
    {
        item: {
            company: "AI Practice",
            id: "aipractice",
            logoShape: LOGO_SHAPE.circle,
            descriptionsAmount: 4,
            period: {
                start: "01/07/2026",
                end: "31/12/2026",
            },
            stacks: ["React", "TypeScript", "Mantine", "NodeJS", "AWS"],
            title: "Full-Stack Developer",
        },
        type: EXPERIENCE_TYPE.past,
    },
    {
        item: {
            i18nKey: "experiences.future",
        },
        type: EXPERIENCE_TYPE.future,
    },
];
