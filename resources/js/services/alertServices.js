import crudClient from './crud';
import apiClient from './api';

const ALERT_API = '/alerts';


const alertService = {
  getAlerts: (listType) =>
  crudClient.get(`${ALERT_API}?list_type=${listType}`)
    .then(res => res.data),

  createAlert: (data, listType) =>
  crudClient.create(ALERT_API, { ...data, list_type: listType }).then(res => res.data),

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