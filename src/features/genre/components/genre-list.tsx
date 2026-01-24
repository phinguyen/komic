"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { BreadcrumbNavigation } from "@/components/layout/breadcrumb-navigation";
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
			<BreadcrumbNavigation
				items={[{ label: "Genres" }]}
				className="my-6 px-4"
			/>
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
			<div className="relative isolate mt-16">
				<div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 gap-10 max-md:gap-5 lg:grid-cols-3 xl:grid-cols-4">
					<div className="border-r border-gray-950/5 dark:border-white/10" />
					<div className="border-l border-gray-950/5 lg:border-x dark:border-white/10" />
					<div className="border-l border-gray-950/5 max-lg:hidden xl:border-x dark:border-white/10" />
					<div className="border-l border-gray-950/5 max-xl:hidden dark:border-white/10" />
				</div>
				<ul className="grid grid-cols-2 gap-5 md:gap-10 lg:grid-cols-3 xl:grid-cols-4">
					{data?.data.items.map((genre) => (
						<li
							key={genre._id}
							className="max-lg:nth-[2n+1]:line-y lg:max-xl:nth-[3n+1]:line-y xl:nth-[4n+1]:line-y"
						>
							<Link
								href={`/the-loai/${genre.slug}`}
								className="grid place-content-center transition-colors hover:bg-gray-950/2.5 sm:px-2 sm:py-4 dark:hover:bg-white/2.5"
							>
								{genre.name}
							</Link>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
};

export default GenreList;
