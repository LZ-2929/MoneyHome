import crudClient from './crud';
import apiClient from './api';

const CASH_CUSTOMER_API = '/cashCustomer';

const cashCustomerService = {
    getAll: (params) => crudClient.get(CASH_CUSTOMER_API, params),
    getById: (id) => crudClient.getById(CASH_CUSTOMER_API, id),
    create: (data) => crudClient.create(CASH_CUSTOMER_API, data),
    update: (id, data) => crudClient.update(CASH_CUSTOMER_API, id, data),
    delete: (id) => crudClient.remove(CASH_CUSTOMER_API, id),
    export: () => apiClient.get(`${CASH_CUSTOMER_API}/export`, {responseType: "blob"})
};

export default cashCustomerService;
