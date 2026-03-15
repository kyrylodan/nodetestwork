import {IModel} from "../interfaces/model.interface";
import {ModelModel} from "../models/models.model";

class ModelRepository {
    // приклад
    async getByNameAndBrand(name: string, brandId: string): Promise<IModel | null> {
        return ModelModel.findOne({ name, brandId });
    }
}

export const modelRepository = new ModelRepository();