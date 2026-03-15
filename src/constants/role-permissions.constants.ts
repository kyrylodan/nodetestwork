import {PermissionEnum} from "../enums/permission.enum";


export const rolePermissions = {
    buyer: [], // покупець нічого не редагує
    seller: [PermissionEnum.CREATE_CAR, PermissionEnum.EDIT_CAR],
    manager: [PermissionEnum.BAN_USER, PermissionEnum.EDIT_CAR],
    admin: Object.values(PermissionEnum), // адмін може все
};