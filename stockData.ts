import { getEma, getMacd, getMidPrices } from "./indicators";
import { CandlestickApi, IsomorphicFetchHttpLibrary, ServerConfiguration } from "./lighter-sdk-ts/generated";
const BASE_URL = "https://mainnet.zklighter.elliot.ai"
const SOL_MARKET_ID = 0

const klinesAi = new CandlestickApi({
	baseServer: new ServerConfiguration<{  }>(BASE_URL, {  }),
	httpApi: new IsomorphicFetchHttpLibrary(),
	middleware: [],
	authMethods: {}
});

export async function getIndicators(duration: "5m" | "4h" , marketId: number): Promise<{
	midPrices: number[],
	ema20s: number[],
	macd: number[]
}> {

    const klines = await klinesAi.candlesticks(SOL_MARKET_ID, duration, Date.now() - 1000 * 60 * 60 *(duration === "5m" ? 2:96 ), Date.now(), 50, false);

	// mid prices of last 10 candlesticks 
	const midPrices = getMidPrices(klines.candlesticks);
	
      const ema20s = getEma(midPrices, 20);
	  
	  

	  
	  const macd = getMacd(midPrices).slice(-10);
	
	  return{
		midPrices: midPrices.slice(-10),
		ema20s: ema20s.slice(-10),
		macd: macd.slice(-10)
	  }
}


  