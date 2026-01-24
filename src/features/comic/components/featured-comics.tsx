"use client";

import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import Link from "next/link";
import ComicCard from "@/components/comic-card";
import { Button } from "@/components/ui/button";
import { fetchComicsByType } from "../api/comic";

interface FeaturedComicsProps {
	title: string;
	type: "truyen-moi" | "sap-ra-mat" | "dang-phat-hanh" | "hoan-thanh";
	className?: string;
}

const FeaturedComics = ({ title, type, className }: FeaturedComicsProps) => {
	const { data, isLoading, error } = useQuery({
		queryKey: ["featured-comics", type],
		queryFn: () => fetchComicsByType({ type }),
	});

	if (isLoading) {
		return <div>Loading {title}...</div>;
	}

	if (error) {
		return <div>Error loading {title}</div>;
	}

	const comics = data?.data.items.slice(0, 10) || [];

	return (
		<div className={clsx("relative max-w-full", className)}>
			<div className="2xl:before:hidden 2xl:after:hidden relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
				<p className="text-pink-500 dark:text-pink-400 top-0 -left-(--gutter-width) origin-bottom-right text-left font-mono text-sm font-semibold tracking-widest uppercase max-2xl:mb-4 max-2xl:px-2 max-sm:px-4 sm:text-xs 2xl:absolute 2xl:-translate-x-full 2xl:-translate-y-full 2xl:-rotate-90 2xl:text-right">
					{title}
				</p>
			</div>
			<div className="flex items-center justify-between mb-8">
				<div className="relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
					<h2 className="max-w-lg px-2 text-[2.5rem]/10 font-medium tracking-tighter text-balance max-sm:px-4 2xl:mt-0">
						{title}
					</h2>
				</div>
				<Button variant="ghost" className="gap-2" asChild>
					<Link href={`/danh-sach/${type}`}>
						See all
						<HugeiconsIcon icon={ArrowRight01Icon} className="h-4 w-4" />
					</Link>
				</Button>
			</div>
			<div className="relative isolate">
				<div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 gap-10 max-md:gap-5 lg:grid-cols-5 xl:grid-cols-5">
					<div className="border-r border-gray-950/5 dark:border-white/10" />
					<div className="border-l border-gray-950/5 lg:border-x dark:border-white/10" />
					<div className="border-l border-gray-950/5 max-lg:hidden xl:border-x dark:border-white/10" />
					<div className="border-l border-gray-950/5 max-xl:hidden dark:border-white/10" />
					<div className="border-l border-gray-950/5 max-xl:hidden dark:border-white/10" />
				</div>
				<ul className="grid grid-cols-2 gap-5 md:gap-10 lg:grid-cols-5 xl:grid-cols-5">
					{comics.map((comic) => (
						<li
							key={comic._id}
							className="group bg-gray-950/5 p-2 dark:bg-white/5"
						>
							<ComicCard comic={comic} />
						</li>
					))}
				</ul>
			</div>
		</div>
	);
};

export default FeaturedComics;
