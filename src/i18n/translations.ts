/**
 * UI translations for EN and FR.
 * Use with: t(locale, 'key') or t(locale, 'key', { param: 'value' })
 */
export type Locale = "en" | "fr";

export const translations = {
	en: {
		nav: {
			menu: "Menu",
			langSwitch: "Français",
			blog: "Blog",
			cv: "Artist CV",
			collections: "Collections",
			live: "Live work",
			themeDark: "night",
			themeLight: "day",
			language: "Language",
			newTab: "(opens in a new tab)",
			theme: "Theme",
			close: "Close",
			localTime: "Québec",
		},
		footer: {
			designed: "Designed & Developed in Québec City",
			copyright: "© {year} Jonathan Barbeau",
		},
		hero: {
			title: "Jonathan Barbeau",
			subtitle: "Algorithmic Artist based in Québec City",
			cta: "View my Artist Curriculum",
			ctaHref: "/docs/artist-cv",
			profileAlt: "Jonathan Barbeau, algorithmic artist",
			newVariations: "Mutate",
			fullscreen: "Fullscreen",
			copyHash: "Copy full hash",
			tagline: "When something disappears, what happens to its influence?",
			live: "Live",
			elapsed: "elapsed",
			cvLink: "View my artist CV",
			socialsLabel: "Social networks",
			bioMore: "Read the full bio",
			bioLabel: "About the artist",
		},
		home: {
			metaTitle: "Jonathan Barbeau | Algorithmic Artist",
			metaDescription:
				"Algorithmic artist based in Québec City. I write code as a creative medium — building generative systems where structure, randomness, and repetition produce unexpected visual outcomes.",
		},
		blog: {
			title: "Blog",
			metaTitle: "Blog | J Barbeau",
			metaDescription: "Articles and updates from Jonathan Barbeau — algorithmic art, creative process, exhibitions, and new releases.",
			loadError: "Unable to load blog posts at this time. Please check back later.",
			readPost: "Read full post →",
			viewOnSubstack: "View on Substack ↗",
			backToBlog: "← Back to all posts",
			allPosts: "All posts",
			writtenBy: "By Jonathan Barbeau",
		},
		recentWork: {
			sectionTitle: "Recent Work",
			viewCollection: "View Project",
			readMore: "Read the statement",
			notes: "Notes",
			variationsOf: "Variations of {title}",
			viewProject: "View Project",
			redeemHere: "Redeem here!",
			emailInquiries: "Email me for inquiries",
			description: "Description",
			previous: "Previous",
			next: "Next",
		},
		work: {
			explore: "Explore the collection",
			viewCollection: "View on the marketplace",
			prev: "Previous collection",
			next: "Next collection",
			backHome: "All collections",
			mutate: "Mutate",
			live: "Live",
			facts: "Details",
			pageAria: "Collection",
		},
		collectionPreview: {
			metaTitle: "Collection Preview | Jonathan Barbeau",
			metaDescription: "Preview of the artist's collection.",
			headerText: "If you want to generate your own artwork from this system, you can do so here:",
			ctaText: "Generate your own artwork!",
			sectionAria: "Collection preview",
			emptyState: "No images yet. Add images in the admin.",
			lightboxAria: "Image viewer",
			zoomIn: "Zoom in",
			zoomOut: "Zoom out",
			close: "Close",
			imageLabel: "View image {index}",
		},
	},
	fr: {
		nav: {
			menu: "Menu",
			langSwitch: "English",
			blog: "Blogue",
			cv: "CV artiste",
			collections: "Collections",
			live: "Œuvre en direct",
			themeDark: "nuit",
			themeLight: "jour",
			language: "Langue",
			newTab: "(s’ouvre dans un nouvel onglet)",
			theme: "Thème",
			close: "Fermer",
			localTime: "Québec",
		},
		footer: {
			designed: "Conçu et développé à Québec",
			copyright: "© {year} Jonathan Barbeau",
		},
		hero: {
			title: "Jonathan Barbeau",
			subtitle: "Artiste algorithmique basé à Québec",
			cta: "Voir mon curriculum artiste",
			ctaHref: "/fr/docs/artist-cv",
			profileAlt: "Jonathan Barbeau, artiste algorithmique",
			newVariations: "Muter",
			fullscreen: "Plein écran",
			copyHash: "Copier le hash",
			tagline: "Quand quelque chose disparaît, qu’advient-il de son influence ?",
			live: "En direct",
			elapsed: "écoulées",
			cvLink: "Voir mon CV artiste",
			socialsLabel: "Réseaux sociaux",
			bioMore: "Lire la bio complète",
			bioLabel: "À propos de l’artiste",
		},
		home: {
			metaTitle: "Jonathan Barbeau | Artiste algorithmique",
			metaDescription: "Artiste algorithmique basé à Québec. J'écris du code comme médium créatif — en construisant des systèmes génératifs explorant des résultats visuels inattendus.",
		},
		blog: {
			title: "Blogue",
			metaTitle: "Blogue | J Barbeau",
			metaDescription: "Articles et actualités de Jonathan Barbeau — art algorithmique, processus créatif, expositions et nouvelles œuvres.",
			loadError: "Impossible de charger les articles pour le moment. Revenez plus tard.",
			readPost: "Lire l'article →",
			viewOnSubstack: "Voir sur Substack ↗",
			backToBlog: "← Tous les articles",
			allPosts: "Tous les articles",
			writtenBy: "Par Jonathan Barbeau",
		},
		recentWork: {
			sectionTitle: "Oeuvres récentes",
			viewCollection: "Voir le projet",
			readMore: "Lire le texte",
			notes: "Notes",
			variationsOf: "Variations de {title}",
			viewProject: "Voir le projet",
			redeemHere: "Récupérer ici !",
			emailInquiries: "Me contacter",
			description: "Description",
			previous: "Précédent",
			next: "Suivant",
		},
		work: {
			explore: "Explorer la collection",
			viewCollection: "Voir sur la plateforme",
			prev: "Collection précédente",
			next: "Collection suivante",
			backHome: "Toutes les collections",
			mutate: "Muter",
			live: "En direct",
			facts: "Détails",
			pageAria: "Collection",
		},
		collectionPreview: {
			metaTitle: "Aperçu de la collection | Jonathan Barbeau",
			metaDescription: "Aperçu de la collection de l'artiste.",
			headerText: "Si vous souhaitez générer vos propres œuvres à partir de ce système, vous pouvez le faire ici :",
			ctaText: "Générez vos propres œuvres !",
			sectionAria: "Aperçu de la collection",
			emptyState: "Aucune image pour le moment. Ajoutez des images dans l’admin.",
			lightboxAria: "Visionneuse d’images",
			zoomIn: "Agrandir",
			zoomOut: "Rétrécir",
			close: "Fermer",
			imageLabel: "Voir l’image {index}",
		},
	},
} as const;

export type TranslationKey =
	| "nav.menu"
	| "nav.langSwitch"
	| "nav.cv"
	| "nav.collections"
	| "nav.live"
	| "nav.themeDark"
	| "nav.themeLight"
	| "nav.language"
	| "nav.newTab"
	| "nav.theme"
	| "nav.close"
	| "nav.localTime"
	| "footer.designed"
	| "footer.copyright"
	| "hero.title"
	| "hero.subtitle"
	| "hero.cta"
	| "hero.ctaHref"
	| "hero.profileAlt"
	| "hero.newVariations"
	| "hero.fullscreen"
	| "hero.copyHash"
	| "hero.tagline"
	| "hero.live"
	| "hero.elapsed"
	| "hero.cvLink"
	| "hero.socialsLabel"
	| "hero.bioMore"
	| "hero.bioLabel"
	| "home.metaTitle"
	| "home.metaDescription"
	| "blog.title"
	| "blog.metaTitle"
	| "blog.metaDescription"
	| "blog.loadError"
	| "blog.readPost"
	| "blog.viewOnSubstack"
	| "blog.backToBlog"
	| "blog.allPosts"
	| "blog.writtenBy"
	| "recentWork.sectionTitle"
	| "recentWork.viewCollection"
	| "recentWork.readMore"
	| "recentWork.notes"
	| "recentWork.variationsOf"
	| "recentWork.viewProject"
	| "recentWork.redeemHere"
	| "recentWork.emailInquiries"
	| "recentWork.description"
	| "recentWork.previous"
	| "recentWork.next"
	| "work.explore"
	| "work.viewCollection"
	| "work.prev"
	| "work.next"
	| "work.backHome"
	| "work.mutate"
	| "work.live"
	| "work.facts"
	| "work.pageAria"
	| "collectionPreview.metaTitle"
	| "collectionPreview.metaDescription"
	| "collectionPreview.headerText"
	| "collectionPreview.ctaText"
	| "collectionPreview.sectionAria"
	| "collectionPreview.emptyState"
	| "collectionPreview.lightboxAria"
	| "collectionPreview.zoomIn"
	| "collectionPreview.zoomOut"
	| "collectionPreview.close"
	| "collectionPreview.imageLabel";

/** Get a translation string. Supports dot keys (e.g. 'hero.cta') and {param} placeholders. */
export function t(locale: Locale, key: TranslationKey, params?: Record<string, string | number>): string {
	const keys = key.split(".");
	let value: unknown = translations[locale];
	for (const k of keys) {
		value = (value as Record<string, unknown>)?.[k];
	}
	let str = typeof value === "string" ? value : "";
	if (params) {
		for (const [k, v] of Object.entries(params)) {
			str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
		}
	}
	return str;
}

/** Detect locale from pathname: /fr/... => 'fr', else 'en'. */
export function getLocaleFromPath(pathname: string): Locale {
	return pathname.startsWith("/fr") ? "fr" : "en";
}
