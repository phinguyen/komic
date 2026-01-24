"use client";

import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import { formatDistanceToNow } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BreadcrumbNavigation } from "@/components/layout/breadcrumb-navigation";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchComicDetail } from "../api/comic";

interface ComicDetailProps {
	slug: string;
}

const ComicDetail = ({ slug }: ComicDetailProps) => {
	const { data, isLoading, error } = useQuery({
		queryKey: ["comic-detail", slug],
		queryFn: () => fetchComicDetail(slug),
	});

	const [selectedServer, setSelectedServer] = useState<string>("");

	useEffect(() => {
		if (data?.data.item?.chapters?.[0]?.server_name) {
			setSelectedServer(data.data.item.chapters[0].server_name);
		}
	}, [data]);

	if (isLoading) {
		return (
			<div className="relative max-w-full">
				<div className="my-6 px-4">
					<Skeleton className="h-6 w-48" />
				</div>
				<div className="grid gap-8 mt-10 md:grid-cols-[300px_1fr] px-4">
					<Skeleton className="relative aspect-2/3 w-full rounded-xl" />
					<div className="flex flex-col gap-4">
						<div className="space-y-2">
							<Skeleton className="h-10 w-3/4" />
							<Skeleton className="h-6 w-1/2" />
						</div>
						<div className="space-y-2 mt-4">
							<Skeleton className="h-4 w-full" />
							<Skeleton className="h-4 w-full" />
							<Skeleton className="h-4 w-2/3" />
						</div>
						<div className="flex gap-2 mt-4">
							<Skeleton className="h-6 w-20 rounded-full" />
							<Skeleton className="h-6 w-20 rounded-full" />
							<Skeleton className="h-6 w-20 rounded-full" />
						</div>
						<div className="grid grid-cols-2 gap-4 mt-4 md:w-fit">
							<div className="space-y-1">
								<Skeleton className="h-3 w-12" />
								<Skeleton className="h-4 w-20" />
							</div>
							<div className="space-y-1">
								<Skeleton className="h-3 w-12" />
								<Skeleton className="h-4 w-20" />
							</div>
						</div>
					</div>
				</div>
				<div className="mt-12 px-4">
					<Skeleton className="h-8 w-32 mb-6" />
					<div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
						{Array.from({ length: 12 }).map((_, i) => (
							<Skeleton
								key={`chapter-skeleton-${
									// biome-ignore lint/suspicious/noArrayIndexKey: skeleton
									i
								}`}
								className="h-12 w-full rounded-lg"
							/>
						))}
					</div>
				</div>
			</div>
		);
	}

	if (error) {
		return <div>Error loading comic detail</div>;
	}

	const comic = data?.data.item;

	if (!comic) {
		return <div>Comic not found</div>;
	}

	const breadcrumbItems = [
		{
			label: comic.category[0]?.name || "Comics",
			href: comic.category[0] ? `/the-loai/${comic.category[0].slug}` : "#",
		},
		{ label: comic.name },
	];

	const currentChapters =
		comic.chapters?.find((c) => c.server_name === selectedServer)
			?.server_data || [];

	return (
		<div className="relative max-w-full">
			<BreadcrumbNavigation items={breadcrumbItems} className="my-6 px-4" />
			<div className="grid gap-8 mt-10 md:grid-cols-[300px_1fr] px-4">
				<div className="relative aspect-2/3 w-full overflow-hidden border rounded-xl bg-gray-100 dark:bg-gray-800">
					<Image
						src={`${process.env.NEXT_PUBLIC_THUMB_URL}/${comic.thumb_url}`}
						alt={comic.name}
						fill
						className="object-cover"
						priority
					/>
				</div>
				<div className="flex flex-col gap-4">
					<div className="flex flex-col gap-1">
						<h1 className="text-3xl font-bold">{comic.name}</h1>
						<h2 className="text-xl font-semibold">
							{comic.origin_name.join(", ")}
						</h2>
					</div>
					{comic.content && (
						// biome-ignore lint/security/noDangerouslySetInnerHtml: i know what i'm doing
						<div dangerouslySetInnerHTML={{ __html: comic.content }} />
					)}
					<div className="flex flex-wrap gap-2">
						{comic.category.map((cat) => (
							<Link
								key={cat.id}
								href={`/the-loai/${cat.slug}`}
								className="px-3 py-1 bg-gray-100 hover:bg-gray-200 dark:bg-white/10 dark:hover:bg-white/20 rounded-full text-sm transition-colors"
							>
								{cat.name}
							</Link>
						))}
					</div>
					<div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3 md:w-fit">
						<div className="flex flex-col gap-1">
							<span className="text-gray-500 dark:text-gray-400">Status</span>
							<span className="font-medium">{comic.status}</span>
						</div>
						<div className="flex flex-col gap-1">
							<span className="text-gray-500 dark:text-gray-400">Updated</span>
							<span className="font-medium">
								{comic.updatedAt &&
									formatDistanceToNow(new Date(comic.updatedAt), {
										addSuffix: true,
									})}
							</span>
						</div>
					</div>
					{/* Description placeholder if available in API, currently Item interface doesn't show description field but API response might have it. Assuming standard Item fields for now. */}
				</div>
			</div>

			<div className="mt-12 px-4">
				<h2 className="text-2xl font-bold mb-6">Chapters</h2>

				{comic.chapters && comic.chapters.length > 0 && (
					<div className="flex flex-wrap gap-2 mb-6">
						{comic.chapters.map((chapter) => (
							<button
								key={chapter.server_name}
								onClick={() => setSelectedServer(chapter.server_name)}
								type="button"
								className={clsx(
									"px-4 py-2 rounded-lg text-sm font-medium transition-colors",
									selectedServer === chapter.server_name
										? "bg-primary text-primary-foreground"
										: "bg-gray-100 hover:bg-gray-200 dark:bg-white/5 dark:hover:bg-white/10",
								)}
							>
								{chapter.server_name}
							</button>
						))}
					</div>
				)}

				<div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
					{currentChapters.map((chapter) => (
						<Link
							key={chapter.chapter_api_data}
							href={`/comic/${comic.slug}/${chapter.chapter_name}`}
							className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-white/5 dark:hover:bg-white/10 transition-colors"
						>
							<span className="font-medium">
								Chapter {chapter.chapter_name}
							</span>
						</Link>
					))}
				</div>
			</div>
		</div>
	);
};

export default ComicDetail;
