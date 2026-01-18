export const PermissionView = ({ permission, permissions, additional = true, children }) => {
    if (!Array.isArray(permissions)) return null;
    return permissions.includes(permission) && additional ? children : null;
}
