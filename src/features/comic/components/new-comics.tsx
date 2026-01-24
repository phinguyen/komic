"use client";

import { useQuery } from "@tanstack/react-query";
import Autoplay from "embla-carousel-autoplay";
import ComicCard from "@/components/comic-card";
import { ComicCardSkeleton } from "@/components/comic-card-skeleton";
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from "@/components/ui/carousel";
import { fetchComicsByType } from "../api/comic";

const NewComicsCarousel = () => {
	const { data, isLoading, error } = useQuery({
		queryKey: ["new-comics"],
		queryFn: () => fetchComicsByType({ type: "truyen-moi" }),
	});

	if (isLoading) {
		return (
			<div className="relative max-w-full">
				<div className="my-10 px-2">
					<Carousel className="w-full">
						<CarouselContent className="-ml-2 md:-ml-4">
							{Array.from({ length: 5 }).map((_, i) => (
								<CarouselItem
									key={`new-comics-skeleton-${
										// biome-ignore lint/suspicious/noArrayIndexKey: skeleton
										i
									}`}
									className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/5"
								>
									<div className="h-full bg-gray-950/5 dark:bg-white/5 rounded-2xl">
										<ComicCardSkeleton />
									</div>
								</CarouselItem>
							))}
						</CarouselContent>
					</Carousel>
				</div>
			</div>
		);
	}

	if (error) {
		return <div>Error loading new comics</div>;
	}

	const comics = data?.data.items.slice(0, 10) || [];

	return (
		<div className="relative max-w-full">
			<div className="my-10">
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
					className="w-full px-2"
				>
					<CarouselContent className="-ml-2 md:-ml-4">
						{comics.map((comic) => (
							<CarouselItem
								key={comic._id}
								className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/5"
							>
								<div className="h-full bg-gray-950/5 dark:bg-white/5 rounded-2xl">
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

export default NewComicsCarousel;
