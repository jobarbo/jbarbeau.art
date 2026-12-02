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
			series: "Series",
			live: "Live work",
			themeDark: "night",
			themeLight: "day",
			language: "Language",
			newTab: "(opens in a new tab)",
			theme: "Theme",
			localTime: "Québec",
		},
		footer: {
			designed: "Designed & Developed in Québec City",
			copyright: "© {year} Jonathan Barbeau",
		},
		hero: {
			subtitle: "Algorithmic Artist based in Québec City",
			ctaHref: "/docs/artist-cv",
			newVariations: "Make your own",
			fullscreen: "Fullscreen",
			copyHash: "Copy full hash",
			live: "Live",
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
			viewOnSubstack: "View on Substack ↗",
			backToBlog: "← Back to all posts",
			allPosts: "All posts",
			posted: "Posted",
		},
		recentWork: {
			sectionTitle: "Recent Work",
			notes: "Notes",
			variationsOf: "Variations of {title}",
			redeemHere: "Redeem here!",
			previous: "Previous",
			next: "Next",
		},
		work: {
			explore: "Explore the series",
			viewCollection: "View on the marketplace",
			prev: "Previous series",
			next: "Next series",
			backHome: "All series",
			mutate: "Make your own",
			live: "Live",
			facts: "Details",
			pageAria: "Series",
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
			series: "Séries",
			live: "Œuvre en direct",
			themeDark: "nuit",
			themeLight: "jour",
			language: "Langue",
			newTab: "(s’ouvre dans un nouvel onglet)",
			theme: "Thème",
			localTime: "Québec",
		},
		footer: {
			designed: "Conçu et développé à Québec",
			copyright: "© {year} Jonathan Barbeau",
		},
		hero: {
			subtitle: "Artiste algorithmique basé à Québec",
			ctaHref: "/fr/docs/artist-cv",
			newVariations: "Créez la vôtre",
			fullscreen: "Plein écran",
			copyHash: "Copier le hash",
			live: "En direct",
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
			viewOnSubstack: "Voir sur Substack ↗",
			backToBlog: "← Tous les articles",
			allPosts: "Tous les articles",
			posted: "Publié le",
		},
		recentWork: {
			sectionTitle: "Oeuvres récentes",
			notes: "Notes",
			variationsOf: "Variations de {title}",
			redeemHere: "Récupérer ici !",
			previous: "Précédent",
			next: "Suivant",
		},
		work: {
			explore: "Explorer la série",
			viewCollection: "Voir sur la plateforme",
			prev: "Série précédente",
			next: "Série suivante",
			backHome: "Toutes les séries",
			mutate: "Créez la vôtre",
			live: "En direct",
			facts: "Détails",
			pageAria: "Série",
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
	| "nav.series"
	| "nav.live"
	| "nav.themeDark"
	| "nav.themeLight"
	| "nav.language"
	| "nav.newTab"
	| "nav.theme"
	| "nav.localTime"
	| "footer.designed"
	| "footer.copyright"
	| "hero.subtitle"
	| "hero.ctaHref"
	| "hero.newVariations"
	| "hero.fullscreen"
	| "hero.copyHash"
	| "hero.live"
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
	| "blog.viewOnSubstack"
	| "blog.backToBlog"
	| "blog.allPosts"
	| "blog.posted"
	| "recentWork.sectionTitle"
	| "recentWork.notes"
	| "recentWork.variationsOf"
	| "recentWork.redeemHere"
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
