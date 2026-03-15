import { Router, Request, Response } from "express";
import {carModerationService} from "../services/car-moderation.service";


const router = Router();

// POST /cars/:id/fail
router.post("/:id/fail", async (req: Request, res: Response) => {
    try {
        await carModerationService.markAsFailed(req.params.id);

        res.json({ message: "Fail added" });
    } catch (e: any) {
        res.status(400).json({ message: e.message });
    }
});

export const carModerationRouter = router;