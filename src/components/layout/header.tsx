import { Menu01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import { ComicSearch } from "@/features/comic/components/comic-search";

const navigationItems = [
	{ label: "Home", href: "/" },
	{ label: "Comics", href: "/comic" },
	{ label: "Genres", href: "/the-loai" },
	{ label: "Changelog", href: "/changelog" },
];

const Header = () => {
	return (
		<header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 dark:border-white/10">
			<div className="bg-white/80 dark:bg-gray-950/80 backdrop-blur-md">
				<div className="flex h-14 items-center justify-between gap-8 max-w-[1180px] mx-auto px-4 sm:px-6 py-8">
					<div className="flex items-center justify-between flex-1 gap-8">
						<Link
							href="/"
							aria-label="Home"
							className="flex items-center gap-2"
						>
							<span className="text-2xl font-bold font-heading">Komic</span>
						</Link>

						<nav className="hidden md:flex items-center gap-6">
							{navigationItems.map((item) => (
								<Link
									key={item.href}
									href={item.href}
									className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
								>
									{item.label}
								</Link>
							))}
						</nav>
					</div>

					<div className="flex items-center gap-4">
						<ComicSearch />
						<Sheet>
							<SheetTrigger asChild>
								<Button variant="ghost" size="icon-sm" className="md:hidden">
									<HugeiconsIcon icon={Menu01Icon} />
									<span className="sr-only">Toggle Menu</span>
								</Button>
							</SheetTrigger>
							<SheetContent side="right" className="w-[80%] max-w-[300px]">
								<SheetHeader className="text-left border-b pb-4 mb-4">
									<SheetTitle className="font-heading font-black text-xl">
										Komic
									</SheetTitle>
								</SheetHeader>
								<nav className="flex flex-col gap-4">
									{navigationItems.map((item) => (
										<Link
											key={item.href}
											href={item.href}
											className="text-base font-medium px-2 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
										>
											{item.label}
										</Link>
									))}
								</nav>
							</SheetContent>
						</Sheet>
					</div>
				</div>
			</div>
		</header>
	);
};

export default Header;
