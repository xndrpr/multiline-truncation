import { type FontOptions } from "../types/font-options";

interface Props {
  (text: string, maxWidth: number, options?: FontOptions): boolean;
  _canvas?: HTMLCanvasElement;
}

export const checkIfTextFits: Props = function (
  text: string,
  maxWidth: number,
  {
    fontSize = 12,
    fontWeight = 400,
    fontFamily = "Arial",
    fontStyle = "normal",
  } = {}
): boolean {
  const canvas =
    checkIfTextFits._canvas ||
    (checkIfTextFits._canvas = document.createElement("canvas"));

  const ctx = canvas.getContext("2d");

  if (!ctx) return false;

  ctx.font = `${fontStyle} ${fontWeight} ${fontSize}px ${fontFamily}`;
  const width = ctx.measureText(text).width;

  return width <= maxWidth;
};
