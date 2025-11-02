// Common password patterns to check against
const COMMON_PASSWORDS = [
  "password",
  "123456",
  "qwerty",
  "admin",
  "welcome",
  "letmein",
  "123456789",
  "12345678",
  "abc123",
  "password123",
]

// Minimum requirements
const MIN_LENGTH = 10
const REQUIRES_UPPERCASE = true
const REQUIRES_LOWERCASE = true
const REQUIRES_NUMBER = true
const REQUIRES_SPECIAL = true

/**
 * Validates password strength
 * @param password The password to validate
 * @returns Object with validation results
 */
export function validatePasswordStrength(password: string) {
  // Check if password is empty
  if (!password) {
    return {
      isStrong: false,
      score: 0,
      feedback: "Password is required",
    }
  }

  // Check length
  const hasMinLength = password.length >= MIN_LENGTH

  // Check character types
  const hasUppercase = /[A-Z]/.test(password)
  const hasLowercase = /[a-z]/.test(password)
  const hasNumber = /[0-9]/.test(password)
  const hasSpecial = /[^A-Za-z0-9]/.test(password)

  // Check if it's a common password
  const isCommonPassword = COMMON_PASSWORDS.some((commonPw) => password.toLowerCase().includes(commonPw))

  // Calculate score (0-5)
  let score = 0
  if (hasMinLength) score++
  if (hasUppercase) score++
  if (hasLowercase) score++
  if (hasNumber) score++
  if (hasSpecial) score++
  if (isCommonPassword) score = Math.max(0, score - 2) // Penalize common passwords

  // Determine if password meets minimum requirements
  const meetsRequirements =
    hasMinLength &&
    (!REQUIRES_UPPERCASE || hasUppercase) &&
    (!REQUIRES_LOWERCASE || hasLowercase) &&
    (!REQUIRES_NUMBER || hasNumber) &&
    (!REQUIRES_SPECIAL || hasSpecial) &&
    !isCommonPassword

  // Generate feedback message
  let feedback = ""
  if (!hasMinLength) {
    feedback = `Password must be at least ${MIN_LENGTH} characters long`
  } else if (REQUIRES_UPPERCASE && !hasUppercase) {
    feedback = "Password must include at least one uppercase letter"
  } else if (REQUIRES_LOWERCASE && !hasLowercase) {
    feedback = "Password must include at least one lowercase letter"
  } else if (REQUIRES_NUMBER && !hasNumber) {
    feedback = "Password must include at least one number"
  } else if (REQUIRES_SPECIAL && !hasSpecial) {
    feedback = "Password must include at least one special character"
  } else if (isCommonPassword) {
    feedback = "Password is too common and easily guessable"
  } else if (score <= 2) {
    feedback = "Password is weak"
  } else if (score <= 3) {
    feedback = "Password is fair"
  } else if (score <= 4) {
    feedback = "Password is good"
  } else {
    feedback = "Password is strong"
  }

  return {
    isStrong: meetsRequirements,
    score,
    feedback,
  }
}

/**
 * Sanitizes user input to prevent XSS attacks
 * @param input String to sanitize
 * @returns Sanitized string
 */
export function sanitizeInput(input: string): string {
  if (!input) return ""

  return input.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;")
}

/**
 * Validates email format
 * @param email Email to validate
 * @returns Whether the email is valid
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}
