const roleCheck = (requiredPermissions) => {
  return (req, res, next) => {
    const userPermissions = req.user.role.permissions;
    const hasPermission = requiredPermissions.every(perm => userPermissions.includes(perm));
    if (!hasPermission) return res.status(403).json({ message: 'Insufficient permissions' });
    next();
  };
};

module.exports = roleCheck;