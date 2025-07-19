// dummyAuthService.ts
import type {
  ChangePasswordData,
  ForgotPasswordData,
  LoginCredentials,
  RegisterCredentials,
  ResetPasswordData,
  UpdateProfileData,
} from "@/components/store/user";

// Dummy users for testing
const DUMMY_USERS = [
  {
    id: 1,
    email: "customer@test.com",
    password: "password123",
    role: "customer",
    name: "John Customer",
    firstName: "John",
    lastName: "Customer",
    phone: "+1234567890",
    isAdmin: false,
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: 2,
    email: "admin@test.com",
    password: "admin123",
    role: "admin",
    name: "Jane Admin",
    firstName: "Jane",
    lastName: "Admin",
    phone: "+1234567891",
    isAdmin: true,
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
];

// Generate dummy JWT token
const generateDummyToken = (user: any) => {
  const payload = {
    userId: user.id,
    email: user.email,
    role: user.role,
    exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
  };
  return btoa(JSON.stringify(payload));
};

// Generate refresh token
const generateRefreshToken = (user: any) => {
  const payload = {
    userId: user.id,
    type: "refresh",
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
  };
  return btoa(JSON.stringify(payload));
};

// Simulate API delay
const simulateDelay = (ms: number = 500) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const dummyAuthService = {
  // Login endpoint
  login: async (credentials: LoginCredentials): Promise<any> => {
    await simulateDelay();

    const user = DUMMY_USERS.find(
      (u) =>
        u.email === credentials.email && u.password === credentials.password
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const token = generateDummyToken(user);
    const refreshToken = generateRefreshToken(user);
    const expiresAt = Date.now() + 24 * 60 * 60 * 1000; // 24 hours from now

    // Return data in the format expected by Redux
    return {
      data: {
        success: true,
        message: "Login successful",
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          phone: user.phone,
          isAdmin: user.isAdmin,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
        token,
        refreshToken,
        expiresIn: 24 * 60 * 60, // Keep this for compatibility
        expiresAt, // Add this for Redux
      },
      status: 200,
      statusText: "OK",
    };
  },

  // Register endpoint
  register: async (credentials: RegisterCredentials): Promise<any> => {
    await simulateDelay();

    // Check if user already exists
    const existingUser = DUMMY_USERS.find((u) => u.email === credentials.email);
    if (existingUser) {
      throw new Error("User already exists with this email");
    }

    // For demo purposes, create a new user and return login-like response
    const newUser = {
      id: DUMMY_USERS.length + 1,
      email: credentials.email,
      password: credentials.password,
      role: "customer",
      name: `${credentials.firstName} ${credentials.lastName}`,
      firstName: credentials.firstName,
      lastName: credentials.lastName,
      phone: credentials.phone || "",
      isAdmin: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Add to dummy users for future logins
    DUMMY_USERS.push(newUser);

    const token = generateDummyToken(newUser);
    const refreshToken = generateRefreshToken(newUser);
    const expiresAt = Date.now() + 24 * 60 * 60 * 1000;

    return {
      data: {
        success: true,
        message: "Registration successful",
        user: {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          role: newUser.role,
          phone: newUser.phone,
          isAdmin: newUser.isAdmin,
          createdAt: newUser.createdAt,
          updatedAt: newUser.updatedAt,
        },
        token,
        refreshToken,
        expiresIn: 24 * 60 * 60,
        expiresAt,
      },
      status: 201,
      statusText: "Created",
    };
  },

  // Logout
  logout: async (token: string | null): Promise<any> => {
    await simulateDelay(200);
    return {
      data: {
        success: true,
        message: "Logged out successfully",
      },
      status: 200,
      statusText: "OK",
    };
  },

  // Refresh token
  refreshToken: async (refreshToken: string | null): Promise<any> => {
    await simulateDelay();

    if (!refreshToken) {
      throw new Error("Refresh token is required");
    }

    try {
      const payload = JSON.parse(atob(refreshToken));

      if (payload.exp < Date.now()) {
        throw new Error("Refresh token expired");
      }

      const user = DUMMY_USERS.find((u) => u.id === payload.userId);
      if (!user) {
        throw new Error("User not found");
      }

      const newToken = generateDummyToken(user);
      const newRefreshToken = generateRefreshToken(user);
      const expiresAt = Date.now() + 24 * 60 * 60 * 1000;

      return {
        data: {
          success: true,
          token: newToken,
          refreshToken: newRefreshToken,
          expiresIn: 24 * 60 * 60,
          expiresAt,
        },
        status: 200,
        statusText: "OK",
      };
    } catch (error) {
      throw new Error("Invalid refresh token");
    }
  },

  // Get current user
  getCurrentUser: async (token: string | null): Promise<any> => {
    await simulateDelay();

    if (!token) {
      throw new Error("Token is required");
    }

    try {
      const payload = JSON.parse(atob(token));

      if (payload.exp < Date.now()) {
        throw new Error("Token expired");
      }

      const user = DUMMY_USERS.find((u) => u.id === payload.userId);
      if (!user) {
        throw new Error("User not found");
      }

      return {
        data: {
          success: true,
          user: {
            id: user.id,
            email: user.email,
            name: user.name,
            firstName: user.firstName,
            lastName: user.lastName,
            role: user.role,
            phone: user.phone,
            isAdmin: user.isAdmin,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
          },
        },
        status: 200,
        statusText: "OK",
      };
    } catch (error) {
      throw new Error("Invalid token");
    }
  },

  // Placeholder methods (will be implemented when API is ready)
  updateProfile: async (
    profileData: UpdateProfileData,
    token: string | null
  ): Promise<any> => {
    await simulateDelay();
    throw new Error("Profile update not implemented yet");
  },

  changePassword: async (
    passwordData: ChangePasswordData,
    token: string | null
  ): Promise<any> => {
    await simulateDelay();
    throw new Error("Change password not implemented yet");
  },

  forgotPassword: async (forgotData: ForgotPasswordData): Promise<any> => {
    await simulateDelay();
    throw new Error("Forgot password not implemented yet");
  },

  validateResetToken: async (token: string): Promise<any> => {
    await simulateDelay();
    throw new Error("Token validation not implemented yet");
  },

  resetPassword: async (resetData: ResetPasswordData): Promise<any> => {
    await simulateDelay();
    throw new Error("Reset password not implemented yet");
  },
};

export { dummyAuthService, DUMMY_USERS };
