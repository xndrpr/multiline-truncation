import type { FontOptions } from "../types/font-options";
import { checkIfTextFits } from "./text-measurement";

export const binarySearchMaxWidth = (
  text: string,
  maxWidth: number,
  fontOptions?: FontOptions
): number => {
  let low = 0;
  let high = maxWidth;

  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2);

    if (checkIfTextFits(text.slice(0, mid), maxWidth, fontOptions)) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }

  return low;
};
