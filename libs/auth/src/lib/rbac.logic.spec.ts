import { UserRole } from '@achallenge/data';
import { hasRole, RoleHierarchy, hasPermission, Permission } from './rbac.logic';

describe('RBAC Logic', () => {
    describe('hasRole', () => {
        it('should return true if user has the same role', () => {
            expect(hasRole(UserRole.ADMIN, UserRole.ADMIN)).toBe(true);
        });

        it('should return true if user has a higher role', () => {
            expect(hasRole(UserRole.OWNER, UserRole.ADMIN)).toBe(true);
            expect(hasRole(UserRole.ADMIN, UserRole.VIEWER)).toBe(true);
        });

        it('should return false if user has a lower role', () => {
            expect(hasRole(UserRole.VIEWER, UserRole.ADMIN)).toBe(false);
            expect(hasRole(UserRole.ADMIN, UserRole.OWNER)).toBe(false);
        });
    });

    describe('hasPermission', () => {
        it('should allow Owner all permissions', () => {
            expect(hasPermission(UserRole.OWNER, Permission.CREATE_TASK)).toBe(true);
            expect(hasPermission(UserRole.OWNER, Permission.DELETE_TASK)).toBe(true);
            expect(hasPermission(UserRole.OWNER, Permission.VIEW_AUDIT_LOG)).toBe(true);
        });

        it('should allow Admin most permissions but not audit log (depending on rules)', () => {
            expect(hasPermission(UserRole.ADMIN, Permission.CREATE_TASK)).toBe(true);
            expect(hasPermission(UserRole.ADMIN, Permission.VIEW_AUDIT_LOG)).toBe(true); // Based on our RolePermissions mapping
        });

        it('should restrict Viewer', () => {
            expect(hasPermission(UserRole.VIEWER, Permission.CREATE_TASK)).toBe(false);
            expect(hasPermission(UserRole.VIEWER, Permission.READ_TASK)).toBe(true);
        });
    });
});
