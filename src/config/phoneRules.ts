export const PHONE_RULES = {
  SG: { digits: 8, regex: /^[89]\d{7}$/, strip: ['+65', '65'] },
  IN: { digits: 10, regex: /^[6-9]\d{9}$/, strip: ['+91', '91'] },
  US: { digits: 10, regex: /^\d{10}$/, strip: ['+1', '1'] },
  GB: { digits: 10, regex: /^[07]\d{9}$/, strip: ['+44', '44'] },
} as const

export type PhoneCountryCode = keyof typeof PHONE_RULES
