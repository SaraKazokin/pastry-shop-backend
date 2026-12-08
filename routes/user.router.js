import express from 'express';
import {
    getUsers,
    getUserById,
    createUser,
    login,
    updateUser,
    deleteUser
} from '../controllers/user.controller.js';

import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validation.middleware.js';
import { createUserSchema, loginSchema, updateUserSchema } from '../schemas/user.schema.js';

const router = express.Router();

router.route('/')
    .get(authenticate, authorize('admin'), getUsers)
    .post(validate(createUserSchema), createUser);

router.route('/login')
    .post(validate(loginSchema), login);

router.route('/:id')
    .get(authenticate, getUserById)
    .put(authenticate, validate(updateUserSchema), updateUser)
    .delete(authenticate, authorize('admin'), deleteUser);

export default router;