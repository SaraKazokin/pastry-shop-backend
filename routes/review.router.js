import express from "express";
import {
    getReviews,
    getReviewById,
    createReview,
    updateReview,
    deleteReview
} from "../controllers/review.controller.js";

import { authenticate, authorize } from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validation.middleware.js';
import { createReviewSchema, updateReviewSchema } from '../schemas/review.schema.js';

const router = express.Router();

router.route('/')
    .get(getReviews)
    .post(authenticate, validate(createReviewSchema), createReview);

router.route('/:id')
    .get(getReviewById)
    .put(authenticate, validate(updateReviewSchema), updateReview)
    .delete(authenticate, deleteReview);

export default router;