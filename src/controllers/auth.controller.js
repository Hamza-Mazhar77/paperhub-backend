import {
  registerUserService,
  loginUserService,
} from "../services/auth.services.js";

export const registerUser = async (req, res) => {
  try {
    const { fullName, email, phone, password, college, program } = req.body;

    // Basic Validation
    if (!fullName || !password || !college || !program) {
      return res.status(400).json({
        success: false,
        message: "Full Name, Password, College and Program are required.",
      });
    }

    if (!email && !phone) {
      return res.status(400).json({
        success: false,
        message: "Email or Phone is required.",
      });
    }

    const user = await registerUserService({
      fullName,
      email,
      phone,
      password,
      college,
      program,
    });

    // Remove password before sending response
    const { password: _, ...userWithoutPassword } = user.toObject();

    return res.status(201).json({
      success: true,
      message: "User registered successfully.",
      data: userWithoutPassword,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { login, password } = req.body;

    if (!login || !password) {
      return res.status(400).json({
        success: false,
        message: "Login and password are required.",
      });
    }

    const result = await loginUserService(login, password);

    const { password: _, ...userWithoutPassword } = result.user.toObject();

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      data: {
        user: userWithoutPassword,
        token: result.token,
      },
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

