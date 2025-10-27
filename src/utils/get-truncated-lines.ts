import type { Config } from "../components/read-more";
import { binarySearchMaxWidth } from "./binary-search-max-width";

interface ReturnType {
  lines: string[];
  isTruncated: boolean;
}

interface Props {
  text: string;
  maxWidth: number;
  maxLines: number;
  config: Config;
}

export const getTruncatedLines = ({
  text,
  maxWidth,
  maxLines,
  config,
}: Props): ReturnType => {
  const { firstLine, lastLine, fontOptions } = config;
  const firstLineOffset = firstLine.prefixWidth + firstLine.gap;
  const lastLineOffset =
    lastLine.buttonWidth + lastLine.gap * 2 + lastLine.ellipsisWidth;

  const lines: string[] = [];
  let lastChar = 0;

  for (let i = 0; i < maxLines; i++) {
    if (lastChar >= text.length) break;

    const isFirstLine = i === 0;
    const isLastLine = i === maxLines - 1;
    let effectiveWidth = maxWidth;

    if (isFirstLine) effectiveWidth -= firstLineOffset;
    if (isLastLine) effectiveWidth -= lastLineOffset;

    const end = binarySearchMaxWidth(
      text.slice(lastChar),
      effectiveWidth,
      fontOptions
    );
    lines.push(text.slice(lastChar, lastChar + end));
    lastChar = lastChar + end;
  }

  return { lines, isTruncated: lastChar < text.length };
};
