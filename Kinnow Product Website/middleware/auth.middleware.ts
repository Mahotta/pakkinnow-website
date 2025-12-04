import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config/env';

export interface AuthRequest extends Request {
  userId?: string;
  userRole?: string;
  user?: any;
}

export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const token =
      req.headers.authorization?. split(' ')[1] ||
      req.cookies?. token;

    if (!token) {
      return res.status(401). json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, config.jwtSecret) as any;
    req.userId = decoded.userId;
    req.userRole = decoded.role;
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

export const adminMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (req. userRole !== 'admin') {
    return res.status(403). json({ message: 'Access denied.  Admin only.' });
  }
  next();
};

export const optionalAuth = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const token =
      req.headers.authorization?.split(' ')[1] ||
      req.cookies?.token;

    if (token) {
      const decoded = jwt.verify(token, config. jwtSecret) as any;
      req.userId = decoded.userId;
      req.userRole = decoded.role;
    }
  } catch (error) {
    // Token is optional, so we don't throw error
  }
  next();
};