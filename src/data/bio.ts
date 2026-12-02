import type {Locale} from "../i18n";

/**
 * Artist bio shown in the hero, next to the live work (source: the Raster profile).
 * `intro` is always visible; `more` unfolds under "Read the full bio".
 * Paragraphs are HTML: collection titles in <em>.
 */
export const bio: Record<Locale, {intro: string; more: string[]}> = {
	en: {
		intro:
			"Jonathan Barbeau (Canadian, b. 1989) is an algorithmic artist based in Québec City who writes code in JavaScript and p5.js to generate particle-based, noise-driven compositions. His collections often build a narrative frame around a single technical idea, from a lone space explorer charting an unknown cosmos to the erosion of memory in a decayed cityscape.",
		more: [
			"He began minting generative work on Hic et Nunc in 2021 before moving to fx(hash), Foundation, and OBJKT, releasing longform collections including <em>Terra Incognita</em> (2022) and <em>Jeu de Ligne</em> (2023), a 300-edition series named after a painting by Marcel Barbeau, a founding member of the Montreal collective Les Automatistes. In May 2023 he presented Exhibit-A, ten generative prints organized as five paired algorithms sharing a Perlin noise foundation, at La Korrigane in Québec City, his first exhibition of physical work. His 2023 series <em>Aweille!</em>, titled after a Québécois French exclamation, elongated tens of thousands of low-opacity circles into rectangular forms. The 128-edition fx(hash) collection sold out within about a week and a half.",
			"In January 2024 he released <em>EX-LIBRIS</em> on fx(hash), a 256-edition collection of algorithmic bookmarks that grew out of an idea he had before attending Art Blocks’ Marfa Weekend, with each holder able to redeem a signed physical bookmark. For <em>Traces</em>, part of the “Interfaces” project funded by the German federal government commissioner for culture and the media in Hanover and Stuttgart, he used motion-captured dance choreography, mapped via ml5.js into limb-based coordinates, as the origin points for a particle system painted live with a MIDI controller. In 2024 he showed <em>STARMAP</em>, a meditative, slowly-painting series following the perspective of an unnamed space explorer, in “Under Neith”, curated by Forever Projects for Foundation.",
		],
	},
	fr: {
		intro:
			"Jonathan Barbeau (Canadien, né en 1989) est un artiste algorithmique établi à Québec. Il écrit du code en JavaScript et p5.js pour générer des compositions faites de particules et guidées par le bruit. Ses collections construisent souvent un cadre narratif autour d’une seule idée technique, d’un explorateur spatial solitaire qui cartographie un cosmos inconnu à l’érosion de la mémoire dans un paysage urbain en décrépitude.",
		more: [
			"Il commence à minter des œuvres génératives sur Hic et Nunc en 2021, puis passe à fx(hash), Foundation et OBJKT, où il lance des collections longform dont <em>Terra Incognita</em> (2022) et <em>Jeu de Ligne</em> (2023), une série de 300 éditions nommée d’après un tableau de Marcel Barbeau, membre fondateur du collectif montréalais des Automatistes. En mai 2023, il présente Exhibit-A, dix impressions génératives organisées en cinq paires d’algorithmes partageant une même base de bruit de Perlin, à La Korrigane à Québec : sa première exposition d’œuvres physiques. Sa série <em>Aweille!</em> (2023), dont le titre reprend une exclamation québécoise, étire des dizaines de milliers de cercles à faible opacité en formes rectangulaires. La collection de 128 éditions sur fx(hash) s’est écoulée en un peu plus d’une semaine.",
			"En janvier 2024, il lance <em>EX-LIBRIS</em> sur fx(hash), une collection de 256 signets algorithmiques née d’une idée qu’il a eue avant de participer au Marfa Weekend d’Art Blocks; chaque détenteur peut réclamer un signet physique signé. Pour <em>Traces</em>, volet du projet « Interfaces » financé par le commissariat du gouvernement fédéral allemand à la culture et aux médias, à Hanovre et à Stuttgart, il utilise une chorégraphie captée en motion capture, convertie avec ml5.js en coordonnées associées aux membres du corps, comme points d’origine d’un système de particules peint en direct avec un contrôleur MIDI. En 2024, il présente <em>STARMAP</em>, une série méditative qui se peint lentement en suivant le regard d’un explorateur spatial anonyme, dans « Under Neith », une exposition organisée par Forever Projects pour Foundation.",
		],
	},
};
