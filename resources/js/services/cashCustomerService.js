import crudClient from './crud';
import apiClient from './api';

const CASH_CUSTOMER_API = '/cashCustomer';

const cashCustomerService = {
    getAll: (params) => crudClient.get(CASH_CUSTOMER_API, params),
    getById: (id) => crudClient.getById(CASH_CUSTOMER_API, id),
    create: (data) => crudClient.createWithMedia(CASH_CUSTOMER_API, data),
    update: (id, data) => crudClient.updateWithMedia(CASH_CUSTOMER_API, id, data),
    delete: (id) => crudClient.remove(CASH_CUSTOMER_API, id),

    getDocuments: async (id) => {
        const response = await apiClient.get(`/cash-customers/${id}/documents`);
        return response.data;
    },
    
    deleteDocument: async (id, type) => {
    const response = await apiClient.delete(`/cash-customers/${id}/documents/${type}`);
    return response.data;
    },

    saveBeneficiary: async (customerId, data) => {
        const response = await apiClient.post(`/cash-customers/${customerId}/beneficiaries`, data, {
            headers: { 'Content-Type': null }
        });
        return response.data.data; // updated customer object with beneficiaries
    },

    deleteBeneficiary: async (customerId, beneId) => {
        const response = await apiClient.delete(`/cash-customers/${customerId}/beneficiaries/${beneId}`);
        return response.data.data; // updated customer object with beneficiaries
    },

    export: () => apiClient.get(`${CASH_CUSTOMER_API}/export`, {responseType: "blob"})
};

export default cashCustomerService;
