import crudClient from './crud';
import apiClient from './api';

const ROLE_API = '/roles';

const roleService = {
    getAllRoles: (params) => crudClient.get(ROLE_API, params),
    createRole: (data) => crudClient.create(ROLE_API, data),
    updateRole: (id, data) => crudClient.update(ROLE_API, id, data),
    deleteRole: (id) => crudClient.remove(ROLE_API, id),

     // Assign permissions to role
    assignPermissionsToRole: (roleId, permissionIds) =>
        apiClient.post(`${ROLE_API}/${roleId}/permissions`, { permissionIds }),
};

export default roleService;
