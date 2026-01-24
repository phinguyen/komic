import Link from "next/link";

const Footer = () => {
	return (
		<footer className="border-t border-black/5 dark:border-white/10 bg-white dark:bg-gray-950">
			<div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-8">
				<div className="flex flex-col md:flex-row justify-between items-center gap-4">
					<div className="flex items-center gap-2">
						<span className="text-sm font-heading font-bold">Komic</span>
						<span className="text-sm text-gray-500 dark:text-gray-400">
							© {new Date().getFullYear()}
						</span>
					</div>
					<div className="flex items-center gap-6">
						<Link
							href="/the-loai/all"
							className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
						>
							Genres
						</Link>
						<Link
							href="/danh-sach/truyen-moi"
							className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
						>
							New Releases
						</Link>
						<Link
							href="/changelog"
							className="text-sm text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
						>
							Changelog
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
