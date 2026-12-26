const isFilled = (value: string) => value.trim() !== "";

const rules = {
	name: {
		validate: isFilled,
		message: "Numele trebuie completat.",
	},
	email: {
		validate: (value: string) => /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(value),
		message: "Adresa de mail trebuie să fie validă.",
	},
	subject: {
		validate: isFilled,
		message: "Subiectul trebuie completat.",
	},
	message: {
		validate: isFilled,
		message: "Mesajul trebuie completat.",
	},
};

export type ContactFormErrors = Partial<Record<keyof typeof rules, string>>;

/** Returns a message per invalid field, in the order the fields appear in the form. */
export function validateContactForm(formData: FormData): ContactFormErrors {
	return Object.fromEntries(
		Object.entries(rules)
			.filter(([field, { validate }]) => !validate(String(formData.get(field) ?? "")))
			.map(([field, { message }]) => [field, message])
	);
}
