"use client";

import { cn, formatBps } from "@/lib/utils";

interface Props {
  yesProb: number;
  noProb: number;
  className?: string;
}

export function OddsBar({ yesProb, noProb, className }: Props) {
  const yesPct = yesProb / 100;
  const noPct = noProb / 100;

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex h-7 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          className="flex items-center justify-start bg-emerald-500 px-2 text-xs font-bold text-black transition-all duration-500"
          style={{ width: `${Math.max(yesPct, 2)}%` }}
        >
          {yesPct > 8 && `${yesPct.toFixed(1)}%`}
        </div>
        <div
          className="flex items-center justify-end bg-red-500 px-2 text-xs font-bold text-white transition-all duration-500"
          style={{ width: `${Math.max(noPct, 2)}%` }}
        >
          {noPct > 8 && `${noPct.toFixed(1)}%`}
        </div>
      </div>
      <div className="flex justify-between text-xs">
        <span className="font-medium text-emerald-400">
          YES {formatBps(yesProb)}
        </span>
        <span className="font-medium text-red-400">
          NO {formatBps(noProb)}
        </span>
      </div>
    </div>
  );
}
