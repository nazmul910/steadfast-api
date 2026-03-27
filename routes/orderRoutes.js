import { Router } from "express";
import { createOrder, getOrderStatus, getOrderStatus1 } from "../controllers/orderController.js";

const router = Router();

router.post("/order", createOrder);
router.get("/order1", getOrderStatus1);
router.get("/order/status/:invoice", getOrderStatus);

export default router;