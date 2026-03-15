import { Router } from "express";
import { accountController } from "../controllers/account.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();


router.post("/upgrade", authMiddleware, accountController.upgradeToPremium);

export const accountRouter = router;