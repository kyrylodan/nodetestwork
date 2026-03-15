import { model, Schema } from "mongoose";

const exchangeRateSchema = new Schema({
    usd: Number,
    eur: Number,
    uah: Number,
    updatedAt: { type: Date, default: Date.now }
});

export const ExchangeRate = model("ExchangeRate", exchangeRateSchema);