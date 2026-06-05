import { Role } from '@/types'

export const hasPermission = (userRole: Role | undefined, allowedRoles: Role[]) => {
  if (!userRole) return false
  return allowedRoles.includes(userRole)
}

export const canPublish = (role?: Role) => hasPermission(role, ['admin', 'editor_in_chief'])
export const canApprove = (role?: Role) => hasPermission(role, ['admin', 'editor_in_chief'])
export const canDeleteAnyPost = (role?: Role) => hasPermission(role, ['admin', 'editor_in_chief'])
export const canManageUsers = (role?: Role) => hasPermission(role, ['admin'])
export const canManageCategories = (role?: Role) => hasPermission(role, ['admin', 'editor_in_chief'])
export const canAccessSettings = (role?: Role) => hasPermission(role, ['admin'])
