import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getOrderById, deleteOrder } from '../../controllers/order.controller.js';
import Order from '../../models/order.model.js';

vi.mock('../../models/order.model.js', () => ({
    default: {
        findById: vi.fn(),
        findByIdAndDelete: vi.fn()
    }
}));

describe('order.controller (with DB Mock)', () => {
    let req, res;

    beforeEach(() => {
        vi.clearAllMocks();
        req = { params: { id: '507f1f77bcf86cd799439011' }, user: { id: 'user123', role: 'customer' } };
        res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn(),
            send: vi.fn()
        };
    });

    it('getOrderById: should throw 404 error if order not found', async () => {
        Order.findById.mockReturnValue({
            populate: vi.fn().mockReturnValue({
                populate: vi.fn().mockResolvedValue(null)
            })
        });

        await expect(getOrderById(req, res)).rejects.toThrow('Order not found');
    });

    it('getOrderById: should throw 403 if customer tries to view another user order', async () => {
        const fakeOrder = {
            _id: '507f1f77bcf86cd799439011',
            userId: { _id: 'otherUser999' }
        };

        Order.findById.mockReturnValue({
            populate: vi.fn().mockReturnValue({
                populate: vi.fn().mockResolvedValue(fakeOrder)
            })
        });

        await expect(getOrderById(req, res)).rejects.toThrow('Forbidden');
    });

    it('deleteOrder: should return 204 when order is deleted', async () => {
        Order.findByIdAndDelete.mockReturnValue({
            _id: req.params.id
        });

        await deleteOrder(req, res);

        expect(Order.findByIdAndDelete).toHaveBeenCalledWith(req.params.id);
        expect(res.status).toHaveBeenCalledWith(204);
        expect(res.send).toHaveBeenCalled();
    });
});