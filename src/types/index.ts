export interface Project {
    slug: string;
    title: string;
    description: string;
    detailDescription?: string;
    objective?: string;
    problemSolution?: string;
    features?: { title: string; description: string }[];
    featuresTitle?: string;
    modules?: { title: string; items: string[] }[];
    architecture?: { summary: string; steps: string[] };
    architectureTitle?: string;
    indicators?: string[];
    projectStatus?: { label: string; value: string }[];
    statusDescription?: string;
    machineLearning?: string;
    dataModel?: {
        description: string;
        groups: { title: string; tables: string[] }[];
    };
    participation?: string;
    collaborative?: boolean;
    projectLabel?: string;
    image: string;
    imageAlt?: string;
    technologies: string[];
    technologyGroups?: { title: string; technologies: string[] }[];
    cardTechnologies?: string[];
    cardBadges?: string[];
    demoUrl?: string;
    githubUrl?: string;
    repositoryLinks?: { label: string; url: string; ariaLabel: string }[];
    featured: boolean;
}

export interface Metadata {
    title: string;
    description: string;
    keywords?: string[];
    author?: string;
    ogImage?: string;
}
