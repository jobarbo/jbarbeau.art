// Appearance animations (load + scroll), driven by data attributes:
//
//   data-reveal                 rises in, de-blurring (text, blocks)
//   data-reveal="media"         unveiled from the bottom, the image settling from a slight zoom
//   data-reveal="stagger"       its children rise in one after another, slowly (slider images)
//   data-reveal="wipe"          a surface drawn from left to right (the sidebar)
//   data-reveal="pop"           scales up from nothing, transform only (the sidebar cursor)
//   data-reveal-load            fades in once its content has loaded (the hero iframe)
//   data-split-text             characters pop in one by one (="words": words rise in)
//   data-reveal-group           its [data-reveal] / [data-split-text] descendants play as one
//                               staggered sequence when the group enters the screen
//                               (="load": plays at load, for sticky / fixed elements). The group
//                               can be an item itself: its own reveal opens the sequence
//   data-reveal-children        each direct child is revealed on its own (prose, MDX content)
//
// Elements on screen at load play right away (that's the load animation); the rest
// waits for the scroll. A page that arrives through a view transition plays the same
// animations, starting once the transition is under way. Only the shared elements
// (the ones with a view-transition-name, such as a collection's title and date
// morphing from the home row, or the sidebar) and their containers are left alone:
// the transition already moves them.
// A head script (Layout.astro) hides [data-reveal] before first paint, flags
// view-transition arrivals with html[data-vt] (the transition object is kept on
// window.__vt) and skips everything on reduced motion.

import {gsap} from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
// read in init(): html[data-vt] is set on pagereveal, which fires before the first frame
let viaTransition = false;

const EASE = "expo.out";
const START = "top 88%";
// only the properties GSAP sets: inline styles such as view-transition-name or --ar stay
const CLEAR = "opacity,transform,filter,clipPath";

// Named in CSS rather than inline: the page titles that morph on FR↔EN (theme.scss)
const NAMED = "[style*='view-transition-name'], .blog__title, .error__title, .collection-preview-grid__title";
// the transition names of the page wrappers: not shared elements
const WRAPPERS = new Set(["none", "root", "content"]);

// Moved by the view transition: the element has a name, sits inside a named
// element (the sidebar), or contains one (hiding it would hide the morph)
const isShared = (el) => {
	if (el.querySelector(NAMED)) return true;
	for (let node = el; node && node !== document.body; node = node.parentElement) {
		const name = getComputedStyle(node).viewTransitionName;
		if (!WRAPPERS.has(name)) return true;
		if (name === "content") return false;
	}
	return false;
};

// A short beat after the transition starts, so the reveals ride on the incoming page
// rather than racing its fade. A skipped transition rejects: play right away then.
const transitionStarted = () => {
	const vt = window.__vt;
	if (!vt) return Promise.resolve();
	return vt.ready.then(
		() => new Promise((resolve) => setTimeout(resolve, 120)),
		() => undefined,
	);
};

// ---------- per-kind states ----------

const splits = new WeakMap();

function hide(el) {
	if (el.hasAttribute("data-split-text")) {
		const words = el.dataset.splitText === "words";
		const split = SplitText.create(el, {type: words ? "words" : "words, chars", mask: words ? "words" : undefined});
		splits.set(el, {split, words});
		gsap.set(el, {opacity: 1});
		gsap.set(words ? split.words : split.chars, words ? {yPercent: 110} : {opacity: 0, y: 10, scale: 0.6});
	} else if (el.dataset.reveal === "media") {
		gsap.set(el, {opacity: 1, clipPath: "inset(100% 0% 0% 0%)"});
		const inner = el.querySelector("img, iframe, video");
		if (inner) gsap.set(inner, {scale: 1.12});
	} else if (el.dataset.reveal === "wipe") {
		gsap.set(el, {opacity: 1, clipPath: "inset(0% 100% 0% 0%)"});
	} else if (el.dataset.reveal === "pop") {
		gsap.set(el, {scale: 0});
	} else if (el.dataset.reveal === "stagger") {
		gsap.set(el, {opacity: 1});
		gsap.set(el.children, {opacity: 0, y: 48, scale: 0.96, filter: "blur(8px)"});
	} else {
		gsap.set(el, {opacity: 0, y: 28, filter: "blur(6px)"});
	}
}

function show(el) {
	const s = splits.get(el);
	if (s) {
		return s.words
			? gsap.to(s.split.words, {yPercent: 0, duration: 1, ease: EASE, stagger: 0.06})
			: gsap.to(s.split.chars, {opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "back.out(1.4)", stagger: 0.04});
	}
	if (el.dataset.reveal === "media") {
		const tl = gsap.timeline();
		tl.to(el, {clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath"});
		const inner = el.querySelector("img, iframe, video");
		if (inner) tl.to(inner, {scale: 1, duration: 1.8, ease: EASE, clearProps: "transform"}, 0);
		return tl;
	}
	if (el.dataset.reveal === "wipe") {
		return gsap.to(el, {clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut", clearProps: "clipPath"});
	}
	if (el.dataset.reveal === "pop") {
		return gsap.to(el, {scale: 1, duration: 0.7, ease: "back.out(2.2)", clearProps: "transform"});
	}
	if (el.dataset.reveal === "stagger") {
		return gsap.to(el.children, {
			opacity: 1,
			y: 0,
			scale: 1,
			filter: "blur(0px)",
			duration: 1.8,
			ease: EASE,
			stagger: 0.15,
			clearProps: CLEAR,
		});
	}
	return gsap.to(el, {opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, ease: EASE, clearProps: CLEAR});
}

// ---------- setup ----------

function init() {
	if (reduced) return;
	viaTransition = root.hasAttribute("data-vt");

	// Prose: each block of the content is its own item
	document.querySelectorAll("[data-reveal-children]").forEach((parent) => {
		for (const child of parent.children) if (!child.hasAttribute("data-reveal")) child.setAttribute("data-reveal", "");
	});

	// Iframes: an opacity fade once the page inside has loaded (an empty src doesn't count);
	// a fallback plays it anyway if the load already happened before this ran
	document.querySelectorAll("[data-reveal-load]").forEach((el) => {
		gsap.set(el, {opacity: 0});
		let played = false;
		const play = () => {
			if (played) return;
			played = true;
			gsap.to(el, {opacity: 1, duration: 1.8, delay: 0.3, ease: "power2.inOut", clearProps: "opacity"});
		};
		el.addEventListener("load", () => el.getAttribute("src") && play());
		setTimeout(play, 5000);
	});

	// Everything is hidden now, before the first frame (the transition captures the
	// new page right after); the triggers start once the transition is under way
	const starts = [];

	// Groups: one staggered timeline per group
	const grouped = new Set();
	document.querySelectorAll("[data-reveal-group]").forEach((group) => {
		const self = group.hasAttribute("data-reveal");
		const all = [...(self ? [group] : []), ...group.querySelectorAll("[data-reveal], [data-split-text]")];
		all.forEach((el) => grouped.add(el));
		const items = viaTransition ? all.filter((el) => !isShared(el)) : all;
		if (!items.length) return;

		items.forEach(hide);
		const tl = gsap.timeline({paused: true});
		// when the group reveals itself first, its content follows once the surface is under way
		const opens = items[0] === group;
		items.forEach((el, i) => tl.add(show(el), opens && i > 0 ? 0.35 + (i - 1) * 0.06 : i * 0.08));
		if (group.dataset.revealGroup === "load") starts.push(() => tl.play());
		else starts.push(() => ScrollTrigger.create({trigger: group, start: START, once: true, onEnter: () => tl.play()}));
	});

	// Loose items: batched, so the ones entering together cascade
	const loose = Array.from(document.querySelectorAll("[data-reveal], [data-split-text]")).filter(
		(el) => !grouped.has(el) && !(viaTransition && isShared(el)),
	);
	loose.forEach(hide);
	starts.push(() =>
		ScrollTrigger.batch(loose, {
			start: START,
			once: true,
			onEnter: (els) => els.forEach((el, i) => show(el).delay(i * 0.08)),
		}),
	);

	const start = () => starts.forEach((run) => run());
	if (viaTransition) transitionStarted().then(start);
	else start();

	// Lazy images change the page height: keep the trigger positions right
	let timer;
	const refresh = () => {
		clearTimeout(timer);
		timer = setTimeout(() => ScrollTrigger.refresh(), 150);
	};
	document.querySelectorAll("img[loading='lazy']").forEach((img) => {
		if (!img.complete) img.addEventListener("load", refresh, {once: true});
	});
}

requestAnimationFrame(() => {
	init();
	// GSAP now owns the hidden states: lift the pre-paint CSS rule
	root.classList.add("reveal-ready");
});
