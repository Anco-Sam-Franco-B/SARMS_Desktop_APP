export const hasPermission = (user, permission) => {
  return user?.permissions?.includes(permission) ?? false;
};

export const hasRole = (user, role) => {
  return user?.role === role;
};

export const hasAnyPermission = (user, permissions = []) => {
  return permissions.some((permission) =>
    hasPermission(user, permission)
  );
};

export const hasAllPermissions = (user, permissions = []) => {
  return permissions.every((permission) =>
    hasPermission(user, permission)
  );
};