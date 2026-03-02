import crudClient from './crud';
import apiClient from './api';

const CORPORATE_CUSTOMER_API = '/corporateCustomer';

const corporateCustomerService = {
    getAll: (params) => crudClient.get(CORPORATE_CUSTOMER_API, params),
    getById: (id) => crudClient.getById(CORPORATE_CUSTOMER_API, id),
    create: (data) => crudClient.create(CORPORATE_CUSTOMER_API, data),
    update: (id, data) => crudClient.update(CORPORATE_CUSTOMER_API, id, data),
    delete: (id) => crudClient.remove(CORPORATE_CUSTOMER_API, id),

    getDocuments: async (id) => {
    const response = await apiClient.get(`/corporate-customers/${id}/documents`);
    return response.data; // ✅ now you can access nricFront directly
    },
    deleteDocument: async (id, type) => {
    const response = await apiClient.delete(`/corporate-customers/${id}/documents/${type}`);
    return response.data;
    },

};

export default corporateCustomerService;
