import axios from "axios";
import { Market } from "../types/market";

const BASE_URL = "https://api.binance.com/api/v3";

export const fetchTopMarkets = async (): Promise<Market[]> => {
    const { data } = await axios.get(`${BASE_URL}/ticker/24hr`);

    return data
        .filter((item: any) => item.symbol.endsWith("USDT"))
        .sort((a: any, b: any) => Number(b.quoteVolume) - Number(a.quoteVolume))
        .slice(0, 50)
        .map((item: any) => ({
            symbol: item.symbol,
            baseAsset: item.symbol.replace("USDT", ""),
            quoteAsset: "USDT",
            lastPrice: Number(item.lastPrice),
            priceChangePercent: Number(item.priceChangePercent),
            volume: Number(item.quoteVolume),
        }));
};