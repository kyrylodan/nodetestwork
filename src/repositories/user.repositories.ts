import { ApiError } from "../errors/api.error";
import {IUser} from "../interfaces/user.interface";
import {Car} from "../models/car.model";
import {User} from "../models/user.model";

class UserRepository {
    public async getById(userId: string): Promise<IUser | null> {
        return User.findById(userId);
    }

    public async getByEmail(email: string): Promise<IUser | null> {
        return User.findOne({email});
    }

    public async create(dto: Partial<IUser>): Promise<IUser> {
        return User.create(dto);
    }

    public async updateById(userId: string, dto: Partial<IUser>): Promise<IUser> {
        const user = await User.findByIdAndUpdate(userId, dto, {new: true});
        if (!user) {
            throw new ApiError('User not found', 404)
        }
        return user;

    }

    public async deleteById(userId: string): Promise<void> {
        await User.findByIdAndDelete(userId);
    }

}

export const userRepository = new UserRepository();