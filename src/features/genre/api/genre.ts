import apiInstance from "@/lib/api";
import type { ComicResponse, ComicsByGenre, Genres } from "@/types/comic";

const fetchGenres = async () => {
	const { data } = await apiInstance.get<ComicResponse<Genres>>(`/the-loai`);
	return data;
};

const fetchComicsByGenre = async ({
	slug,
	pageParam = 1,
}: {
	slug: string;
	pageParam?: number;
}) => {
	const { data } = await apiInstance.get<ComicResponse<ComicsByGenre>>(
		`/the-loai/${slug}?page=${pageParam}`,
	);
	return data;
};

export { fetchGenres, fetchComicsByGenre };
