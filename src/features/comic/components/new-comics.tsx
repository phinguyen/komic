"use client";

import { useQuery } from "@tanstack/react-query";
import Autoplay from "embla-carousel-autoplay";
import ComicCard from "@/components/comic-card";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { fetchComicsByType } from "../api/comic";

const NewComics = () => {
	const { data, isLoading, error } = useQuery({
		queryKey: ["new-comics"],
		queryFn: () => fetchComicsByType({ type: "truyen-moi" }),
	});

	if (isLoading) {
		return <div>Loading new comics...</div>;
	}

	if (error) {
		return <div>Error loading new comics</div>;
	}

	const comics = data?.data.items.slice(0, 10) || [];

	return (
		<div className="relative max-w-full">
			<div className="2xl:before:hidden 2xl:after:hidden relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
				<p className="text-pink-500 dark:text-pink-400 top-0 -left-(--gutter-width) origin-bottom-right text-left font-mono text-sm font-semibold tracking-widest uppercase max-2xl:mb-4 max-2xl:px-2 max-sm:px-4 sm:text-xs 2xl:absolute 2xl:-translate-x-full 2xl:-translate-y-full 2xl:-rotate-90 2xl:text-right">
					Newest Comics
				</p>
			</div>
			<div className="relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
				<h2 className="max-w-lg px-2 text-[2.5rem]/10 font-medium tracking-tighter text-balance max-sm:px-4 2xl:mt-0">
					On Going
				</h2>
			</div>
			<div className="mt-16">
				<Carousel
					opts={{
						align: "start",
						loop: true,
					}}
					plugins={[
						Autoplay({
							delay: 4000,
						}),
					]}
					className="w-full"
				>
					<CarouselContent className="-ml-2 md:-ml-4">
						{comics.map((comic) => (
							<CarouselItem
								key={comic._id}
								className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/5"
							>
								<div className="h-full bg-gray-950/5 p-2 dark:bg-white/5 rounded-xl">
									<ComicCard comic={comic} />
								</div>
							</CarouselItem>
						))}
					</CarouselContent>
					<div className="hidden md:block">
						<CarouselPrevious />
						<CarouselNext />
					</div>
				</Carousel>
			</div>
		</div>
	);
};

export default NewComics;
