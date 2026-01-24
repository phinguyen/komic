import { formatDistanceToNow } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import type { Item } from "@/types/comic";

interface ComicCardProps {
	comic: Item;
}

const ComicCard = ({ comic }: ComicCardProps) => {
	return (
		<div className="flex flex-col h-full transition-colors hover:bg-gray-950/2.5 dark:hover:bg-white/2.5 rounded-xl p-2 relative group">
			<Link
				href={`/comic/${comic.slug}`}
				className="relative aspect-[1/1.5] w-full grayscale group-hover:grayscale-0 overflow-hidden rounded-xl bg-white outline outline-gray-950/5 dark:bg-gray-950 dark:outline-white/10 block"
			>
				<Image
					className="absolute inset-0 h-full w-full object-center object-cover"
					src={`${process.env.NEXT_PUBLIC_THUMB_URL}/${comic.thumb_url}`}
					alt={comic.name}
					width={230}
					height={300}
				/>
				<div className="absolute top-2 left-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded-full uppercase backdrop-blur-sm">
					{comic.status}
				</div>
			</Link>
			<div className="flex flex-1 flex-col p-2">
				<Link href={`/comic/${comic.slug}`}>
					<h2
						className="text-sm font-semibold leading-6 line-clamp-2"
						title={comic.name}
					>
						{comic.name}
					</h2>
				</Link>

				<div className="mt-2 flex flex-wrap gap-1.5">
					{comic.category.slice(0, 2).map((cat) => (
						<Link
							key={cat.id}
							href={`/the-loai/${cat.slug}`}
							className="inline-flex items-center rounded-md bg-gray-50 px-1.5 py-0.5 text-[10px] font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10 dark:bg-gray-400/10 dark:text-gray-400 dark:ring-gray-400/20 hover:bg-gray-100 dark:hover:bg-gray-400/20 transition-colors"
						>
							{cat.name}
						</Link>
					))}
				</div>

				<div className="mt-auto pt-3 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
					<span className="font-medium text-primary truncate max-w-[50%]">
						Chapter {comic.chaptersLatest?.[0]?.chapter_name}
					</span>
					<span className="truncate">
						{comic.updatedAt &&
							formatDistanceToNow(new Date(comic.updatedAt), {
								addSuffix: true,
							})}
					</span>
				</div>
			</div>
		</div>
	);
};

export default ComicCard;
