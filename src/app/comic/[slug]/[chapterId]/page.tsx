import type { Metadata } from "next";
import {
	fetchChapterDetail,
	fetchComicDetail,
} from "@/features/comic/api/comic";
import ChapterViewer from "@/features/comic/components/chapter-viewer";
import type { ServerDaum } from "@/types/comic";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string; chapterId: string }>;
}): Promise<Metadata> {
	const { slug, chapterId } = await params;
	const comicResponse = await fetchComicDetail(slug);
	const comic = comicResponse.data.item;

	return {
		title: `Chapter ${chapterId} - ${comic.name} | Komic`,
		description: `Read ${comic.name} Chapter ${chapterId} online.`,
	};
}

export default async function ChapterPage({
	params,
}: {
	params: Promise<{ slug: string; chapterId: string }>;
}) {
	const { slug, chapterId } = await params;
	const comicResponse = await fetchComicDetail(slug);
	const comic = comicResponse.data.item;

	// Find chapter
	// Prioritize finding the chapter in a default server or just the first one that has it.
	let foundChapter = null;
	// let serverName = "";
	// let serverName = "";
	let chapterList: ServerDaum[] = [];
	let currentIndex = -1;

	// Iterate through servers to find the chapter
	if (comic.chapters) {
		for (const server of comic.chapters) {
			const idx = server.server_data.findIndex(
				(c) => c.chapter_name === chapterId,
			);
			if (idx !== -1) {
				foundChapter = server.server_data[idx];
				// serverName = server.server_name;
				chapterList = server.server_data;
				currentIndex = idx;
				break;
			}
		}
	}

	if (!foundChapter) {
		return (
			<div className="flex items-center justify-center min-h-screen text-white">
				Chapter not found
			</div>
		);
	}

	// Fetch chapter images
	const chapterResponse = await fetchChapterDetail(
		foundChapter.chapter_api_data,
	);
	const chapterData = chapterResponse.data;

	// Construct images
	const domain = chapterData.domain_cdn;
	const path = chapterData.item.chapter_path;
	const images = chapterData.item.chapter_image.map(
		(img) => `${domain}/${path}/${img.image_file}`,
	);

	// Navigation
	// Assuming chapters are sorted DESCENDING (newest first)
	// Next Chapter (Reading flow) -> Index - 1
	// Previous Chapter (Reading flow) -> Index + 1
	// Navigation - Swapped per user request
	const nextChapter =
		currentIndex < chapterList.length - 1
			? chapterList[currentIndex + 1]
			: null;
	const prevChapter = currentIndex > 0 ? chapterList[currentIndex - 1] : null;

	return (
		<ChapterViewer
			images={images}
			chapterName={foundChapter.chapter_name}
			comicName={comic.name}
			prevChapterName={prevChapter?.chapter_name || null}
			nextChapterName={nextChapter?.chapter_name || null}
			comicSlug={slug}
			chapters={chapterList}
		/>
	);
}
