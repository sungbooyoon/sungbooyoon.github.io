export type ImageInput = {
    src: ImageMetadata | string;
    alt?: string;
    caption?: string;
    /** Page with more about the image, linked from the caption. */
    href?: string;
};

export type Link = {
    text: string;
    href: string;
};

export type NewsItem = {
    date: string;
    text: string;
    /** Korean text. Without it, the Korean page shows the English one. */
    textKo?: string;
};

export type Hero = {
    title?: string;
    text?: string;
    image?: ImageInput;
    images?: ImageInput[];
    actions?: Link[];
};

export type SubscribeForm = {
    action: string;
    emailFieldName?: string;
    hiddenFields?: { name: string; value: string }[];
    honeypotFieldName?: string;
};

export type Subscribe = {
    enabled?: boolean;
    title?: string;
    text?: string;
    form?: SubscribeForm;
};

export type SiteConfig = {
    website: string;
    avatar?: ImageInput;
    title: string;
    subtitle?: string;
    email?: string;
    description: string;
    image?: ImageInput;
    headerNavLinks?: Link[];
    footerNavLinks?: Link[];
    socialLinks?: Link[];
    hero?: Hero;
    subscribe?: Subscribe;
    postsPerPage?: number;
    projectsPerPage?: number;
};
