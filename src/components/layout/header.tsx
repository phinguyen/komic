const Header = () => {
	return (
		<div className="fixed inset-x-0 top-0 z-10 border-b border-black/5 dark:border-white/10">
			<div className="bg-white dark:bg-gray-950">
				<div className="flex h-14 items-center justify-between gap-8 px-4 sm:px-6 max-w-[1180px] mx-auto">
					<div className="flex items-center gap-4">
						<a href="/" aria-label="Home">
							<span className="text-2xl font-bold font-heading">Komic</span>
						</a>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Header;
