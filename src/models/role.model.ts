import { model, Schema } from "mongoose";
import { IRole } from "../interfaces/role.interface";

const roleSchema = new Schema<IRole>({
    name: { type: String, required: true, unique: true },
    permissions: { type: [String], required: true },
}, { timestamps: true });

export const Role = model<IRole>("Role", roleSchema);