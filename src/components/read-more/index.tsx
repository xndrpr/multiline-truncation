import React, { useMemo } from "react";
import { getTruncatedLines } from "../../utils/get-truncated-lines";
import styles from "./styles.module.css";
import type { FontOptions } from "../../types/font-options";

export interface Config {
  firstLine: {
    prefixWidth: number;
    gap: number;
  };
  lastLine: {
    buttonWidth: number;
    gap: number;
    ellipsisWidth: number;
  };
  fontOptions: FontOptions;
}

interface Props {
  config: Config;
  maxWidth: number;
  maxLines: number;
  lineHeight: number;
  children: React.ReactNode;
  ellipsis?: string;
  prefix?: React.ReactNode;
}

export const ReadMore: React.FC<Props> = ({
  maxWidth,
  maxLines,
  lineHeight,
  config,
  children,
  prefix,
  ellipsis = "...",
}) => {
  if (typeof children !== "string") {
    throw new Error("Children must be a string");
  }

  const lines = useMemo(
    () => getTruncatedLines({ text: children, maxWidth, maxLines, config }),
    [children, config, maxLines, maxWidth]
  );

  const readMoreButton = useMemo(() => {
    if (!lines.isTruncated) return null;

    return (
      <>
        <span
          className={styles.ellipsis}
          style={{ width: config.lastLine.ellipsisWidth }}
        >
          {ellipsis}
        </span>
        <a
          className={styles.readMoreButton}
          style={{ width: config.lastLine.buttonWidth }}
        >
          Read more
        </a>
      </>
    );
  }, [
    config.lastLine.buttonWidth,
    config.lastLine.ellipsisWidth,
    ellipsis,
    lines.isTruncated,
  ]);

  const renderLine = (line: string, index: number) => {
    const isFirstLine = index === 0;
    const isLastLine = index === lines.lines.length - 1;

    if (isLastLine) {
      return (
        <span
          key={line}
          className={styles.lastLine}
          style={{ gap: config.lastLine.gap }}
        >
          {isFirstLine && prefix}
          <span>{line}</span>
          {readMoreButton}
        </span>
      );
    }

    return (
      <span
        key={line}
        style={{ width: "var(--max-width)" }}
        className={styles.line}
      >
        {isFirstLine && prefix}
        {line}
      </span>
    );
  };

  const containerStyle = {
    "--max-width": `${maxWidth}px`,
    "--line-height": `${lineHeight}px`,
  } as React.CSSProperties;

  return (
    <p className={styles.text} style={containerStyle}>
      {lines.lines?.map(renderLine)}
    </p>
  );
};
