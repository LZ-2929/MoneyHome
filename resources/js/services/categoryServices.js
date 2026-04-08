import apiClient from './api';

const CATEGORY_API = '/categories';

const categoryService = {
	getOptions: (category) =>
		apiClient.get(`${CATEGORY_API}/options`, {
			params: { category },
		}),
};

export default categoryService;