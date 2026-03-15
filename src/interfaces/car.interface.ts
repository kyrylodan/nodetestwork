import {CarStatusEnum} from "../enums/car-status.enum";

export interface ICar {
    id: string;
    _userId: string;
    brandId:string;
    modelId:string;

    convertedPrices: {
        usd: number;
         eur: number;
         uah: number;
    }
    exchangeRateUsed: {
        usd?: number;
        eur?: number;
        uah?: number;

    }
    price:number;
    region:string;
    views: number;
    createAt?: Date;
    description?: string;
    photos: string[];
    editCount?: number;
    title: string;
    status: CarStatusEnum;
    failCount: number;
    originalPrice: number;
    originalCurrency: string;

}