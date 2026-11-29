import { useState } from 'react'

/**
 * Manages the currently highlighted role on the hero timeline.
 * Allows selecting a specific role to inspect its description.
 */
export function useActiveRole(roles, initialRoleId = null) {
  const defaultId = initialRoleId ?? roles[0]?.id ?? null
  const [activeRoleId, setActiveRoleId] = useState(defaultId)

  const activeRole = roles.find((role) => role.id === activeRoleId) ?? null

  return {
    activeRoleId,
    activeRole,
    selectRole: setActiveRoleId,
  }
}
