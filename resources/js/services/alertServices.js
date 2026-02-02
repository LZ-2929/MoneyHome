import crudClient from './crud';
import apiClient from './api';

const ALERT_API = '/alerts';


const alertService = {
  getAllAlerts: (params) =>
    crudClient.get(ALERT_API, params).then((res) => res.data),

  createAlert: (data) =>
    crudClient.create(ALERT_API, data).then((res) => res.data),

  updateAlert: (id, data) =>
    crudClient.update(ALERT_API, id, data).then((res) => res.data),

  deleteAlert: (id) =>
    crudClient.remove(ALERT_API, id).then((res) => {
        // res.data may be undefined if backend returns 204
        return res || { message: 'Alert deleted' };
    }),

  getAlertOptions: () =>
    apiClient.get(`${ALERT_API}/option-listing`).then((res) => res.data),
};


export default alertService;