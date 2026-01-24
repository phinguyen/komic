import type { Metadata } from "next";
import ListDetail from "@/features/comic/components/list-detail";

interface PageProps {
	params: Promise<{
		type: "truyen-moi" | "sap-ra-mat" | "dang-phat-hanh" | "hoan-thanh";
	}>;
}

const titles = {
	"truyen-moi": "New Comics",
	"sap-ra-mat": "Upcoming Comics",
	"dang-phat-hanh": "Ongoing Comics",
	"hoan-thanh": "Finished Comics",
};

export async function generateMetadata({
	params,
}: PageProps): Promise<Metadata> {
	const { type } = await params;
	const title = titles[type] || "Comics";

	return {
		title: `${title}`,
		description: `Explore ${title.toLowerCase()} on Komic.`,
	};
}

export default async function ListPage({ params }: PageProps) {
	const { type } = await params;

	return (
		<div className="grid min-h-dvh grid-cols-1 grid-rows-[1fr_1px_auto_1px_auto] justify-center pt-14.25 [--gutter-width:2.5rem] md:-mx-4 md:grid-cols-[var(--gutter-width)_minmax(0,1180px)_var(--gutter-width)] lg:mx-0">
			<div className="col-start-1 row-span-full row-start-1 hidden border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/5 md:block dark:[--pattern-fg:var(--color-white)]/10" />
			<div className="grid gap-24 pb-24 text-gray-950 sm:gap-40 md:pb-40 dark:text-white">
				<ListDetail type={type} title={titles[type]} />
			</div>
			<div className="row-span-full row-start-1 hidden border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed [--pattern-fg:var(--color-black)]/5 md:col-start-3 md:block dark:[--pattern-fg:var(--color-white)]/10" />
		</div>
	);
}
