"use client";

import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { useDebounce } from "react-use";
import { Badge } from "@/components/ui/badge";
import {
	CommandDialog,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { findComicsByName } from "../api/comic";

export function ComicSearch() {
	const [open, setOpen] = React.useState(false);
	const [query, setQuery] = React.useState("");
	const [debouncedQuery, setDebouncedQuery] = React.useState("");
	const router = useRouter();
	const searchParams = useSearchParams();

	React.useEffect(() => {
		if (searchParams.get("openSearch") === "true") {
			setOpen(true);
		}
	}, [searchParams]);

	useDebounce(
		() => {
			setDebouncedQuery(query);
		},
		500,
		[query],
	);

	const { data, isLoading } = useQuery({
		queryKey: ["search-comics", debouncedQuery],
		queryFn: () => findComicsByName(debouncedQuery),
		enabled: debouncedQuery.length > 0,
	});

	React.useEffect(() => {
		const down = (e: KeyboardEvent) => {
			if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
				e.preventDefault();
				setOpen((open) => !open);
			}
		};

		document.addEventListener("keydown", down);
		return () => document.removeEventListener("keydown", down);
	}, []);

	const onSelect = (slug: string) => {
		setOpen(false);
		router.push(`/comic/${slug}`);
	};

	return (
		<>
			<button
				type="button"
				onClick={() => setOpen(true)}
				className="flex items-center gap-1 px-2 py-1 rounded-full bg-gray-100 dark:bg-white/5 border border-black/5 dark:border-white/10 text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-colors max-md:p-2"
			>
				<HugeiconsIcon icon={Search01Icon} className="h-4 w-4" />
				<kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 px-1.5 font-mono text-[10px] font-medium opacity-100 md:flex">
					<span className="text-xs">⌘</span>K
				</kbd>
			</button>
			<CommandDialog open={open} onOpenChange={setOpen} shouldFilter={false}>
				<CommandInput
					key="search-input"
					placeholder="Type a comic name to search..."
					value={query}
					onValueChange={setQuery}
				/>
				<CommandList key="search-list" className="max-h-[min(450px,70vh)]">
					<CommandEmpty key="search-empty">
						{isLoading ? (
							<div className="flex items-center justify-center p-6 text-sky-500">
								<div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent mr-2" />
								Searching...
							</div>
						) : (
							"No comics found."
						)}
					</CommandEmpty>
					{data?.data.items && data.data.items.length > 0 ? (
						<CommandGroup key="search-results" heading="Results">
							{data.data.items.map((comic, index) => (
								<CommandItem
									key={`${comic._id}-${comic.slug}-${index}`}
									onSelect={() => onSelect(comic.slug)}
									className="flex items-center gap-4 cursor-pointer"
								>
									<div className="relative h-12 w-8 overflow-hidden rounded bg-gray-100 dark:bg-gray-800 shrink-0">
										<Image
											src={`${process.env.NEXT_PUBLIC_THUMB_URL}/${comic.thumb_url}`}
											alt={comic.name}
											fill
											sizes="32px"
											className="object-cover"
										/>
									</div>
									<div className="flex flex-col min-w-0 flex-1">
										<div className="flex items-center gap-2">
											<span className="font-medium text-sm truncate">
												{comic.name}
											</span>
											<Badge
												variant="secondary"
												className={cn(
													"px-1 py-0 text-[10px] uppercase font-bold",
													comic.status === "ongoing"
														? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
														: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
												)}
											>
												{comic.status}
											</Badge>
										</div>
										<div className="flex flex-wrap gap-1 items-center">
											{comic.category.slice(0, 3).map((cat) => (
												<span
													key={`${comic._id}-${cat.id}`}
													className="text-[10px] text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/5 px-1.5 py-0.5 rounded-md"
												>
													{cat.name}
												</span>
											))}
										</div>
									</div>
								</CommandItem>
							))}
						</CommandGroup>
					) : null}
				</CommandList>
			</CommandDialog>
		</>
	);
}
