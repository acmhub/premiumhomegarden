interface FormFieldProps {
	label: string;
	name: string;
	error?: string;
	multiline?: boolean;
}

export default function FormField({ label, name, error, multiline = false }: FormFieldProps) {
	const errorId = `${name}-error`;
	const inputProps = {
		name,
		id: name,
		"aria-invalid": error ? true : undefined,
		"aria-describedby": error ? errorId : undefined,
	};

	return (
		<div className="form-input">
			<label htmlFor={name}>{label}</label>
			{multiline ? <textarea {...inputProps} /> : <input type="text" {...inputProps} />}
			{error && (
				<span className="error-span" id={errorId}>
					{error}
				</span>
			)}
		</div>
	);
}
