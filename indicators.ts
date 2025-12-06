//@params{period}- The period for which ema is beign calculated

import type { Candlestick } from "./lighter-sdk-ts/generated";

//First calculate SMA for first 'period' values
//After that use the sma as first EMA value ans continue calculating EMA for rest of the values

//Then for next value use the formula
//EMA = (Price - Previous EMA) * Multiplier + Previous EMA
//Where Multiplier = 2 / (period + 1)
//[1,2,3,4,5], 3 => [1,1.5,2.25,3.125,4.0625] ema 3 period
export function getEma(prices: number[], period: number): number[] {
    const multiplier = 2 / (period + 1);
    
    if (prices.length < period) {
        throw new Error("Not enough prices provided");
    }

    // Calculate initial SMA
    let sma = 0;
    for (let i = 0; i < period; i++) {
        sma += (prices[i] ?? 0);
    }
    sma /= period;

    const emas = [sma];
    
    // Calculate EMA for remaining prices
    for (let i = period; i < prices.length; i++) {
        const ema = (emas[emas.length - 1] ?? 0) * (1 - multiplier) + (prices[i] ?? 0) * multiplier;
        emas.push(ema);
    }
    
    return emas;
}

export function getMidPrices(candlesticks:Candlestick[]){
return candlesticks.map(candle => ((candle.high + candle.low) / 2).toFixed(2)).map(Number);
}


//macd => ema26-ema12

//signal line => 9 period ema of macd


export function getMacd(prices: number[]) {

    const ema26 = getEma(prices, 26); // [].length = 24
    let ema12 = getEma(prices, 12); // [].length = 38

    ema12 = ema12.slice(-ema26.length);

    console.log(ema12.length, ema26.length);
    const macd = ema12.map((_, index) => (ema12[index] ?? 0) - (ema26[index] ?? 0));
    return macd
};
