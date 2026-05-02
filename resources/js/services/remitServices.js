import crudClient from './crud';
import apiClient from './api';

const REMIT_API = '/remits';

const remitService = {
    getAll: (params) => crudClient.get(REMIT_API, params ),
    getById: (id) => crudClient.getById(REMIT_API, id),
    create: (data) => crudClient.create(REMIT_API, data),
    update: (id, data) => crudClient.update(REMIT_API, id, data),
    delete: (id) => crudClient.remove(REMIT_API, id),
    getCommissionRate: (customerID, customerType, serviceType, currencyID) => 
    apiClient.post(`${REMIT_API}/get-commission-rate`, {
        customerID,
        customerType,
        serviceType,
        currencyID,
    }),
    getPayments: (id) => apiClient.get(`/remits/${id}/payments`),
    savePayments: (id, data) => apiClient.post(`/remits/${id}/payments`, data),
};

export default remitService;