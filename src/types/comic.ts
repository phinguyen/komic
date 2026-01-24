export interface ComicResponse<T> {
	status: string;
	message: string;
	data: T;
}

export interface ComicData {
	seoOnPage: SeoOnPage;
	items: Item[];
	params: Params;
	type_list: string;
	APP_DOMAIN_FRONTEND: string;
	APP_DOMAIN_CDN_IMAGE: string;
}

export interface ComicDetail {
	seoOnPage: SeoOnPage;
	item: Item;
	params: Params;
	type_list: string;
	APP_DOMAIN_FRONTEND: string;
	APP_DOMAIN_CDN_IMAGE: string;
}

export interface SeoOnPage {
	titleHead: string;
	descriptionHead: string;
	og_type: string;
	og_image: string[];
}

export interface Item {
	_id: string;
	name: string;
	slug: string;
	origin_name: string[];
	status: string;
	thumb_url: string;
	sub_docquyen: boolean;
	content?: string;
	category: Category[];
	chapters?: Chapter[];
	updatedAt: string;
	chaptersLatest: ChaptersLatest[];
}

export interface Category {
	id: string;
	name: string;
	slug: string;
}

export interface ChaptersLatest {
	filename: string;
	chapter_name: string;
	chapter_title: string;
	chapter_api_data: string;
}

export interface Params {
	type_slug: string;
	filterCategory: string[];
	sortField: string;
	pagination: Pagination;
	itemsUpdateInDay: number;
}

export interface Pagination {
	totalItems: number;
	totalItemsPerPage: number;
	currentPage: number;
	pageRanges: number;
}

export interface Genres {
	items: Genre[];
}

export interface Genre {
	_id: string;
	slug: string;
	name: string;
}

export interface ComicsByGenre {
	seoOnPage: SeoOnPage;
	breadCrumb: BreadCrumb[];
	titlePage: string;
	items: Item[];
	params: Params;
	type_list: string;
	APP_DOMAIN_FRONTEND: string;
	APP_DOMAIN_CDN_IMAGE: string;
}

export interface BreadCrumb {
	name: string;
	slug?: string;
	isCurrent: boolean;
	position: number;
}

export interface Chapter {
	server_name: string;
	server_data: ServerDaum[];
}

export interface ServerDaum {
	filename: string;
	chapter_name: string;
	chapter_title: string;
	chapter_api_data: string;
}

export interface ChapterData {
	domain_cdn: string;
	item: ChapterDetail;
}

export interface ChapterDetail {
	_id: string;
	comic_name: string;
	chapter_name: string;
	chapter_title: string;
	chapter_path: string;
	chapter_image: ChapterImage[];
}

export interface ChapterImage {
	image_page: number;
	image_file: string;
}
