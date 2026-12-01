import type {CollectionEntry} from "astro:content";
import type {Locale} from "../i18n";

type Work = CollectionEntry<"project">;

const pad = (n: number) => String(n).padStart(2, "0");

/** /work/<slug> or /fr/work/<slug> */
export const workHref = (work: Work, locale: Locale = "en") => `${locale === "fr" ? "/fr" : ""}/work/${work.id}`;

/** Camera date stamp from the publish date: ’24 03 07 */
export const workStamp = (work: Work) => {
	const date = new Date(work.data.publishDate);
	return {date, stamp: `’${pad(date.getFullYear() % 100)} ${pad(date.getMonth() + 1)} ${pad(date.getDate())}`};
};

/** "March 2024 - Show: Under Neith - Hosted by: Foundation" → "Under Neith · Foundation" */
export const workVenue = (work: Work, locale: Locale = "en") => {
	const subtitle = (locale === "fr" && work.data.subtitleFr) || work.data.subtitle || "";
	return subtitle
		.split(/\s+-\s+/)
		.slice(1)
		.map((part) => part.replace(/^[^:]{2,24}:\s*/, "").replace(/\.$/, "").trim())
		.filter(Boolean)
		.join(" · ");
};

/** Shared view-transition name: home row ↔ collection page */
export const vtName = (work: Work) => `piece-${work.id.replace(/[^a-z0-9-]/gi, "-")}`;
