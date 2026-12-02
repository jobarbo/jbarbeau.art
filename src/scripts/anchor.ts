// Arriving on the home page with a hash (/#jeudeligne, from "← All series" or a
// sidebar item on another page): the browser scrolls to the anchor as soon as it
// exists, while fonts, images and the live frame are still changing the layout, and
// html's `scroll-behavior: smooth` lets that scroll stop short of its target.
// Once the page settles, land on the target again, instantly. Any input from the
// visitor (wheel, touch, keys, pointer) hands control back to them.

const id = decodeURIComponent(location.hash.slice(1));
// back / forward: the browser (or RecentWorkSection.astro) restores where the visitor was
const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
const target = id && nav?.type !== "back_forward" ? document.getElementById(id) : null;

if (target) {
	let done = false;
	const stop = () => {
		done = true;
		observer.disconnect();
		for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) removeEventListener(type, stop);
	};
	for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) addEventListener(type, stop, {passive: true});

	const land = () => {
		if (!done) target.scrollIntoView({behavior: "instant", block: "start"});
	};

	// the layout grows (lazy images, fonts, the live frame): stay on the target meanwhile
	const observer = new ResizeObserver(land);
	observer.observe(document.body);

	land();
	document.fonts.ready.then(land);
	addEventListener("load", () => {
		land();
		// late lazy images: keep following for a moment, then let go
		setTimeout(stop, 1500);
	});
}
