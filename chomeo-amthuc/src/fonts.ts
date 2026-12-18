import { continueRender, delayRender, staticFile } from "remotion";

// Font tieng Viet nhung san (khong can mang): DejaVu Sans
export const fontFamily = "DejaVuEmb";

if (typeof window !== "undefined" && typeof (window as unknown as { FontFace?: unknown }).FontFace !== "undefined") {
  const handle = delayRender("load-font");
  const reg = new FontFace(fontFamily, `url(${staticFile("fonts/DejaVuSans.ttf")})`, {
    weight: "400",
  });
  const bold = new FontFace(fontFamily, `url(${staticFile("fonts/DejaVuSans-Bold.ttf")})`, {
    weight: "700",
  });
  Promise.all([reg.load(), bold.load()])
    .then(([a, b]) => {
      document.fonts.add(a);
      document.fonts.add(b);
      continueRender(handle);
    })
    .catch(() => continueRender(handle));
}
