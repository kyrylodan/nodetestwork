import { ICar } from "../interfaces/car.interface";
import { userRepository } from "../repositories/user.repositories";
import { carRepository } from "../repositories/car.repositories";
import { brandRepository } from "../repositories/brand.repositories";
import { ApiError } from "../errors/api.error";
import { BANNED_WORDS } from "../constants/banned-words.constants";
import { s3Service } from "./s3.service";
import { UploadedFile } from "express-fileupload";
import { Car } from "../models/car.model";
import {exchangeService} from "./exhange.service";
import {FileItemTypeEnum} from "../enums/file-item-type.enum";

import {modelRepository} from "../repositories/model.repositories";
import {IBrand} from "../interfaces/brand.interface";
import {IModel} from "../interfaces/model.interface";
import {CarStatusEnum} from "../enums/car-status.enum";
import {UserMinInterface} from "../interfaces/user-min.interface";


class CarService {
   public async checkBrandAndModel(brandName: string, modelName: string, user: UserMinInterface): Promise<{ brand: IBrand, model: IModel }> {
        const brand = await brandRepository.getByName(brandName);

        if (!brand) {
            throw new ApiError("Brand not found", 404);
        }

        // Тут знаходиш модель з масиву brand.models
        const model = await modelRepository.getByNameAndBrand(modelName, brand._id);
        if (!model) throw new ApiError("Model not found", 404);

        return { brand, model };
    }
    public async create(dto: ICar, userId: string) {
        const user = await userRepository.getById(userId);
        if (!user) throw new ApiError("User not found", 404);
        const userCarsCount = await carRepository.countByUserId(userId);

        if (user.accountType === "basic" && userCarsCount >= 1) {
            throw new ApiError("Basic account can create only 1 car", 400);
        }

        const { brand, model } = await this.checkBrandAndModel(dto.brandId, dto.modelId, user);

        const rates = await exchangeService.getRates();
        const { originalPrice, originalCurrency } = dto;

        let convertedPrices = { usd: 0, eur: 0, uah: 0 };
        if (originalCurrency === "USD") {
            convertedPrices.usd = originalPrice;
            convertedPrices.uah = originalPrice * rates.usd;
            convertedPrices.eur = convertedPrices.uah / rates.eur;
        }
        if (originalCurrency === "UAH") {
            convertedPrices.uah = originalPrice;
            convertedPrices.usd = originalPrice / rates.usd;
            convertedPrices.eur = originalPrice / rates.eur;
        }
        if (originalCurrency === "EUR") {
            convertedPrices.eur = originalPrice;
            convertedPrices.uah = originalPrice * rates.eur;
            convertedPrices.usd = convertedPrices.uah / rates.usd;
        }

        const containsBanned = BANNED_WORDS.some(r => r.test(dto.description));
        let status: CarStatusEnum = containsBanned ? CarStatusEnum.PENDING : CarStatusEnum.ACTIVE;


        return carRepository.create({
            ...dto,
            brandId: brand._id,
            modelId: model._id,
            originalPrice,
            originalCurrency,
            convertedPrices,
            exchangeRateUsed: rates,
            status,
            _userId: userId
        });
    }

    // Редагування авто (макс 3 рази)
    public async updateCar(carId: string, dto: Partial<ICar>, userId: string) {
        const car = await carRepository.getById(carId);
        if (!car) throw new ApiError("Car not found", 404);

        if (car.editCount >= 3) throw new ApiError("Max 3 edits reached", 400);

        if (dto.description) {
            const containsBanned = BANNED_WORDS.some(regex => regex.test(dto.description));
            if (containsBanned) throw new ApiError("Description contains inappropriate language", 400);
        }

        const updatedCar = await carRepository.updateById(carId, {
            ...dto,
            editCount: (car.editCount || 0) + 1
        });

        return updatedCar;
    }

    // Завантаження фото
    public async uploadPhotos(carId: string, files: UploadedFile[], userId: string) {
        const car = await carRepository.getById(carId);
        if (!car) throw new ApiError("Car not found", 404);

        if (car._userId.toString() !== userId) throw new ApiError("Forbidden", 403);

        if (files.length + car.photos.length > 5)
            throw new ApiError("Max 5 photos allowed", 400);

        const uploadedPhotos = await Promise.all(
            files.map(file => s3Service.uploadFile(file, FileItemTypeEnum.CAR, car.id))
        );

        return carRepository.updateById(car.id, {
            photos: [...car.photos, ...uploadedPhotos]
        });
    }

    // Видалення фото
    public async deletePhoto(carId: string, photoUrl: string, userId: string) {
        const car = await carRepository.getById(carId);
        if (!car) throw new ApiError("Car not found", 404);

        if (car._userId.toString() !== userId) throw new ApiError("Forbidden", 403);

        await s3Service.deleteFile(photoUrl);

        const updatedPhotos = car.photos.filter(photo => photo !== photoUrl);
        return carRepository.updateById(car.id, { photos: updatedPhotos });
    }




    public async getStatistics(carId: string, userId: string) {
        const user = await userRepository.getById(userId);
        if (!user) throw new ApiError("User not found", 404);

        if (user.accountType === "basic") throw new ApiError("Premium only", 403);

        const car = await carRepository.getById(carId);
        if (!car) throw new ApiError("Car not found", 404);

        const avgCountry = await carRepository.getAveragePrice(car.brandId, car.modelId);

        const avgRegional = await Car.aggregate([
            { $match: { brand: car.brandId, model: car.modelId, region: car.region } },
            { $group: { _id: "$region", avgPrice: { $avg: "$price" } } }
        ]);

        return {
            views: car.views,
            averagePriceCountry: avgCountry,
            averagePriceRegion: avgRegional[0]?.avgPrice || 0,
        };
    }
}

export const carService = new CarService();