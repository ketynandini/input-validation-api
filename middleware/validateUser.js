const validateUser = (req, res, next) => {
  const { name, email, password } = req.body;

  let errors = [];

  // 1. Required fields
  if (!name) errors.push("Name is required");
  if (!email) errors.push("Email is required");
  if (!password) errors.push("Password is required");

  // 2. Email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email)) {
    errors.push("Invalid email format");
  }

  // 3. Password length
  if (password && password.length < 6) {
    errors.push("Password must be at least 6 characters");
  }

  // 4. Kalau ada error
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid input data",
      errors: errors,
    });
  }

  // lanjut ke controller
  next();
};

module.exports = validateUser;
