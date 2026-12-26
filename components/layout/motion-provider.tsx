"use client";

import { LazyMotion } from "framer-motion";

const loadFeatures = () => import("./motion-features").then((module) => module.default);

/** Loads the animation engine after hydration, to keep it out of the initial bundle. Use `m`, not `motion`. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
	return (
		<LazyMotion features={loadFeatures} strict>
			{children}
		</LazyMotion>
	);
}
