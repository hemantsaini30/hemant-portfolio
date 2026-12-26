type WatermarkProps = {
  text: string;
};

const VIEW_WIDTH = 1000;
const AVERAGE_GLYPH_WIDTH = 0.62; // em, for a bold system font
const CAP_HEIGHT = 0.7; // em

export function Watermark({ text }: WatermarkProps) {
  const fontSize = VIEW_WIDTH / (text.length * AVERAGE_GLYPH_WIDTH);
  const capHeight = fontSize * CAP_HEIGHT;

  return (
    // The top of the svg is the top of the capital letters; the page crops the rest.
    <svg
      aria-hidden
      viewBox={`0 0 ${VIEW_WIDTH} ${fontSize}`}
      className="pointer-events-none absolute top-[calc(100%-min(156px,12vw))] left-1/2 z-0 w-[min(1190px,92vw)] -translate-x-1/2 select-none"
    >
      <defs>
        <linearGradient id="watermark-fade" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={capHeight}>
          <stop offset="0" stopColor="#737373" stopOpacity="0.075" />
          <stop offset="1" stopColor="#737373" stopOpacity="0" />
        </linearGradient>
      </defs>
      <text
        x="0"
        y={capHeight}
        fontSize={fontSize}
        fontWeight="700"
        textLength={VIEW_WIDTH}
        lengthAdjust="spacingAndGlyphs"
        fill="url(#watermark-fade)"
      >
        {text}
      </text>
    </svg>
  );
}
