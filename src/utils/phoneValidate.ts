import { PHONE_RULES, type PhoneCountryCode } from '../config/phoneRules'

export function validatePhone(
  value: string,
  country: PhoneCountryCode,
): { valid: boolean; reason?: string } {
  if (!value || !value.trim()) {
    return { valid: true }
  }

  const rules = PHONE_RULES[country]
  let cleaned = value.trim().replace(/[\s\-()]/g, '')

  for (const prefix of rules.strip) {
    if (cleaned.startsWith(prefix)) {
      cleaned = cleaned.slice(prefix.length)
      break
    }
  }

  if (!rules.regex.test(cleaned)) {
    return {
      valid: false,
      reason: `Invalid phone number for ${country} (expected ${rules.digits} digits)`,
    }
  }

  return { valid: true }
}
