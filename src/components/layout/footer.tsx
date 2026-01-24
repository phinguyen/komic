"use client";

import { LaptopIcon, Moon01Icon, Sun01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const Footer = () => {
	const { theme, setTheme } = useTheme();
	const [mounted, setMounted] = useState(false);

	// When mounted on client, now we can show the UI
	useEffect(() => setMounted(true), []);

	const themes = [
		{ id: "light", icon: Sun01Icon, label: "Light" },
		{ id: "dark", icon: Moon01Icon, label: "Dark" },
		{ id: "system", icon: LaptopIcon, label: "System" },
	];

	return (
		<footer className="border-t border-black/5 dark:border-white/10 bg-white dark:bg-gray-950">
			<div className="max-w-[1180px] mx-auto px-4 sm:px-6 py-8">
				<div className="flex flex-col md:flex-row justify-between items-center gap-8">
					<div className="flex items-center gap-2">
						<span className="text-sm font-heading font-bold">Komic</span>
						<span className="text-sm text-gray-500 dark:text-gray-400">
							© {new Date().getFullYear()}
						</span>
					</div>

					<div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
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

						<div className="flex items-center gap-1 p-1 rounded-full bg-gray-100 dark:bg-white/5 border border-black/5 dark:border-white/10">
							{mounted &&
								themes.map((t) => (
									<button
										key={t.id}
										type="button"
										onClick={() => setTheme(t.id)}
										className={cn(
											"p-1.5 rounded-full transition-all duration-200 group relative",
											theme === t.id
												? "bg-white dark:bg-white/10 text-sky-500 shadow-sm"
												: "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100",
										)}
										aria-label={`Switch to ${t.label} theme`}
									>
										<HugeiconsIcon icon={t.icon} className="h-4 w-4" />
										<span className="sr-only">{t.label}</span>
									</button>
								))}
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
