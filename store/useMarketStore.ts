import { create } from "zustand";
import { Market } from "../types/market";

interface MarketState {
    markets: Market[];
    setMarkets: (markets: Market[]) => void;
    updateMarket: (symbol: string, data: Partial<Market>) => void;
}

export const useMarketStore = create<MarketState>((set) => ({
    markets: [],
    setMarkets: (markets) => set({ markets }),

    updateMarket: (symbol, data) =>
        set((state) => ({
            markets: state.markets.map((m) =>
                m.symbol === symbol ? { ...m, ...data } : m
            ),
        })),
}));