import crudClient from './crud';
import apiClient from './api';

const RATES_API = '/currencyRates';

const rateService = {
    getAll: (params) => crudClient.get(RATES_API, params ),
    getById: (id) => crudClient.getById(RATES_API, id),
    create: (data) => crudClient.create(RATES_API, data),
    update: (id, data) => crudClient.update(RATES_API, id, data),
    delete: (id) => crudClient.remove(RATES_API, id),
    getHistory: (params) => crudClient.get(`${RATES_API}/history`, params ),
    syncCurrencyRates: (params) => apiClient.post(`${RATES_API}/sync-rates`, params ),
    getSyncTime: () => apiClient.get(`${RATES_API}/get-sync-time`),
    getRateMargin: () => apiClient.get(`${RATES_API}/get-rate-margin`),
};

export default rateService;