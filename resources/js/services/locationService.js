import crudClient from './crud';
import apiClient from './api';

const LOCATION_API = '/locations';

const locationService = {
    getLocationOptions: () => apiClient.get(`${LOCATION_API}/option-listing`),
};

export default locationService;
