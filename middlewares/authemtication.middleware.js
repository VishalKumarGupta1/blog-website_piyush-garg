import { validateToken } from "../services/authentication.js";

export function checkForAuthenticationCookies(cookiesName) {
  return (req, res, next) => {
    const tokenCookiesvalue = req.cookies[cookiesName];
    if (!tokenCookiesvalue) {
      return next();
    }
    try {
      const userPayload = validateToken(tokenCookiesvalue);
      req.user = userPayload;
    } catch (error) {
      console.error("Invalid token:", error.message);
    }
    next();
  };
}

