// authConfig.ts

import { authService } from "../services/auth/authService";
import { dummyAuthService } from "../services/auth/dummyAuthService";

// Configuration flag - set this to true to use dummy data, false for real API
const USE_DUMMY_AUTH = true;

// Export the appropriate auth service based on configuration
export const currentAuthService = USE_DUMMY_AUTH
  ? dummyAuthService
  : authService;

// You can also create environment-based switching
// const USE_DUMMY_AUTH = process.env.NODE_ENV === 'development' || process.env.REACT_APP_USE_DUMMY_AUTH === 'true';

export { USE_DUMMY_AUTH };
