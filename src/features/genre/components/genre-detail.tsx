"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import ComicCard from "@/components/comic-card";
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
		return <div>Loading...</div>;
	}

	if (error) {
		return <div>Error: {error.message}</div>;
	}

	const title = data?.pages?.[0]?.data?.titlePage;

	return (
		<div className="relative max-w-full">
			<BreadcrumbNavigation
				items={[
					{ label: "Genre", href: "/the-loai/all" },
					{ label: title || "Genre Detail" },
				]}
				className="mb-6 px-4"
			/>
			<h1 className="px-4">{title || "Genre Detail"}</h1>
			<div className="relative isolate mt-16">
				<div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 gap-10 max-md:gap-5 lg:grid-cols-3 xl:grid-cols-4">
					<div className="border-r border-gray-950/5 dark:border-white/10" />
					<div className="border-l border-gray-950/5 lg:border-x dark:border-white/10" />
					<div className="border-l border-gray-950/5 max-lg:hidden xl:border-x dark:border-white/10" />
					<div className="border-l border-gray-950/5 max-xl:hidden dark:border-white/10" />
				</div>
				<ul className="grid grid-cols-2 gap-5 md:gap-10 lg:grid-cols-3 xl:grid-cols-4">
					{data?.pages.map((page) =>
						page.data.items.map((comic) => (
							<li
								key={comic._id}
								className="max-lg:nth-[2n+1]:line-y group lg:max-xl:nth-[3n+1]:line-y xl:nth-[4n+1]:line-y bg-gray-950/5 p-2 dark:bg-white/5"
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
