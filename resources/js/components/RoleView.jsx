export const RoleView = ({ roleToView, userRole, children }) => {
    if (!Array.isArray(roleToView)) return null;
    return roleToView.includes(userRole) ? children : null;
}
