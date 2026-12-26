/** Khaki disc that grows behind an icon while its `group` parent is hovered. */
export default function HoverCircle() {
	return (
		<span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 block h-0 w-0 group-hover:h-full group-hover:w-full bg-khaki rounded-full transition-all pointer-events-none z-0" />
	);
}
