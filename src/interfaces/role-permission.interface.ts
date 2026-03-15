type Permission = 'CREATE_CAR' | 'DELETE_CAR' | 'BAN_USER' | 'VIEW_STATS';

interface RolePermissions {
    [role: string]: Permission[];
}

export const ROLE_PERMISSIONS: RolePermissions = {
    admin: ['CREATE_CAR', 'DELETE_CAR', 'BAN_USER', 'VIEW_STATS'],
    manager: ['DELETE_CAR', 'VIEW_STATS'],
    seller: ['CREATE_CAR'],
    buyer: [],
};