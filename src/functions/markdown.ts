import {marked} from "marked";

/**
 * Markdown → HTML for collection texts (statements, page-builder blocks).
 * `<canvas>` is written literally in some statements: keep it as text.
 * `||==NOTES==||` on its own line becomes a small "Notes" heading.
 */
export async function renderMarkdown(source: string, notesLabel = "Notes"): Promise<string> {
	const html = await marked(source ?? "");
	return html
		.replace(/<canvas>/gi, "&lt;canvas&gt;")
		.replace(/<\/canvas>/gi, "&lt;/canvas&gt;")
		.replace(/<p>\s*\|\|==NOTES==\|\|\s*<\/p>/g, `<h4 class="piece__notes">${notesLabel}</h4>`);
}

/** Pick the French value when the page is in French and one exists, else the English one. */
export function pick<T>(fr: boolean, en: T, frValue?: T | null): T {
	return fr && frValue ? frValue : en;
}
