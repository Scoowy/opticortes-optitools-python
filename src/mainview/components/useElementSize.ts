import { type RefObject, useLayoutEffect, useState } from "react";

export type ElementSize = { width: number; height: number };

/** Tracks the rendered size of an element. `initial` is used until it is measured (and on the server). */
export function useElementSize<T extends HTMLElement>(
	ref: RefObject<T | null>,
	initial: ElementSize,
): ElementSize {
	const [size, setSize] = useState(initial);

	useLayoutEffect(() => {
		const el = ref.current;
		if (!el) return;
		const update = () => {
			const { width, height } = el.getBoundingClientRect();
			setSize((prev) =>
				Math.round(prev.width) === Math.round(width) && Math.round(prev.height) === Math.round(height)
					? prev
					: { width, height },
			);
		};
		update();
		const observer = new ResizeObserver(update);
		observer.observe(el);
		return () => observer.disconnect();
	}, [ref]);

	return size;
}
