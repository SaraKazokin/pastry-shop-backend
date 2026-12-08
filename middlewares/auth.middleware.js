import jwt from 'jsonwebtoken';
import AppError from "../utils/AppError.js";
import { env } from '../config/env.js';

export const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new AppError('Access denied. No token provided.', 401);
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = jwt.verify(token, env.jwtSecret);
        req.user = decoded;
        next();
    } catch (error) {
        throw new AppError('Invalid or expired token.', 401);
    }
};

export const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            throw new AppError('Forbidden. You do not have permission to perform this action.', 403);
        }
        next();
    };
};