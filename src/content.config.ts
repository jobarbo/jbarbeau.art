import {defineCollection, z} from "astro:content";
import {glob} from "astro/loaders";

// ---------- Page builder blocks (collection pages, /work/<slug>) ----------
// Every text field has an optional …Fr twin; the French page falls back to English.

const optional = z.string().optional().nullable();

const textBlock = z.object({
	type: z.literal("text"),
	heading: optional,
	headingFr: optional,
	body: z.string(),
	bodyFr: optional,
});

const textImageBlock = z.object({
	type: z.literal("textImage"),
	heading: optional,
	headingFr: optional,
	body: z.string(),
	bodyFr: optional,
	image: z.string(),
	alt: optional,
	caption: optional,
	captionFr: optional,
	imagePosition: z.enum(["left", "right"]).default("right"),
});

const galleryBlock = z.object({
	type: z.literal("gallery"),
	images: z.array(z.object({src: z.string(), alt: optional, caption: optional, captionFr: optional})).default([]),
	columns: z.coerce.number().int().min(2).max(4).default(3),
});

const imageBlock = z.object({
	type: z.literal("image"),
	src: z.string(),
	alt: optional,
	caption: optional,
	captionFr: optional,
	width: z.enum(["column", "wide", "full"]).default("wide"),
});

const sliderBlock = z.object({
	type: z.literal("slider"),
	images: z.array(z.string()).default([]),
});

const quoteBlock = z.object({
	type: z.literal("quote"),
	text: z.string(),
	textFr: optional,
	cite: optional,
});

const videoBlock = z.object({
	type: z.literal("video"),
	url: z.string(),
	caption: optional,
	captionFr: optional,
});

const liveWorkBlock = z.object({
	type: z.literal("liveWork"),
	url: z.string(),
	urlParam: optional,
	aspectRatio: optional,
	caption: optional,
	captionFr: optional,
});

const factsBlock = z.object({
	type: z.literal("facts"),
	items: z.array(z.object({label: z.string(), labelFr: optional, value: z.string(), valueFr: optional})).default([]),
});

export const blockSchema = z.discriminatedUnion("type", [
	textBlock,
	textImageBlock,
	galleryBlock,
	imageBlock,
	sliderBlock,
	quoteBlock,
	videoBlock,
	liveWorkBlock,
	factsBlock,
]);

const project = defineCollection({
	loader: glob({
		pattern: "**/*.md",
		base: "./src/content/project",
	}),
	schema: z.object({
		title: z.string(),
		publishDate: z.coerce.date(),
		subtitle: z.string().optional(),
		subtitleFr: z.string().optional(),
		description: z.string(),
		descriptionFr: z.string().optional(),
		excerpt: z.string().optional(),
		excerptFr: z.string().optional(),
		url: z.string(),
		isRedeemable: z.boolean().optional(),
		redeemUrl: z.string().optional(),
		images: z.array(z.string()).optional(),
		slider: z.array(z.string()).optional(),
		image: z.string().optional(),
		// collection page
		hasPage: z.boolean().default(true),
		cover: z.string().optional().nullable(),
		blocks: z.array(blockSchema).optional().nullable(),
	}),
});

const collectionPreview = defineCollection({
	loader: glob({
		pattern: "**/*.md",
		base: "./src/content/collection-preview",
	}),
	schema: z.object({
		title: z.string(),
		images: z.array(z.string()).optional(),
	}),
});

const blog = defineCollection({
	loader: glob({
		pattern: "**/*.{md,mdx}",
		base: "./src/content/blog",
	}),
	schema: z.object({
		title: z.string(),
		pubDate: z.coerce.date(),
		substackUrl: z.string(),
		image: z.string().optional(),
		excerpt: z.string().optional(),
		draft: z.boolean().default(false),
	}),
});

export const collections = {project, collectionPreview, blog};

