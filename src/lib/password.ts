const MIN_LENGTH = 8;
const MAX_LENGTH = 64;
const RULES = [/[A-Z]/, /[a-z]/, /[0-9]/, /[^A-Za-z0-9\s]/];

export function validatePassword(password: string, confirm: string) {
  if (password.length < MIN_LENGTH || password.length > MAX_LENGTH) {
    return `Password must be ${MIN_LENGTH}-${MAX_LENGTH} characters.`;
  }
  if (!RULES.every((rule) => rule.test(password))) {
    return "Password must include uppercase, lowercase letters, numbers, and special characters.";
  }
  if (password !== confirm) return "The passwords do not match.";
  return "";
}
