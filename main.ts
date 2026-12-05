// make.fun entry: "ETH Tomorrow: Sharpest Price Call Wins $3".
// Writes one ETH forecast (1 to 600 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  'Call: ETH closes Dec 6 (UTC) at $1,360-$1,375, up ~3% from $1,322. Thesis: Dec 5 fell $1,546→$1,254 (-19%), and the 16:00 UTC candle wicked to $1,253.92 before price recovered to $1,322: forced longs were cleared in one cascade and bids absorbed it. With no fresh sellers, shorts opened near the lows must cover into thin Sunday books; the 38.2% retrace of the whole leg is $1,366. Invalidation: any hourly close below $1,254 means the wick failed.';

const length = [...LINE].length;
if (length < 1 || length > 600 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1 to 600 characters, got ${length}`);
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', LINE, 'utf8');
