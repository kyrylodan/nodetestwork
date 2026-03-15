import {Car} from "../models/car.model";


class CarViewsService {

    public async addView(carId: string) {
        await Car.findByIdAndUpdate(carId, {
            $inc: {
                "views.day": 1,
                "views.week": 1,
                "views.month": 1
            }
        });
    }
}

export const carViewsService = new CarViewsService();