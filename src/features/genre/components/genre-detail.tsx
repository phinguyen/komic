"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import ComicCard from "@/components/comic-card";
import { ComicCardSkeleton } from "@/components/comic-card-skeleton";
import { BreadcrumbNavigation } from "@/components/layout/breadcrumb-navigation";
import { fetchComicsByGenre } from "../api/genre";

interface GenreDetailProps {
	slug: string;
}

const GenreDetail = ({ slug }: GenreDetailProps) => {
	const { ref, inView } = useInView();
	const {
		data,
		isLoading,
		error,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
	} = useInfiniteQuery({
		queryKey: ["genre-comic", slug],
		queryFn: ({ pageParam }) => fetchComicsByGenre({ slug, pageParam }),
		initialPageParam: 1,
		getNextPageParam: (lastPage) => {
			const { pagination } = lastPage.data.params;
			return pagination.currentPage <
				pagination.totalItems / pagination.totalItemsPerPage
				? pagination.currentPage + 1
				: undefined;
		},
	});

	useEffect(() => {
		if (inView && hasNextPage) {
			fetchNextPage();
		}
	}, [inView, hasNextPage, fetchNextPage]);

	if (isLoading) {
		return (
			<div className="relative max-w-full">
				<BreadcrumbNavigation
					items={[
						{ label: "Genre", href: "/the-loai" },
						{ label: "Genre Detail" },
					]}
					className="my-6 px-4"
				/>
				<div className="2xl:before:hidden 2xl:after:hidden relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
					<p className="text-sky-500 dark:text-sky-400 top-0 -left-(--gutter-width) origin-bottom-right text-left font-mono text-sm font-semibold tracking-widest uppercase max-2xl:mb-4 max-2xl:px-2 max-sm:px-4 sm:text-xs 2xl:absolute 2xl:-translate-x-full 2xl:-translate-y-full 2xl:-rotate-90 2xl:text-right">
						Browse by genre
					</p>
				</div>
				<div className="relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
					<h2 className="max-w-lg px-2 text-[2.5rem]/10 font-semibold tracking-tighter text-balance max-sm:px-4 2xl:mt-0 py-2">
						Loading...
					</h2>
				</div>
				<div className="relative isolate mt-16">
					<div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 gap-6 max-md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
						<div className="border-r border-gray-950/5 dark:border-white/10" />
						<div className="border-l border-gray-950/5 lg:border-x dark:border-white/10" />
						<div className="border-l border-gray-950/5 max-lg:hidden xl:border-x dark:border-white/10" />
						<div className="border-l border-gray-950/5 max-xl:hidden dark:border-white/10" />
					</div>
					<ul className="grid grid-cols-2 gap-6 lg:grid-cols-3 xl:grid-cols-4">
						{Array.from({ length: 12 }).map((_, i) => (
							<li
								key={`genre-skeleton-${
									// biome-ignore lint/suspicious/noArrayIndexKey: skeleton
									i
								}`}
							>
								<ComicCardSkeleton />
							</li>
						))}
					</ul>
				</div>
			</div>
		);
	}

	if (error) {
		return <div>Error: {error.message}</div>;
	}

	const title = data?.pages?.[0]?.data?.titlePage;

	return (
		<div className="relative max-w-full">
			<BreadcrumbNavigation
				items={[
					{ label: "Genre", href: "/the-loai" },
					{ label: title || "Genre Detail" },
				]}
				className="my-6 px-4"
			/>
			<div className="2xl:before:hidden 2xl:after:hidden relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
				<p className="text-sky-500 dark:text-sky-400 top-0 -left-(--gutter-width) origin-bottom-right text-left font-mono text-sm font-semibold tracking-widest uppercase max-2xl:mb-4 max-2xl:px-2 max-sm:px-4 sm:text-xs 2xl:absolute 2xl:-translate-x-full 2xl:-translate-y-full 2xl:-rotate-90 2xl:text-right">
					Browse by genre
				</p>
			</div>
			<div className="relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
				<h2 className="max-w-lg px-2 text-[2.5rem]/10 font-semibold tracking-tighter text-balance max-sm:px-4 2xl:mt-0">
					{title || "Genre Detail"}
				</h2>
			</div>
			<div className="relative isolate mt-16">
				<div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 gap-6 max-md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
					<div className="border-r border-gray-950/5 dark:border-white/10" />
					<div className="border-l border-gray-950/5 lg:border-x dark:border-white/10" />
					<div className="border-l border-gray-950/5 max-lg:hidden xl:border-x dark:border-white/10" />
					<div className="border-l border-gray-950/5 max-xl:hidden dark:border-white/10" />
				</div>
				<ul className="grid grid-cols-2 gap-6 lg:grid-cols-3 xl:grid-cols-4">
					{data?.pages.map((page) =>
						page.data.items.map((comic) => (
							<li
								key={comic._id}
								className="max-lg:nth-[2n+1]:line-y group lg:max-xl:nth-[3n+1]:line-y xl:nth-[4n+1]:line-y"
							>
								<ComicCard comic={comic} />
							</li>
						)),
					)}
				</ul>
				<div ref={ref} className="mt-8 flex justify-center">
					{isFetchingNextPage && <div>Loading more...</div>}
				</div>
			</div>
		</div>
	);
};

export default GenreDetail;
