import { cookies } from "next/headers";
import { RootProviders } from "@/components/providers";
import { heading, sans } from "@/lib/font";
import { cn } from "@/lib/utils";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "@/components/ui/sonner";
import { generateRootMetadata } from "@/lib/root-metdata";

export default async function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const theme = await getTheme();
	const className = getClassName(theme);
	return (
		<html lang="en" className={className} suppressHydrationWarning>
			<body>
				<RootProviders theme={theme}>
					{children}
					<Toaster />
				</RootProviders>
				<Analytics />
			</body>
		</html>
	);
}

function getClassName(theme?: string) {
	const dark = theme === "dark";
	const light = !dark;

	const font = Array.from(new Set([sans.variable, heading.variable]));

	return cn("bg-background min-h-screen antialiased w-full", ...font, {
		dark,
		light,
	});
}

async function getTheme() {
	const cookiesStore = await cookies();
	return cookiesStore.get("theme")?.value as "light" | "dark" | "system";
}

export const generateMetadata = generateRootMetadata;
