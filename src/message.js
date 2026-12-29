export function validate(fields) {
  const { name, email, message, website } = fields ?? {};
  if (
    website ||
    ![name, email, message].every((v) => typeof v === 'string' && v.trim())
  )
    return null;
  if (
    name.length > 80 ||
    email.length > 254 ||
    message.length > 1200 ||
    /[\r\n]/.test(name + email) ||
    !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)
  )
    return null;
  return { name: name.trim(), email: email.trim(), message: message.trim() };
}
export function body({ name, email, message }) {
  return message + '\n\n' + name + '\n' + email;
}
