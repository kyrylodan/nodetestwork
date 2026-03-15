import {OrderEnum} from "../enums/order.enum";
import {UserListOrderByEnum} from "../enums/user-list-order-by.enum";
import {UserRoleEnum} from "../enums/user-role.enum";


export interface IUser {
    name:string;
    _id:string;
    age:number;
    email:string;
    password:string;
    isVerified: boolean;
    isDeleted: boolean;
    accountType?: "basic" | "premium";
    role: UserRoleEnum;
    permissions: string[];

}
// export interface IUserListQuery {
//     limit?: number;
//     page?: number;
//     orderBy?: UserListOrderByEnum;
//     order?: OrderEnum;
//     search?: string;
// }
//
// export interface IUserResponse extends Pick<IUser,
//     |"_id"
//     | "name"
//     | "email"
//     | "role"
//     | "age"
//     | "isDeleted"
//     | "isVerified"
// >{}
// export interface IUserListResponse {
//     data: IUserResponse[];
//     total: number;
//
// }