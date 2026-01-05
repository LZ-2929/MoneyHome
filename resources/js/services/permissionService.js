import crudClient from './crud';

const PERMISSION_API = '/permissions';

const permissionService = {
    getAllPermissions: () => crudClient.get(PERMISSION_API),
};

export default permissionService;
