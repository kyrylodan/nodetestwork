import { Request, Response, NextFunction } from "express";
import {accountService} from "../services/account.service";

class AccountController {
    public async upgradeToPremium(req: Request, res: Response, next: NextFunction) {
        try {
            const userId = res.locals.userId;
            const updatedUser = await accountService.upgradeToPremium(userId);
            res.status(200).json(updatedUser);
        } catch (e) {
            next(e);
        }
    }
}

export const accountController = new AccountController();