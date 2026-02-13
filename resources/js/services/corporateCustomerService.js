import crudClient from './crud';
import apiClient from './api';

const CORPORATE_CUSTOMER_API = '/corporateCustomer';

const corporateCustomerService = {
    getAll: (params) => crudClient.get(CORPORATE_CUSTOMER_API, params),
    getById: (id) => crudClient.getById(CORPORATE_CUSTOMER_API, id),
    create: (data) => crudClient.create(CORPORATE_CUSTOMER_API, data),
    update: (id, data) => crudClient.update(CORPORATE_CUSTOMER_API, id, data),
    delete: (id) => crudClient.remove(CORPORATE_CUSTOMER_API, id),
};

export default corporateCustomerService;
