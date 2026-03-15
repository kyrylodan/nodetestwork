import {userRepository} from "../repositories/user.repositories";
import {ApiError} from "../errors/api.error";


class AccountService {
    public async upgradeToPremium(userId: string) {
        const user = await userRepository.getById(userId);
        if (!user) throw new ApiError("User not found", 404);

        if (user.accountType === "premium") throw new ApiError("Already premium", 400);

        return userRepository.updateById(userId, { accountType: "premium" });
    }
}

export const accountService = new AccountService();