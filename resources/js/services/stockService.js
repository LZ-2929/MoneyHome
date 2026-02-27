import crudClient from './crud';
import apiClient from './api';

const STOCKS_API = '/stocks';

const stockService = {
	getAll: (params) => crudClient.get(STOCKS_API, params),
	getById: (id) => crudClient.getById(STOCKS_API, id),
	create: (data) => crudClient.create(STOCKS_API, data),
	update: (id, data) => crudClient.update(STOCKS_API, id, data),
	delete: (id) => crudClient.remove(STOCKS_API, id),
	export: () => apiClient.get(`${STOCKS_API}/export`, {responseType: "blob"}),
	//openStock: (id) => apiClient.post(`${STOCKS_API}/${id}/open`),
};

export default stockService;