import {Request, Response, Router} from "express";
import { carController } from "../controllers/car.controller";
import fileUpload from "express-fileupload";
import {carViewsService} from "../services/car-views.service";
import {authMiddleware} from "../middlewares/auth.middleware";
import {checkCarOwnerMiddleware} from "../middlewares/check-car-owner.middleware";

const router = Router();



// Створити авто
router.post("/", carController.create);

// Статистика авто
router.get("/:carId/statistics", carController.getStatistics);

// Перевірка бренду + моделі
router.post("/check-brand-model", carController.checkBrandModel);

// Оновити авто
router.patch("/:carId", authMiddleware, checkCarOwnerMiddleware, carController.updateCar);


// Завантаження фото (макс 5)
router.post(
    "/:carId/photos",
    fileUpload({ createParentPath: true }),
    carController.uploadPhotos
);
router.post("/:id/view", async (req: Request, res: Response) => {
    try {
        await carViewsService.addView(req.params.id);

        res.json({ message: "View added" });
    } catch (e: any) {
        res.status(400).json({ message: e.message });
    }
});
// Видалення фото
router.delete("/:carId/photos", carController.deletePhoto);

export default router;