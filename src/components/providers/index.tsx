import appConfig from "@/config/app.config";
import { ReactQueryProvider } from "./react-query-provider";
import { ThemeProvider } from "./theme-provider";

export function RootProviders({
	children,
	theme = appConfig.theme,
}: {
	children: React.ReactNode;
	theme?: string;
}) {
	return (
		<ReactQueryProvider>
			<ThemeProvider theme={theme}>{children}</ThemeProvider>
		</ReactQueryProvider>
	);
}
