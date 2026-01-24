"use client";

import {
	ArrowLeftIcon,
	ArrowRightIcon,
	ArrowUpIcon,
	ListIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { ServerDaum } from "@/types/comic";

interface ChapterViewerProps {
	images: string[];
	chapterName: string;
	comicName: string;
	prevChapterName: string | null;
	nextChapterName: string | null;
	comicSlug: string;
	chapters: ServerDaum[];
}

const ChapterViewer = ({
	images,
	chapterName,
	comicName,
	prevChapterName,
	nextChapterName,
	comicSlug,
	chapters,
}: ChapterViewerProps) => {
	const router = useRouter();
	const [showHeader, setShowHeader] = useState(true);
	const [lastScrollY, setLastScrollY] = useState(0);
	const [isChapterListOpen, setIsChapterListOpen] = useState(false);

	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			// Skip shortcuts if user is typing in an input (though none currently exist here)
			if (
				e.target instanceof HTMLInputElement ||
				e.target instanceof HTMLTextAreaElement
			) {
				return;
			}

			if (e.key === "ArrowLeft" && prevChapterName) {
				router.push(`/comic/${comicSlug}/${prevChapterName}`);
			} else if (e.key === "ArrowRight" && nextChapterName) {
				router.push(`/comic/${comicSlug}/${nextChapterName}`);
			} else if (e.key.toLowerCase() === "t") {
				window.scrollTo({ top: 0, behavior: "smooth" });
			} else if (e.key.toLowerCase() === "m") {
				setIsChapterListOpen((prev) => !prev);
			} else if (e.key.toLowerCase() === "h") {
				router.push(`/comic/${comicSlug}`);
			}
		};

		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [prevChapterName, nextChapterName, comicSlug, router]);

	useEffect(() => {
		const handleScroll = () => {
			const currentScrollY = window.scrollY;
			if (currentScrollY > lastScrollY && currentScrollY > 100) {
				setShowHeader(false);
			} else {
				setShowHeader(true);
			}
			setLastScrollY(currentScrollY);
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, [lastScrollY]);

	return (
		<div className="relative min-h-screen bg-black text-white">
			{/* Header */}
			<header
				className={cn(
					"fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md transition-transform duration-300 border-b border-white/10",
					showHeader ? "translate-y-0" : "-translate-y-full",
				)}
			>
				<div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
					<div className="flex items-center gap-3 overflow-hidden">
						<Link
							href={`/comic/${comicSlug}`}
							className="p-2 hover:bg-white/10 rounded-full transition-colors shrink-0"
						>
							<ArrowLeftIcon className="w-5 h-5" />
						</Link>
						<div className="flex flex-col min-w-0">
							<h1 className="text-sm font-semibold truncate">{comicName}</h1>
							<p className="text-xs text-gray-400 truncate">
								Chapter {chapterName}
							</p>
						</div>
					</div>

					<div className="flex items-center gap-2 shrink-0">
						<Sheet open={isChapterListOpen} onOpenChange={setIsChapterListOpen}>
							<SheetTrigger asChild>
								<Button
									variant="ghost"
									size="icon"
									className="text-white hover:bg-white/10 hover:text-white"
								>
									<ListIcon className="w-5 h-5" />
								</Button>
							</SheetTrigger>
							<SheetContent
								side="right"
								className="w-[300px] bg-zinc-900 border-zinc-800 text-white p-0"
							>
								<SheetHeader className="p-4 border-b border-zinc-800">
									<SheetTitle className="text-white">Chapter List</SheetTitle>
								</SheetHeader>
								<div className="overflow-y-auto h-[calc(100vh-5rem)] p-2">
									<div className="grid gap-1">
										{chapters.map((chapter) => (
											<Link
												key={chapter.chapter_name}
												href={`/comic/${comicSlug}/${chapter.chapter_name}`}
												className={cn(
													"px-3 py-2 rounded-lg text-sm transition-colors",
													chapter.chapter_name === chapterName
														? "bg-primary text-primary-foreground font-medium"
														: "hover:bg-white/10 text-gray-300",
												)}
											>
												Chapter {chapter.chapter_name}
											</Link>
										))}
									</div>
								</div>
							</SheetContent>
						</Sheet>

						<Button
							variant="ghost"
							size="icon"
							disabled={!prevChapterName}
							asChild={!!prevChapterName}
							className="text-white hover:bg-white/10 hover:text-white disabled:text-white/30"
						>
							{prevChapterName ? (
								<Link href={`/comic/${comicSlug}/${prevChapterName}`}>
									<ArrowLeftIcon className="w-5 h-5" />
								</Link>
							) : (
								<ArrowLeftIcon className="w-5 h-5" />
							)}
						</Button>

						<Button
							variant="ghost"
							size="icon"
							disabled={!nextChapterName}
							asChild={!!nextChapterName}
							className="text-white hover:bg-white/10 hover:text-white disabled:text-white/30"
						>
							{nextChapterName ? (
								<Link href={`/comic/${comicSlug}/${nextChapterName}`}>
									<ArrowRightIcon className="w-5 h-5" />
								</Link>
							) : (
								<ArrowRightIcon className="w-5 h-5" />
							)}
						</Button>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<main className="pt-0 pb-20 max-w-4xl mx-auto">
				<div className="flex flex-col">
					{images.map((src, index) => (
						<ChapterImage
							key={`${src}-${
								// biome-ignore lint/suspicious/noArrayIndexKey: dont have key
								index
							}`}
							src={src}
							index={index}
						/>
					))}
				</div>
			</main>

			{/* Footer Navigation */}
			<div className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-t border-white/10 p-4">
				<div className="max-w-md mx-auto flex items-center justify-between gap-4">
					<Button
						variant="outline"
						className="flex-1 bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white disabled:opacity-50"
						disabled={!prevChapterName}
						asChild={!!prevChapterName}
					>
						{prevChapterName ? (
							<Link href={`/comic/${comicSlug}/${prevChapterName}`}>
								Previous
							</Link>
						) : (
							<span>Previous</span>
						)}
					</Button>

					<Button
						variant="outline"
						size="icon"
						className="bg-transparent border-white/20 text-white hover:bg-white/10"
						onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
					>
						<ArrowUpIcon className="w-5 h-5" />
					</Button>

					<Button
						variant="outline"
						className="flex-1 bg-transparent border-white/20 text-white hover:bg-white/10 hover:text-white disabled:opacity-50"
						disabled={!nextChapterName}
						asChild={!!nextChapterName}
					>
						{nextChapterName ? (
							<Link href={`/comic/${comicSlug}/${nextChapterName}`}>Next</Link>
						) : (
							<span>Next</span>
						)}
					</Button>
				</div>
			</div>
		</div>
	);
};

const ChapterImage = ({ src, index }: { src: string; index: number }) => {
	const { ref, inView } = useInView({
		triggerOnce: true,
		rootMargin: "200px 0px",
	});

	return (
		<div
			ref={ref}
			className="relative w-full min-h-[50vh] flex items-center justify-center bg-zinc-900"
		>
			{inView ? (
				// eslint-disable-next-line @next/next/no-img-element
				// biome-ignore lint/performance/noImgElement: dont know image domain
				<img
					src={src}
					alt={`Page ${index + 1}`}
					className="w-full h-auto object-contain"
					loading="lazy"
				/>
			) : (
				<div className="w-10 h-10 border-4 border-white/20 border-t-white/60 rounded-full animate-spin" />
			)}
		</div>
	);
};

export default ChapterViewer;
