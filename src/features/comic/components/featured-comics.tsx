"use client";

import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import BlockHeader from "@/components/block-header";
import ComicCard from "@/components/comic-card";
import { ComicCardSkeleton } from "@/components/comic-card-skeleton";
import { fetchComicsByType } from "../api/comic";

interface FeaturedComicsProps {
	title: string;
	subtitle: string;
	type: "truyen-moi" | "sap-ra-mat" | "dang-phat-hanh" | "hoan-thanh";
	className?: string;
	textColor?: string;
}

const FeaturedComics = ({
	title,
	subtitle,
	type,
	className,
	textColor,
}: FeaturedComicsProps) => {
	const { data, isLoading, error } = useQuery({
		queryKey: ["featured-comics", type],
		queryFn: () => fetchComicsByType({ type }),
	});

	if (isLoading) {
		return (
			<div className={clsx("relative max-w-full mb-10", className)}>
				<BlockHeader
					title={title}
					subtitle={subtitle}
					url={`/danh-sach/${type}`}
					textColor={textColor}
				/>
				<div className="relative isolate">
					<div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 gap-6 max-md:gap-5 lg:grid-cols-5 xl:grid-cols-5">
						<div className="border-r border-gray-950/5 dark:border-white/10" />
						<div className="border-l border-gray-950/5 lg:border-x dark:border-white/10" />
						<div className="border-l border-gray-950/5 max-lg:hidden xl:border-x dark:border-white/10" />
						<div className="border-l border-gray-950/5 max-xl:hidden xl:border-x dark:border-white/10" />
						<div className="border-l border-gray-950/5 max-xl:hidden dark:border-white/10" />
					</div>
					<ul className="grid grid-cols-2 gap-6 max-md:gap-5 lg:grid-cols-5 xl:grid-cols-5">
						{Array.from({ length: 10 }).map((_, i) => (
							<li
								key={`featured-skeleton-${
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
		return <div>Error loading {title}</div>;
	}

	const comics = data?.data.items.slice(0, 10) || [];

	return (
		<div className={clsx("relative max-w-full mb-10", className)}>
			<BlockHeader
				title={title}
				subtitle={subtitle}
				url={`/danh-sach/${type}`}
				textColor={textColor}
			/>
			<div className="relative isolate">
				<div className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 gap-6 max-md:gap-5 lg:grid-cols-5 xl:grid-cols-5">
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

export default FeaturedComics;
