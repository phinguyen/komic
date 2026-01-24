"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { fetchGenres } from "../api/genre";

const GenreList = () => {
	const { data, isLoading, error } = useQuery({
		queryKey: ["genres"],
		queryFn: fetchGenres,
	});

	if (isLoading) {
		return <div>Loading genres...</div>;
	}

	if (error) {
		return <div>Error loading genres</div>;
	}

	return (
		<div className="w-full mb-10">
			<div className="2xl:before:hidden 2xl:after:hidden relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
				<p className="text-sky-500 dark:text-sky-400 top-0 -left-(--gutter-width) origin-bottom-right text-left font-mono text-sm font-semibold tracking-widest uppercase max-2xl:mb-4 max-2xl:px-2 max-sm:px-4 sm:text-xs 2xl:absolute 2xl:-translate-x-full 2xl:-translate-y-full 2xl:-rotate-90 2xl:text-right">
					Browse by genre
				</p>
			</div>
			<div className="relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
				<h2 className="max-w-lg px-2 text-[2.5rem]/10 font-medium tracking-tighter text-balance max-sm:px-4 2xl:mt-0">
					Genres
				</h2>
			</div>
			<div className="flex flex-wrap gap-2 mt-8">
				{data?.data.items.map((genre) => (
					<Link
						key={genre._id}
						href={`/the-loai/${genre.slug}`}
						className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 dark:bg-white/10 dark:hover:bg-white/20 rounded-lg text-sm transition-colors"
					>
						{genre.name}
					</Link>
				))}
			</div>
		</div>
	);
};

export default GenreList;
