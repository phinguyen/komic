import FeaturedComics from "@/features/comic/components/featured-comics";
import NewComics from "@/features/comic/components/new-comics";
import GenreList from "@/features/genre/components/genre-list";
import NewsComic from "@/features/home/components/news-comic";

export default function Home() {
	return (
		<div className="grid min-h-dvh grid-cols-1 grid-rows-[1fr_1px_auto_1px_auto] justify-center pt-14.25 [--gutter-width:2.5rem] md:-mx-4 md:grid-cols-[var(--gutter-width)_minmax(0,1180px)_var(--gutter-width)] lg:mx-0">
			<div className="col-start-1 row-span-full row-start-1 hidden border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/5 md:block dark:[--pattern-fg:var(--color-white)]/10" />
			<div className="grid gap-24 pb-24 text-gray-950 sm:gap-40 md:pb-40 dark:text-white">
				<div className="min-w-0">
					<GenreList />
					<NewComics />
					<div className="mt-20 flex flex-col gap-20">
						<FeaturedComics title="Upcoming Comics" type="sap-ra-mat" />
						<FeaturedComics title="Finished Comics" type="hoan-thanh" />
						<NewsComic />
					</div>
				</div>
			</div>
			<div className="row-span-full row-start-1 hidden border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/5 md:col-start-3 md:block dark:[--pattern-fg:var(--color-white)]/10" />
		</div>
	);
}
