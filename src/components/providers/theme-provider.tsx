import { ThemeProvider as NextThemeProvider } from "next-themes";

export function ThemeProvider({
	children,
	theme,
}: {
	children: React.ReactNode;
	theme?: string;
}) {
	return (
		<NextThemeProvider
			attribute="class"
			enableSystem
			disableTransitionOnChange
			defaultTheme={theme}
			enableColorScheme={false}
		>
			{children}
		</NextThemeProvider>
	);
}
