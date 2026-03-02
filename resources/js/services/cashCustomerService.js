import crudClient from './crud';
import apiClient from './api';

const CASH_CUSTOMER_API = '/cashCustomer';

const cashCustomerService = {
    getAll: (params) => crudClient.get(CASH_CUSTOMER_API, params),
    getById: (id) => crudClient.getById(CASH_CUSTOMER_API, id),
    create: (data) => crudClient.create(CASH_CUSTOMER_API, data),
    update: (id, data) => crudClient.update(CASH_CUSTOMER_API, id, data),
    delete: (id) => crudClient.remove(CASH_CUSTOMER_API, id),

    getDocuments: async (id) => {
    const response = await apiClient.get(`/cash-customers/${id}/documents`);
    return response.data; // ✅ now you can access nricFront directly
    },
    deleteDocument: async (id, type) => {
    const response = await apiClient.delete(`/cash-customers/${id}/documents/${type}`);
    return response.data;
    },

};

export default cashCustomerService;
