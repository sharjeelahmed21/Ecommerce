import express from 'express';
import { addOrderItems, getOrders, updateOrderToDelivered, getOrderAnalytics, updateOrderToPaid } from '../controllers/orderController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, addOrderItems).get(protect, admin, getOrders);
router.route('/analytics').get(protect, admin, getOrderAnalytics);
router.route('/:id/deliver').put(protect, admin, updateOrderToDelivered);
router.route('/:id/pay').put(protect, admin, updateOrderToPaid);
export default router;
