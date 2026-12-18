import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const asset = (ext) =>
  readFileSync(
    "dist/assets/" +
      readdirSync("dist/assets").find((name) => name.endsWith(ext)),
    "utf8",
  );
const html = readFileSync("dist/index.html", "utf8")
  .replace(/<script[^>]*><\/script>/, "")
  .replace(
    /<link rel="stylesheet"[^>]*>/,
    () =>
      "<style>" +
      asset(".css").replaceAll("../assets/", "assets/") +
      "</style>",
  )
  .replace(
    "</body>",
    () =>
      "<script>" +
      asset(".js").replaceAll("</script", "<\\/script") +
      "</script></body>",
  );
writeFileSync("dist/Open-Oasis.html", html);
