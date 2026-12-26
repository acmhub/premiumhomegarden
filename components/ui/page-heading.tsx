import LineSeparator from "./line-separator";

export default function PageHeading({ children }: { children: React.ReactNode }) {
	return (
		<>
			<h1 className="page-title">{children}</h1>
			<LineSeparator />
		</>
	);
}
