import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const BlockHeader = ({
	title,
	subtitle,
	url,
	textColor = "text-sky-500 dark:text-sky-400",
}: {
	title: string;
	subtitle: string;
	url: string;
	textColor?: string;
}) => {
	return (
		<>
			<div className="2xl:before:hidden 2xl:after:hidden relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
				<p
					className={cn(
						"top-0 -left-(--gutter-width) origin-bottom-right text-left font-mono text-sm font-semibold tracking-widest uppercase max-2xl:mb-4 max-2xl:px-2 max-sm:px-4 sm:text-xs 2xl:absolute 2xl:-translate-x-full 2xl:-translate-y-full 2xl:-rotate-90 2xl:text-right",
						textColor,
					)}
				>
					{subtitle}
				</p>
			</div>
			<div className="flex items-center justify-between mb-8 pr-1">
				<div className="relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
					<h2 className="max-w-lg px-2 text-[2.5rem]/10 font-semibold tracking-tighter text-balance max-sm:px-4 2xl:mt-0">
						{title}
					</h2>
				</div>
				<Button variant="ghost" className="gap-2" asChild>
					<Link href={url}>
						See all
						<HugeiconsIcon icon={ArrowRight01Icon} className="h-4 w-4" />
					</Link>
				</Button>
			</div>
		</>
	);
};

export default BlockHeader;
