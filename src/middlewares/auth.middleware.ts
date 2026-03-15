// middlewares/auth.middleware.ts
import { ApiError } from "../errors/api.error";
import { Request, Response, NextFunction } from "express";
import { tokenRepository } from "../repositories/token.repositories";
import { tokenService } from "../services/token.service";
import { TokenTypeEnum } from "../enums/token-type.enum";

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const header = req.headers.authorization;
        if (!header) {
            throw new ApiError("Token is not provided", 401);
        }
        const accessToken = header.split("Bearer ")[1];
        const payload = tokenService.verifyToken(accessToken || "", TokenTypeEnum.ACCESS);

        const pair = await tokenRepository.findByParams({ accessToken } as any);
        if (!pair) throw new ApiError("Token is not valid", 401);

        res.locals.userId = payload.userId;
        res.locals.role = payload.role;
        res.locals.jwtPayload = payload;

        next();
    } catch (e) {
        next(e);
    }
};