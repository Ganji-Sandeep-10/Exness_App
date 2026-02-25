export interface Market {
    symbol: string;
    baseAsset: string;
    quoteAsset: string;
    lastPrice: number;
    priceChangePercent: number;
    volume: number;
}