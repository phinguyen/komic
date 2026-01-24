import type { Metadata } from "next";

import { headers } from "next/headers";

import appConfig from "@/config/app.config";

/**
 * @name generateRootMetadata
 * @description Generates the root metadata for the application
 */
export const generateRootMetadata = async (): Promise<Metadata> => {
	const headersStore = await headers();
	const csrfToken = headersStore.get("x-csrf-token") ?? "";

	return {
		title: {
			default: appConfig.title,
			template: `%s | ${appConfig.title}`,
		},
		description: appConfig.description,
		metadataBase: new URL(appConfig.url),
		applicationName: appConfig.name,
		appleWebApp: {
			title: appConfig.name,
			statusBarStyle: "default",
			capable: true,
		},
		themeColor: "#0a0a0a",
		other: {
			"csrf-token": csrfToken,
		},
		manifest: "/manifest.json",
		openGraph: {
			url: appConfig.url,
			siteName: appConfig.name,
			title: appConfig.title,
			description: appConfig.description,
		},
		twitter: {
			card: "summary_large_image",
			title: appConfig.title,
			description: appConfig.description,
		},
		icons: {
			icon: "/icon1.png",
			apple: "/apple-icon.png",
		},
	};
};
