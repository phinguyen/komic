import apiInstance from "@/lib/api";
import type {
	ChapterData,
	ComicData,
	ComicDetail,
	ComicResponse,
} from "@/types/comic";

/*
Available values : truyen-moi, sap-ra-mat, dang-phat-hanh, hoan-thanh
Default value : truyen-moi
*/

const fetchComicsByType = async ({
	type = "truyen-moi",
	pageParam = 1,
}: {
	type?: "truyen-moi" | "sap-ra-mat" | "dang-phat-hanh" | "hoan-thanh";
	pageParam?: number;
}) => {
	const { data } = await apiInstance.get<ComicResponse<ComicData>>(
		`/danh-sach/${type}?page=${pageParam}`,
	);
	return data;
};

const fetchComicDetail = async (slug: string) => {
	const { data } = await apiInstance.get<ComicResponse<ComicDetail>>(
		`/truyen-tranh/${slug}`,
	);
	return data;
};

const fetchChapterDetail = async (chapterApiData: string) => {
	const { data } = await apiInstance.get<ComicResponse<ChapterData>>(
		`${chapterApiData}`,
		{ timeout: 10000 },
	);
	return data;
};

const findComicsByName = async (name: string) => {
	const { data } = await apiInstance.get<ComicResponse<ComicData>>(
		`/tim-kiem?keyword=${name}`,
	);
	return data;
};

export {
	fetchComicsByType,
	fetchComicDetail,
	fetchChapterDetail,
	findComicsByName,
};
