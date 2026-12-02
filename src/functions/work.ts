import type {CollectionEntry} from "astro:content";
import type {Locale} from "../i18n";

type Work = CollectionEntry<"project">;

/** /work/<slug> or /fr/work/<slug> */
export const workHref = (work: Work, locale: Locale = "en") => `${locale === "fr" ? "/fr" : ""}/work/${work.id}`;

/** Release year: a series shows only its year (blog posts show a full "Posted" date) */
export const workYear = (work: Work) => {
	const date = new Date(work.data.publishDate);
	return {date, year: String(date.getFullYear())};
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
