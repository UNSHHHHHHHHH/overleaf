import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, IUser } from '../models/User';
import { createError } from '../middleware/errorHandler';

const SALT_ROUNDS = 12;

export const hashPassword = (password: string): Promise<string> =>
  bcrypt.hash(password, SALT_ROUNDS);

export const comparePassword = (password: string, hash: string): Promise<boolean> =>
  bcrypt.compare(password, hash);

export const generateToken = (userId: string): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET environment variable is required');
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign({ userId }, secret, { expiresIn } as jwt.SignOptions);
};

export const formatUser = (user: IUser) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  createdAt: user.createdAt.toISOString(),
});

export const registerUser = async (name: string, email: string, password: string) => {
  const exists = await User.findOne({ email });
  if (exists) throw createError('Email already registered', 409);

  const hashed = await hashPassword(password);
  const user = await User.create({ name, email, password: hashed });
  const token = generateToken(user._id.toString());
  return { user: formatUser(user), token };
};

export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne({ email });
  if (!user) throw createError('Invalid email or password', 401);

  const valid = await comparePassword(password, user.password);
  if (!valid) throw createError('Invalid email or password', 401);

  const token = generateToken(user._id.toString());
  return { user: formatUser(user), token };
};
