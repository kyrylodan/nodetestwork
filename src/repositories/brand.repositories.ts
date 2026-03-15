import {IBrand} from "../interfaces/brand.interface";
import {Brand} from "../models/brand.model";

class BrandRepository {
    public async getByName(name:string):Promise<IBrand | null>{
        return Brand.findOne({name});
    }
}

export const brandRepository = new BrandRepository();