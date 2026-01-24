import { Mail01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const DisclaimerBlock = () => {
	return (
		<div className="relative mt-24 mb-12">
			<div className="2xl:before:hidden 2xl:after:hidden relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
				<p className="top-0 -left-(--gutter-width) origin-bottom-right text-left font-mono text-sm font-semibold tracking-widest uppercase max-2xl:mb-4 max-2xl:px-2 max-sm:px-4 sm:text-xs 2xl:absolute 2xl:-translate-x-full 2xl:-translate-y-full 2xl:-rotate-90 2xl:text-right text-gray-500 dark:text-gray-400">
					Legal
				</p>
			</div>
			<div className="relative before:absolute before:top-0 before:h-px before:w-[200vw] before:bg-gray-950/5 dark:before:bg-white/10 before:-left-[100vw] after:absolute after:bottom-0 after:h-px after:w-[200vw] after:bg-gray-950/5 dark:after:bg-white/10 after:-left-[100vw]">
				<h2 className="max-w-lg px-2 text-[2.5rem]/10 font-semibold tracking-tighter text-balance max-sm:px-4 2xl:mt-0 py-2">
					Copyright Disclaimer
				</h2>
			</div>
			<div className="mt-8 px-2 max-sm:px-4">
				<div className="max-w-2xl text-gray-600 dark:text-gray-400 leading-relaxed space-y-4">
					<p>
						All comics and content shown on this site are the property of their
						respective owners. Komic does not own, store, or host any of the
						files on its servers. All content shown is fetched from third-party
						APIs for informational and demonstration purposes only.
					</p>
					<p>
						If you are a copyright holder and believe that any content on this
						site infringes upon your rights, please reach out to us and we will
						be happy to address your concerns.
					</p>
					<div className="flex items-center gap-2 pt-4">
						<HugeiconsIcon icon={Mail01Icon} className="w-5 h-5 text-sky-500" />
						<a
							href="mailto:me@phinguyen.net"
							className="font-medium text-gray-900 dark:text-white hover:text-sky-500 dark:hover:text-sky-400 transition-colors"
						>
							me@phinguyen.net
						</a>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DisclaimerBlock;
