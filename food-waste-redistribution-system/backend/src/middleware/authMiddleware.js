import { verifyToken } from "../utils/auth.js";
import { findUserById } from "../repositories/userRepository.js";

function getTokenFromHeader(header) {
  if (!header?.startsWith("Bearer ")) {
    return null;
  }

  return header.replace("Bearer ", "").trim();
}

export async function protect(req, res, next) {
  try {
    const token = getTokenFromHeader(req.headers.authorization);

    if (!token) {
      return res.status(401).json({ message: "Authentication required." });
    }

    const decodedToken = verifyToken(token);
    const user = await findUserById(decodedToken.id);

    if (!user) {
      return res.status(401).json({ message: "User session is no longer valid." });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}

export function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "You do not have access to this action." });
    }

    next();
  };
}
