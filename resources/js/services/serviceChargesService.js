import crudClient from './crud';
import apiClient from './api';

const SERVICE_CHARGE_API = '/service-charges';

const serviceChargesService = {
	getAll: (params) => crudClient.get(SERVICE_CHARGE_API),
	getById: (id) => crudClient.getById(SERVICE_CHARGE_API, id),
	create: (data) => crudClient.create(SERVICE_CHARGE_API, data),
	update: (id, data) => crudClient.update(SERVICE_CHARGE_API, id, data),
	delete: (id) => crudClient.remove(SERVICE_CHARGE_API, id),
	//openStock: (id) => apiClient.post(`${STOCKS_API}/${id}/open`),
};

export default serviceChargesService;