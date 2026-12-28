import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { portfolio } from "@/data/portfolio";

const { name, title, logo, memoji } = portfolio.profile;

export const alt = `${name} — ${title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const read = async (path: string) =>
  `data:image/png;base64,${await readFile(join(process.cwd(), "public", path), "base64")}`;
const [logoData, memojiData] = await Promise.all([read(logo), read(memoji)]);

/** The preview shown when the site's link is shared. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 80, background: "#fff", color: "#09090b" }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn into a PNG, not sent to the page */}
        <img src={memojiData} width={373} height={440} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- drawn into a PNG, not sent to the page */}
          <img src={logoData} width={96} height={78} alt="" />
          <div style={{ display: "flex", marginTop: 32, fontSize: 44 }}>{`Hey, I'm ${name}`}</div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 88 }}>{title}</div>
        </div>
      </div>
    ),
    size,
  );
}
