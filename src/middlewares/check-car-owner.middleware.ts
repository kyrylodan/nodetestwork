import {carRepository} from "../repositories/car.repositories";
import {ApiError} from "../errors/api.error";
import {NextFunction, Request, Response} from "express";

export const checkCarOwnerMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const carId = req.params.carId;
        const userId = res.locals.userId; // userId отриманий з authMiddleware

        const car = await carRepository.getById(carId);
        if (!car) throw new ApiError("Car not found", 404);

        if (car._userId.toString() !== userId) throw new ApiError("Forbidden", 403);

        // Зберігаємо авто у res.locals, щоб контролер міг його використати
        res.locals.car = car;

        next();
    } catch (e) {
        next(e);
    }
};
