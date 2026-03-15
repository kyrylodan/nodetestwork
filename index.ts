import express from "express";
import fileUpload from "express-fileupload";
import dotenv from "dotenv";
import mongoose from "mongoose";

import { userRouter } from "./src/routes/user.router";
import carRouter from "./src/routes/car.router";
import { accountRouter } from "./src/routes/account.router";
import authRouter from "./src/routes/auth.router";

import { carModerationRouter } from "./src/routes/car-moderation.router";
import {brandRequestRouter} from "./src/routes/brand-request.router";
import { configs } from "./src/config/config";


dotenv.config();

const app = express();

app.use(express.json());
app.use(fileUpload({ createParentPath: true }));

// Роутери
app.use("/api/users", userRouter);
app.use("/api/cars", carRouter);
app.use("/api/auth", authRouter);
app.use("/api/account", accountRouter);

app.use("/cars", carModerationRouter);
app.use("brand-request", brandRequestRouter);

// Глобальний error handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error(err);
    const status = err.status || 500;
    const message = err.message || "Internal server error";
    res.status(status).json({ message });
});

// Підключення до MongoDB
if (!configs.MONGO_URI) {
    throw new Error("MONGO_URI is not defined in .env");
}

mongoose.connect(configs.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected");
        app.listen(configs.APP_PORT, () => {
            console.log(`Server running at http://${configs.APP_HOST}:${configs.APP_PORT}`);
        });
    })
    .catch(err => {
        console.error("MongoDB connection error:", err);
    });