const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) return false;
  if (!emailRegex.test(email)) return false;

  return true;
};

const validatePassword = (password) => {
  if (!password) return false;
  if (password.length < 6) return false;

  return true;
};

export {
  validatePassword,
  validateEmail
}