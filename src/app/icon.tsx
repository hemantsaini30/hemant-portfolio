import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 96, height: 96 };
export const contentType = "image/png";

const logo = await readFile(join(process.cwd(), "public/images/logo.png"), "base64");

/** The browser tab icon: the logo on white, because its centre is transparent. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fff", borderRadius: 24 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn into a PNG, not sent to the page */}
        <img src={`data:image/png;base64,${logo}`} width={84} height={68} alt="" />
      </div>
    ),
    size,
  );
}
