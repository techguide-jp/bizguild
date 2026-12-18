import { defineEnvVars } from '@sveltejs/kit/env';

const optionalString = (value: string | undefined) => value;

export const variables = defineEnvVars({
	PRICING_PASSWORD: { schema: optionalString },
	PUBLIC_FEEDBACK_URL: { public: true, static: true },
	PUBLIC_WAITLIST_FORM_URL: { public: true, static: true }
});
