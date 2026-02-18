import { UserRole } from '@achallenge/data';

export const RoleHierarchy: Record<UserRole, number> = {
    [UserRole.OWNER]: 3,
    [UserRole.ADMIN]: 2,
    [UserRole.VIEWER]: 1,
};

export function hasRole(userRole: UserRole, requiredRole: UserRole): boolean {
    return RoleHierarchy[userRole] >= RoleHierarchy[requiredRole];
}

export enum Permission {
    CREATE_TASK = 'CREATE_TASK',
    READ_TASK = 'READ_TASK',
    UPDATE_TASK = 'UPDATE_TASK',
    DELETE_TASK = 'DELETE_TASK',
    VIEW_AUDIT_LOG = 'VIEW_AUDIT_LOG',
    MANAGE_ORG = 'MANAGE_ORG',
}

export const RolePermissions: Record<UserRole, Permission[]> = {
    [UserRole.OWNER]: [
        Permission.CREATE_TASK,
        Permission.READ_TASK,
        Permission.UPDATE_TASK,
        Permission.DELETE_TASK,
        Permission.VIEW_AUDIT_LOG,
        Permission.MANAGE_ORG,
    ],
    [UserRole.ADMIN]: [
        Permission.CREATE_TASK,
        Permission.READ_TASK,
        Permission.UPDATE_TASK,
        Permission.DELETE_TASK,
        Permission.VIEW_AUDIT_LOG,
    ],
    [UserRole.VIEWER]: [Permission.READ_TASK],
};

export function hasPermission(userRole: UserRole, permission: Permission): boolean {
    return RolePermissions[userRole]?.includes(permission) || false;
}
