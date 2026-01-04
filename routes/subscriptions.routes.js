import { Router } from "express";
import authorize from "../middlewares/auth.middleware.js";
import { createSubsription, getUserSubscriptions } from "../controllers/subscriptions.controller.js";

const subscriptionsRouter = Router();

subscriptionsRouter.use('/', authorize, createSubsription)
subscriptionsRouter.use('/user/:id', authorize, getUserSubscriptions)

export default subscriptionsRouter;