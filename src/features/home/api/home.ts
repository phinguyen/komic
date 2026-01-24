import apiInstance from "@/lib/api";
import type { ComicData, ComicResponse } from "@/types/comic";

const fetchHomeComic = async ({ pageParam = 1 }: { pageParam?: number }) => {
	const { data } = await apiInstance.get<ComicResponse<ComicData>>(
		`/home?page=${pageParam}`,
	);
	return data;
};

export { fetchHomeComic };
