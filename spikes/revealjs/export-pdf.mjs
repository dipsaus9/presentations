// Starts vite, prints the deck with reveal.js print-pdf mode through Chromium.
import { createServer } from "vite";
import { chromium } from "playwright-chromium";
import { mkdirSync } from "node:fs";

mkdirSync("dist", { recursive: true });
const server = await createServer({
  server: { port: 5199, host: "127.0.0.1" },
});
await server.listen();
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto("http://127.0.0.1:5199/?print-pdf", {
  waitUntil: "networkidle",
});
await page.waitForSelector(".pdf-page");
await page.pdf({
  path: "dist/revealjs-demo.pdf",
  preferCSSPageSize: true,
  printBackground: true,
});
await browser.close();
await server.close();
