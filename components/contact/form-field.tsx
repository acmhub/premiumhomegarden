interface FormFieldProps {
	label: string;
	name: string;
	type?: "text" | "email" | "tel";
	autoComplete?: string;
	error?: string;
	/** Makes the field a text area with this many lines. */
	rows?: number;
	/** Keeps room for the message, so that the form does not grow when one appears. */
	reserveErrorSpace?: boolean;
	onInput?: () => void;
}

export default function FormField({
	label,
	name,
	type = "text",
	autoComplete,
	error,
	rows,
	reserveErrorSpace = false,
	onInput,
}: FormFieldProps) {
	const errorId = `${name}-error`;
	const inputProps = {
		name,
		id: name,
		autoComplete,
		className: "field",
		"aria-invalid": error ? true : undefined,
		"aria-describedby": error ? errorId : undefined,
		onInput,
	};

	return (
		<div className="text-lg">
			<label htmlFor={name} className="block font-medium">
				{label}
			</label>
			{rows ? (
				<textarea {...inputProps} className="field resize-y" rows={rows} />
			) : (
				<input {...inputProps} type={type} />
			)}
			<span
				className={`block text-[17px] leading-6 text-danger ${reserveErrorSpace ? "mt-1 min-h-6" : error ? "mt-1" : ""}`}
				id={errorId}
				role="alert"
			>
				{error}
			</span>
		</div>
	);
}
