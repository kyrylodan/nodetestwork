import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { permissionMiddleware } from "../middlewares/permission.middleware";
import { commonMiddleware } from "../middlewares/common.middleware";
import { UserValidator } from "../validator/user.validator";
import {userController} from "../controllers/user.controller";
import {PermissionEnum} from "../enums/permission.enum";
import {accountController} from "../controllers/account.controller";

const router = Router();




// Отримати свій профіль
router.get(
    "/me",
    authMiddleware,
    permissionMiddleware(PermissionEnum.VIEW_STATISTICS), // можна змінити на VIEW_PROFILE якщо додати
    userController.getMe
);

// Оновити свій профіль
router.patch(
    "/me",
    authMiddleware,
    commonMiddleware.isBodyValid(UserValidator.update),
    userController.updateMe
);

// Видалити свій акаунт
router.delete(
    "/me",
    authMiddleware,
    userController.deleteMe
);
router.post("/upgrade", authMiddleware, accountController.upgradeToPremium);



export const userRouter = router;