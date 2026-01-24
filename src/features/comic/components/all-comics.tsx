"use client";

import { useQuery } from "@tanstack/react-query";
import BlockHeader from "@/components/block-header";
import ComicCard from "@/components/comic-card";
import { ComicCardSkeleton } from "@/components/comic-card-skeleton";
import { fetchHomeComic } from "@/features/home/api/home";

const AllComic = () => {
	const { data, isLoading, error } = useQuery({
		queryKey: ["home-comic-block"],
		queryFn: () => fetchHomeComic({ pageParam: 1 }),
	});

	if (isLoading) {
		return (
			<div className="relative max-w-full">
				<BlockHeader title="All Comics" subtitle="Collection" url={`/comic`} />
				<div className="relative isolate mt-16 px-2 max-sm:px-4">
					<div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 gap-6 max-md:gap-5 lg:grid-cols-3 xl:grid-cols-5">
						<div className="border-r border-gray-950/5 dark:border-white/10" />
						<div className="border-l border-gray-950/5 lg:border-x dark:border-white/10" />
						<div className="border-l border-gray-950/5 max-lg:hidden xl:border-x dark:border-white/10" />
						<div className="border-l border-gray-950/5 max-xl:hidden xl:border-x dark:border-white/10" />
						<div className="border-l border-gray-950/5 max-xl:hidden dark:border-white/10" />
					</div>
					<ul className="grid grid-cols-2 gap-6 max-md:gap-5 lg:grid-cols-5 xl:grid-cols-5">
						{Array.from({ length: 10 }).map((_, i) => (
							<li
								key={`all-comic-skeleton-${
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
		return (
			<div className="p-4 text-center text-red-500">Error loading comics</div>
		);
	}

	const comics = data?.data.items.slice(0, 10) || [];

	return (
		<div className="relative max-w-full">
			<BlockHeader title="All Comics" subtitle="Collection" url={`/comic`} />
			<div className="relative isolate mt-16 px-2 max-sm:px-4">
				<div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 gap-6 max-md:gap-5 lg:grid-cols-3 xl:grid-cols-5">
					<div className="border-r border-gray-950/5 dark:border-white/10" />
					<div className="border-l border-gray-950/5 lg:border-x dark:border-white/10" />
					<div className="border-l border-gray-950/5 max-lg:hidden xl:border-x dark:border-white/10" />
					<div className="border-l border-gray-950/5 max-xl:hidden xl:border-x dark:border-white/10" />
					<div className="border-l border-gray-950/5 max-xl:hidden dark:border-white/10" />
				</div>
				<ul className="grid grid-cols-2 gap-6 max-md:gap-5 lg:grid-cols-5 xl:grid-cols-5">
					{comics.map((comic) => (
						<li
							key={comic._id}
							className="max-lg:nth-[2n+1]:line-y lg:max-xl:nth-[3n+1]:line-y xl:nth-[5n+1]:line-y"
						>
							<ComicCard comic={comic} />
						</li>
					))}
				</ul>
			</div>
		</div>
	);
};

export default AllComic;
