import type { Metadata } from "next";
import { BreadcrumbNavigation } from "@/components/layout/breadcrumb-navigation";

export const metadata: Metadata = {
	title: "Changelog | Komic",
	description: "See what's new and changed on Komic.",
};

const changelogData = [
	{
		title: "Chapter Viewer",
		date: "2026-01-24",
		timestamp: 1737720000000,
		tasks: [
			"Create API functions for fetching chapter details",
			"Create Chapter Viewer Page Component",
			"Add navigation between chapters",
			"Add chapter list button and drawer",
		],
	},
	{
		title: "Global Layout Updates",
		date: "2026-01-24",
		timestamp: 1737720600000,
		tasks: [
			"Create Header component",
			"Create Footer component",
			"Move standard pages to (main) group",
			"Create src/app/(main)/layout.tsx",
			"Move Chapter Viewer to separate group",
		],
	},
	{
		title: "Breadcrumbs",
		date: "2026-01-24",
		timestamp: 1737721200000,
		tasks: [
			"Install Breadcrumb UI component",
			"Create Breadcrumb component for reuse",
			"Add breadcrumbs to Comic Detail page",
			"Add breadcrumbs to List pages",
		],
	},
	{
		title: "All Genres Page",
		date: "2026-01-24",
		timestamp: 1737721800000,
		tasks: [
			"Create All Genres component",
			"Create Genre Index page at /the-loai",
		],
	},
	{
		title: "CSS Refinement",
		date: "2026-01-24",
		timestamp: 1737722400000,
		tasks: ["Correct grid line utilities in globals.css"],
	},
	{
		title: "Home Page & Comics Feature Updates",
		date: "2026-01-24",
		timestamp: 1737723000000,
		tasks: [
			"Create AllComics component",
			"Create /comic/page.tsx",
			"Update Home page layout",
		],
	},
	{
		title: "Loading Skeletons",
		date: "2026-01-24",
		timestamp: 1737723600000,
		tasks: [
			"Create Skeleton UI component",
			"Implement skeleton for ComicCard",
			"Implement skeleton for FeaturedComics and AllComic",
			"Implement skeleton for GenreInline",
			"Implement skeleton for NewsComic, ListDetail, and GenreDetail",
			"Implement skeleton for ComicDetail",
		],
	},
	{
		title: "Page Metadata",
		date: "2026-01-24",
		timestamp: 1737724200000,
		tasks: [
			"Add metadata to Home page",
			"Add dynamic metadata to Comic Detail page",
			"Add dynamic metadata to List pages",
			"Add dynamic metadata to Genre Detail page",
		],
	},
	{
		title: "Copyright Disclaimer",
		date: "2026-01-24",
		timestamp: 1737724800000,
		tasks: ["Create and integrate DisclaimerBlock on Home page"],
	},
	{
		title: "Theme Configuration",
		date: "2026-01-24",
		timestamp: 1737725400000,
		tasks: [
			"Change default theme to dark mode",
			"Add theme switcher (Light/Dark/System) to footer",
		],
	},
	{
		title: "Global Search Functionality",
		date: "2026-01-24",
		timestamp: 1737726000000,
		tasks: [
			"Implement command-style search interface (Cmd+K)",
			"Integrate debounced API searching by comic name",
			"Add responsive search trigger to the global header",
		],
	},
	{
		title: "Chapter Viewer Enhancements",
		date: "2026-01-24",
		timestamp: 1737726600000,
		tasks: [
			"Add keyboard navigation (Left/Right arrows)",
			"Add Scroll to Top button to footer navigation",
			"Add more shortcuts: 'T' (top), 'M' (menu/drawer), 'H' (home/detail)",
		],
	},
	{
		title: "PWA Enhancements",
		date: "2026-01-24",
		timestamp: 1737727200000,
		tasks: [
			"Integrate service worker for offline support",
			"Enrich web manifest with shortcuts and metadata",
			"Add mobile-specific meta tags for native feel",
		],
	},
	{
		title: "Dynamic OG Images",
		date: "2026-01-24",
		timestamp: 1737727800000,
		tasks: [
			"Implement content-aware social previews for comics",
			"Leverage Next.js ImageResponse for static/dynamic visuals",
			"Add automatic metadata linkage for social sharing",
		],
	},
];

const sortedChangelog = [...changelogData].sort(
	(a, b) => b.timestamp - a.timestamp,
);

export default function ChangelogPage() {
	return (
		<div className="grid min-h-dvh grid-cols-1 grid-rows-[1fr_1px_auto_1px_auto] justify-center pt-14.25 [--gutter-width:2.5rem] md:-mx-4 md:grid-cols-[var(--gutter-width)_minmax(0,1180px)_var(--gutter-width)] lg:mx-0">
			<div className="col-start-1 row-span-full row-start-1 hidden border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/5 md:block dark:[--pattern-fg:var(--color-white)]/10" />
			<div className="grid pb-24 text-gray-950 md:pb-40 dark:text-white">
				<BreadcrumbNavigation
					items={[{ label: "Changelog" }]}
					className="my-6 px-4"
				/>

				<div className="relative">
					<div className="2xl:before:hidden 2xl:after:hidden relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
						<p className="text-sky-500 dark:text-sky-400 top-0 -left-(--gutter-width) origin-bottom-right text-left font-mono text-sm font-semibold tracking-widest uppercase max-2xl:mb-4 max-2xl:px-2 max-sm:px-4 sm:text-xs 2xl:absolute 2xl:-translate-x-full 2xl:-translate-y-full 2xl:-rotate-90 2xl:text-right">
							Development
						</p>
					</div>
					<div className="relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
						<h2 className="max-w-lg px-2 text-[2.5rem]/10 font-semibold tracking-tighter text-balance max-sm:px-4 2xl:mt-0">
							Changelog
						</h2>
					</div>

					<div className="mt-16 space-y-20 px-4">
						{sortedChangelog.map((group) => (
							<div key={group.title} className="relative group/item">
								<div className="flex flex-col md:flex-row md:items-baseline gap-4 mb-6">
									<h2 className="text-2xl font-bold">{group.title}</h2>
									<span className="text-sm font-mono text-gray-500 dark:text-gray-400">
										{group.date}
									</span>
								</div>
								<ul className="grid gap-4 md:grid-cols-2">
									{group.tasks.map((task) => (
										<li
											key={task}
											className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-transparent hover:border-gray-950/5 dark:hover:border-white/10 transition-colors"
										>
											<div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
											<span className="text-sm leading-relaxed">{task}</span>
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>
			</div>
			<div className="row-span-full row-start-1 hidden border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/5 md:col-start-3 md:block dark:[--pattern-fg:var(--color-white)]/10" />
		</div>
	);
}
