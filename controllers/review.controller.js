import Review from "../models/review.model.js";
import AppError from "../utils/AppError.js";

export const getReviews = async (req, res) => {
        const reviews = await Review.find()
            .populate('userId', 'fullName')
            .populate('productId', 'name');
        res.status(200).json(reviews);
};

export const getReviewById = async (req, res) => {
        const review = await Review.findById(req.params.id)
            .populate('userId', 'fullName')
            .populate('productId', 'name imageUrl');

        if (!review) {
throw new AppError('Review not found', 404);        }
        res.status(200).json(review);
};

export const createReview = async (req, res) => {
        const review = new Review({
                ...req.body,
                userId: req.user.id
        });
        await review.save();
        res.status(201).json(review);
};

export const updateReview = async (req, res) => {
        const review = await Review.findById(req.params.id);
        if (!review) {
                throw new AppError('Review not found', 404);
        }

        if (review.userId.toString() !== req.user.id && req.user.role !== 'admin') {
                throw new AppError('Forbidden. You do not have permission to update this review.', 403);
        }

        Object.assign(review, req.body);
        await review.save();
        await review
                .populate('userId', 'fullName')
                .populate('productId', 'name');

        res.status(200).json(review);
};

export const deleteReview = async (req, res) => {
        const review = await Review.findById(req.params.id);
        if (!review) {
                throw new AppError('Review not found', 404);
        }

        if (review.userId.toString() !== req.user.id && req.user.role !== 'admin') {
                throw new AppError('Forbidden. You do not have permission to delete this review.', 403);
        }

        await review.deleteOne();
        res.status(204).send();
};
