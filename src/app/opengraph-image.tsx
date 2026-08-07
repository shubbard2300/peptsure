import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site-config";

// NOTE: There is no designed brand image in public/ to use as a real
// og:image (only the default create-next-app SVG assets). This route
// generates a minimal text-based placeholder image from the site name
// rather than fabricating a fake product screenshot. Replace with a
// real designed image once brand assets exist.
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          color: "#ededed",
          fontSize: 96,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        {SITE_NAME}
      </div>
    ),
    {
      ...size,
    }
  );
}
