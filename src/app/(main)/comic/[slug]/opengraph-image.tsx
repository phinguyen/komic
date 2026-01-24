import { ImageResponse } from "next/og";
import { fetchComicDetail } from "@/features/comic/api/comic";

export const size = {
	width: 1200,
	height: 630,
};

export const contentType = "image/png";

interface PageProps {
	params: Promise<{
		slug: string;
	}>;
}

export default async function Image({ params }: PageProps) {
	const { slug } = await params;
	const comicResponse = await fetchComicDetail(slug);
	const comic = comicResponse.data.item;

	return new ImageResponse(
		<div
			style={{
				background: "linear-gradient(to bottom right, #0a0a0a, #1a1a1a)",
				width: "100%",
				height: "100%",
				display: "flex",
				alignItems: "stretch",
				fontFamily: "sans-serif",
				position: "relative",
				padding: "40px",
			}}
		>
			{/* Background Decoration */}
			<div
				style={{
					position: "absolute",
					top: "-100px",
					right: "-100px",
					width: "500px",
					height: "500px",
					borderRadius: "250px",
					background: "rgba(14, 165, 233, 0.1)",
					filter: "blur(80px)",
				}}
			/>

			<div
				style={{
					display: "flex",
					flex: 1,
					gap: "40px",
					alignItems: "center",
					zIndex: 10,
				}}
			>
				{/* Comic Cover */}
				<div
					style={{
						display: "flex",
						boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
						borderRadius: "16px",
						overflow: "hidden",
						border: "1px solid rgba(255, 255, 255, 0.1)",
					}}
				>
					{/* biome-ignore lint/performance/noImgElement: ImageResponse needs img tag for remote images */}
					<img
						src={`${process.env.NEXT_PUBLIC_THUMB_URL}/${comic.thumb_url}`}
						alt={comic.name}
						style={{
							width: "350px",
							height: "500px",
							objectFit: "cover",
						}}
					/>
				</div>

				{/* Comic Details */}
				<div
					style={{
						display: "flex",
						flexDirection: "column",
						flex: 1,
						justifyContent: "center",
					}}
				>
					<h1
						style={{
							fontSize: "64px",
							fontWeight: "900",
							color: "white",
							margin: 0,
							marginBottom: "16px",
							lineHeight: 1.1,
							letterSpacing: "-2px",
						}}
					>
						{comic.name}
					</h1>

					<div
						style={{
							display: "flex",
							gap: "12px",
							marginBottom: "24px",
						}}
					>
						<div
							style={{
								background: comic.status === "ongoing" ? "#10b981" : "#3b82f6",
								color: "white",
								padding: "4px 12px",
								borderRadius: "6px",
								fontSize: "18px",
								fontWeight: "bold",
								textTransform: "uppercase",
							}}
						>
							{comic.status}
						</div>
						{comic.category.slice(0, 2).map((cat) => (
							<div
								key={cat.id}
								style={{
									background: "rgba(255, 255, 255, 0.1)",
									color: "#e2e8f0",
									padding: "4px 12px",
									borderRadius: "6px",
									fontSize: "18px",
									fontWeight: "500",
								}}
							>
								{cat.name}
							</div>
						))}
					</div>

					<p
						style={{
							fontSize: "24px",
							color: "#94a3b8",
							margin: 0,
							lineHeight: 1.5,
							display: "-webkit-box",
							WebkitLineClamp: 3,
							WebkitBoxOrient: "vertical",
							overflow: "hidden",
						}}
					>
						{comic.content?.replace(/<[^>]*>/g, "").substring(0, 200)}...
					</p>
				</div>
			</div>
		</div>,
		{
			...size,
		},
	);
}
