import crudClient from './crud';
import apiClient from './api';

const USER_API = '/users';

const userService = {
    getAll: (params) => crudClient.get(USER_API, params),
    getById: (id) => crudClient.getById(USER_API, id),
    create: (data) => crudClient.create(USER_API, data),
    update: (id, data) => crudClient.update(USER_API, id, data),
    delete: (id) => crudClient.remove(USER_API, id),

    //toggle user account status (active/inactive)
    updateAccountStatus: (user) =>
        apiClient.patch(`${USER_API}/${user.id}`, {
            name: user.name,
            email: user.email,
            location_id: user.location_id,
            active: user.active,
        }),

};

export default userService;
