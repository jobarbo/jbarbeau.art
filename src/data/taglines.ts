import type {Locale} from "../i18n";

/**
 * Hero taglines — lines taken from the artist docs (statements, Ex-Linea fragments,
 * Traces, STARMAP, démarche). One is picked at random on each page load.
 * The first entry is the server-rendered default (no-JS / SEO).
 */
export const taglines: Record<Locale, string[]> = {
	en: [
		"When something disappears, what happens to its influence?",
		"How much of the present has been shaped by things we will never know existed?",
		"A movement can end and still shape what follows.",
		"Maps can outlast what they describe.",
		"Small changes ripple endlessly through time.",
		"Being remembered is not the same as having an effect.",
		"Two mirrors face to face: each reflection a little older.",
		"Randomness I designed still surprises me.",
		"The computer acts as my sous-chef.",
		"What remains after the gesture ends.",
		"Space holds all the matter in the universe and is still mostly empty.",
		"Part star cartographer, part archivist of memories.",
		"Code is the medium that fits how my mind works.",
	],
	fr: [
		"Quand quelque chose disparaît, qu’advient-il de son influence ?",
		"Quelle part du présent a été façonnée par des choses dont nous ignorerons toujours l’existence ?",
		"Un mouvement peut s’arrêter et façonner encore ce qui suit.",
		"Les cartes peuvent survivre à ce qu’elles décrivent.",
		"De petits changements se propagent sans fin à travers le temps.",
		"Laisser un souvenir, ce n’est pas laisser une trace.",
		"Deux miroirs face à face : chaque reflet un peu plus ancien.",
		"Le hasard que j’ai conçu me surprend encore.",
		"L’ordinateur est mon sous-chef.",
		"Ce qui reste quand le geste s’achève.",
		"L’espace contient toute la matière de l’univers et reste pourtant presque vide.",
		"Tantôt cartographe d’étoiles, tantôt archiviste de souvenirs.",
		"Le code, c’est le médium qui épouse ma façon de penser.",
	],
};
