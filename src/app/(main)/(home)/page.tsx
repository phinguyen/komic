import type { Metadata } from "next";
import DisclaimerBlock from "@/components/disclaimer-block";
import AllComic from "@/features/comic/components/all-comics";
import FeaturedComics from "@/features/comic/components/featured-comics";
import NewComicsCarousel from "@/features/comic/components/new-comics";
import GenreInline from "@/features/genre/components/genre-inline";

export const metadata: Metadata = {
	title: "Komic - Read Comics Online",
	description: "Discover and read your favorite comics on Komic.",
};

export default function Home() {
	return (
		<div className="grid min-h-dvh grid-cols-1 grid-rows-[1fr_1px_auto_1px_auto] justify-center pt-14.25 [--gutter-width:2.5rem] md:-mx-4 md:grid-cols-[var(--gutter-width)_minmax(0,1180px)_var(--gutter-width)] lg:mx-0">
			<div className="col-start-1 row-span-full row-start-1 hidden border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/5 md:block dark:[--pattern-fg:var(--color-white)]/10" />
			<div className="grid gap-24 pb-24 text-gray-950 sm:gap-40 md:pb-40 dark:text-white">
				<div className="min-w-0 max-w-screen overflow-x-hidden">
					<NewComicsCarousel />
					<GenreInline />
					<FeaturedComics
						title="Upcoming"
						subtitle="New stories coming soon"
						type="sap-ra-mat"
						textColor="text-fuchsia-500 dark:text-fuchsia-400"
					/>
					<FeaturedComics
						title="Finished"
						subtitle="All chapters released"
						type="hoan-thanh"
						textColor="text-pink-500 dark:text-pink-400"
					/>
					<AllComic />
					<DisclaimerBlock />
				</div>
			</div>
			<div className="row-span-full row-start-1 hidden border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/5 md:col-start-3 md:block dark:[--pattern-fg:var(--color-white)]/10" />
		</div>
	);
}
