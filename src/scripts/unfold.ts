// <details data-unfold> with a [data-unfold-body]: the height unfolds with a long ease-out, paragraphs rise in one after another;
// closing folds back faster. Clicking mid-animation reverses from where it is.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
document.querySelectorAll<HTMLDetailsElement>("details[data-unfold]").forEach((details) => {
	const summary = details.querySelector("summary");
	const body = details.querySelector<HTMLElement>("[data-unfold-body]");
	if (!summary || !body) return;
	let anim: Animation | null = null;

	details.addEventListener("toggle", () => details.classList.toggle("is-open", details.open));

	summary.addEventListener("click", (e) => {
		if (reduced.matches) return;
		e.preventDefault();
		const opening = !details.classList.contains("is-open");
		const from = details.open ? body.getBoundingClientRect().height : 0;
		anim?.cancel();
		body.style.overflow = "hidden";

		if (opening) {
			details.classList.add("is-open");
			details.open = true;
			const to = body.scrollHeight;
			anim = body.animate([{height: `${from}px`}, {height: `${to}px`}], {duration: 650, easing: "cubic-bezier(0.16, 1, 0.3, 1)"});
			Array.from(body.children)
				.slice(0, 10)
				.forEach((child, i) =>
					child.animate(
						[
							{opacity: 0, translate: "0 14px"},
							{opacity: 1, translate: "0 0"},
						],
						{duration: 600, delay: 80 + i * 55, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards"},
					),
				);
		} else {
			details.classList.remove("is-open");
			anim = body.animate(
				[
					{height: `${from}px`, opacity: 1},
					{height: "0px", opacity: 0},
				],
				{duration: 380, easing: "cubic-bezier(0.4, 0, 0.2, 1)"},
			);
		}

		const current = anim;
		current.onfinish = () => {
			if (!opening) details.open = false;
			body.style.overflow = "";
			if (anim === current) anim = null;
		};
	});
});
