import z from "zod";

const production = process.env.NODE_ENV === "production";

const AppConfigSchema = z.object({
	production: z.boolean(),
	name: z.string(),
	title: z.string(),
	description: z.string(),
	url: z.string(),
	theme: z.string(),
});

const appConfig = AppConfigSchema.parse({
	production,
	name: process.env.NEXT_PUBLIC_PRODUCT_NAME,
	title: process.env.NEXT_PUBLIC_SITE_TITLE,
	description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION,
	url: process.env.NEXT_PUBLIC_SITE_URL ?? "",
	theme: process.env.NEXT_PUBLIC_DEFAULT_THEME_MODE,
});

export default appConfig;
