import bcrypt from "bcryptjs";
import { ROLE_OPTIONS } from "../constants/roles.js";
import { createUser, findUserByEmail } from "../repositories/userRepository.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { signToken } from "../utils/auth.js";

function toPublicUser(user) {
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

export const signup = asyncHandler(async (req, res) => {
  const { name, email, password, role, organization = "", phone = "", location } = req.body;

  if (!name || !email || !password || !role || !location?.label) {
    return res.status(400).json({ message: "Please complete all required fields." });
  }

  if (!ROLE_OPTIONS.includes(role)) {
    return res.status(400).json({ message: "Please choose a valid role." });
  }

  const existingUser = await findUserByEmail(email.toLowerCase());

  if (existingUser) {
    return res.status(409).json({ message: "An account already exists for this email." });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await createUser({
    name,
    email: email.toLowerCase(),
    passwordHash,
    role,
    organization,
    phone,
    location,
  });

  res.status(201).json({
    token: signToken(user),
    user: toPublicUser(user),
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const user = await findUserByEmail(email.toLowerCase());

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);

  if (!passwordMatches) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  res.json({
    token: signToken(user),
    user: toPublicUser(user),
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ user: toPublicUser(req.user) });
});
