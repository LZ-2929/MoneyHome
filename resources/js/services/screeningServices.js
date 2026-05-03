import crudClient from './crud';
import apiClient from './api';

const SCREENING_API = '/screenings';

const screeningService = {
    getAll: (params) => crudClient.get(SCREENING_API, params ),
    getById: (id) => crudClient.getById(SCREENING_API, id),
    create: (data) => crudClient.create(SCREENING_API, data),
    update: (id, data) => crudClient.update(SCREENING_API, id, data),
    delete: (id) => crudClient.remove(SCREENING_API, id),
    getByRemit: (remitId, isBeneficiary) =>
      apiClient.get(`${SCREENING_API}/by-remit-id`, {
        params: {
          remit_id: remitId,
          is_beneficiary: isBeneficiary,
        },
      }),
      
    approve: (id, remitId, isBeneficiary, remarks) =>
      apiClient.post(`/screenings/${id}/approve`, { remit_id: remitId, is_bene: isBeneficiary, remarks }),

    reject: (id, remitId, isBeneficiary, remarks) =>
      apiClient.post(`/screenings/${id}/reject`, { remit_id: remitId, is_bene: isBeneficiary, remarks }),

    screenNow: (remitId, isBeneficiary) =>
      apiClient.post(`/screenings/screen-now`, { remit_id: remitId, is_bene: isBeneficiary, }),
                
};

export default screeningService;