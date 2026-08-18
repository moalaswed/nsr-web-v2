/**
 * Utility functions for domain verification and security checks.
 * This module contains no server-only dependencies (e.g. next/headers)
 * and can be safely imported by both Client Components and Server Components.
 */

export const NSR_DOMAIN_REGEX = /^[a-zA-Z0-9._%+-]+@nsr\.ly$/i

/**
 * Validates if an email address strictly ends with the official @nsr.ly domain.
 */
export function validateNsrDomain(email: string): boolean {
  if (!email || typeof email !== 'string') return false
  const trimmed = email.trim().toLowerCase()
  return trimmed.endsWith('@nsr.ly') && trimmed.indexOf('@') > 0 && trimmed.indexOf('@') === trimmed.lastIndexOf('@')
}
