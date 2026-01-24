import { Skeleton } from "@/components/ui/skeleton";

export const ComicCardSkeleton = () => {
	return (
		<div className="flex flex-col h-full rounded-xl p-2 relative">
			<Skeleton className="relative aspect-[1/1.5] w-full rounded-xl" />
			<div className="flex flex-1 flex-col p-2 space-y-2 mt-2">
				<Skeleton className="h-4 w-3/4" />
				<Skeleton className="h-3 w-1/2" />
				<div className="mt-auto pt-3 flex items-center justify-between">
					<Skeleton className="h-3 w-1/4" />
					<Skeleton className="h-3 w-1/4" />
				</div>
			</div>
		</div>
	);
};
