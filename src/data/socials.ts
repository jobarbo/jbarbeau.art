import type {iconPaths} from "../functions/IconPaths";

/** Contact & social links — shared by the hero, the sidebar and the footer. */
export const EMAIL = "barbeau.jonathan@gmail.com";

export const socialLinks: {label: string; href: string; icon: keyof typeof iconPaths}[] = [
	{label: "Email", href: `mailto:${EMAIL}`, icon: "email"},
	{label: "Instagram", href: "https://www.instagram.com/jbarbeau.art/", icon: "instagram"},
	{label: "X / Twitter", href: "https://twitter.com/JBarbeau_Art", icon: "twitter-logo"},
	{label: "Facebook", href: "https://www.facebook.com/barbeaucodeart", icon: "facebook"},
	{label: "Twitch", href: "https://twitch.tv/jbarbeau_art", icon: "twitch-logo"},
	{label: "TikTok", href: "https://www.tiktok.com/@jbarbeau.art", icon: "tiktok"},
	{label: "GitHub", href: "https://github.com/jobarbo", icon: "github-logo"},
	{label: "YouTube", href: "https://www.youtube.com/@JoBarbo", icon: "youtube-logo"},
	{label: "Linktree", href: "https://linktr.ee/jobarbo", icon: "linktree-logo"},
];
