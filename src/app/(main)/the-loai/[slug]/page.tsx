import type { Metadata } from "next";
import { fetchComicsByGenre } from "@/features/genre/api/genre";
import GenreDetail from "@/features/genre/components/genre-detail";

interface PageProps {
	params: Promise<{
		slug: string;
	}>;
}

export async function generateMetadata({
	params,
}: PageProps): Promise<Metadata> {
	const { slug } = await params;
	const data = await fetchComicsByGenre({ slug, pageParam: 1 });
	const genreName = data.data.titlePage || slug;

	return {
		title: `${genreName} Comics`,
		description: `Browse ${genreName.toLowerCase()} comics on Komic.`,
	};
}

export default async function GenrePage({ params }: PageProps) {
	const { slug } = await params;

	return (
		<div className="grid min-h-dvh grid-cols-1 grid-rows-[1fr_1px_auto_1px_auto] justify-center pt-14.25 [--gutter-width:2.5rem] md:-mx-4 md:grid-cols-[var(--gutter-width)_minmax(0,1180px)_var(--gutter-width)] lg:mx-0">
			<div className="col-start-1 row-span-full row-start-1 hidden border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/5 md:block dark:[--pattern-fg:var(--color-white)]/10" />
			<div className="grid gap-24 pb-24 text-gray-950 sm:gap-40 md:pb-40 dark:text-white">
				<GenreDetail slug={slug} />
			</div>
			<div className="row-span-full row-start-1 hidden border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/5 md:col-start-3 md:block dark:[--pattern-fg:var(--color-white)]/10" />
		</div>
	);
}
