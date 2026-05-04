import crudClient from './crud';
import apiClient from './api';

const CORPORATE_CUSTOMER_API = '/corporateCustomer';

const corporateCustomerService = {
    getAll: (params) => crudClient.get(CORPORATE_CUSTOMER_API, params),
    getById: (id) => crudClient.getById(CORPORATE_CUSTOMER_API, id),
    create: (data) => crudClient.createWithMedia(CORPORATE_CUSTOMER_API, data),
    update: (id, data) => crudClient.updateWithMedia(CORPORATE_CUSTOMER_API, id, data),
    delete: (id) => crudClient.remove(CORPORATE_CUSTOMER_API, id),

    getDocuments: async (id) => {
    const response = await apiClient.get(`/corporate-customers/${id}/documents`);
    return response.data; // now you can access nricFront directly
    },
    deleteDocument: async (id, type) => {
    const response = await apiClient.delete(`/corporate-customers/${id}/documents/${type}`);
    return response.data;
    },

    saveBeneficiary: async (customerId, data) => {
        const response = await apiClient.post(`/corporate-customers/${customerId}/beneficiaries`, data, {
            headers: { 'Content-Type': null }
        });
        return response.data.data; // updated customer object with beneficiaries
    },

    deleteBeneficiary: async (customerId, beneId) => {
        const response = await apiClient.delete(`/corporate-customers/${customerId}/beneficiaries/${beneId}`);
        return response.data.data; // updated customer object with beneficiaries
    },

};

export default corporateCustomerService;
