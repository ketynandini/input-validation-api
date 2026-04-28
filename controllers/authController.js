// 5.2 - Hanya dieksekusi jika lolos validasi
const register = (req, res) => {
    const { name, email, password } = req.body;
  
    // Simulasi simpan user (tanpa DB)
    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: { name, email },
    });
  };
  
  module.exports = { register };