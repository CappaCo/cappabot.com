// Takes the home page screenshot used on the projects page, in the README, and
// as the Open Graph image. Run with `deno task screenshot`, which builds first.

// For the code that runs in the page
/// <reference lib="dom" />

import { chromium } from "playwright";
import sharp from "sharp";

const outputPath = "public/images/projects/cappabot.com";
const viewport = { width: 1920, height: 1080 };
const webpQuality = 75;

// The hero background is animated, so it's frozen at this time to get the same
// image every run. Change it to get a different background.
const backgroundTimeMs = 221 * 1_000;

const port = getFreePort();
const url = `http://localhost:${port}`;

const server = new Deno.Command(Deno.execPath(), {
    args: [
        "run",
        "-R",
        "-E",
        "-S",
        "-N=localhost,127.0.0.1",
        "--allow-ffi=node_modules",
        "npm:next",
        "start",
        "-H",
        "localhost",
        "-p",
        String(port),
    ],
    stdin: "null",
    stdout: "null",
}).spawn();

try {
    await waitForServer(server, url);

    const png = await takeScreenshot(url);
    const webp = await sharp(png).webp({ quality: webpQuality }).toBuffer();

    // Only written once both are ready, so a failure leaves the old images
    await Deno.writeFile(`${outputPath}.png`, png);
    await Deno.writeFile(`${outputPath}.webp`, webp);

    console.log(`Saved ${outputPath}.png and ${outputPath}.webp`);
} finally {
    try {
        server.kill();
    } catch {
        // Already stopped
    }
    await server.status;
}

async function takeScreenshot(url: string) {
    const browser = await chromium.launch({
        // Lets WebGL work without a GPU
        args: ["--enable-unsafe-swiftshader"],
    });

    try {
        const page = await browser.newPage({ viewport, colorScheme: "dark" });

        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));
        page.on("console", (message) => {
            if (message.type() === "error") errors.push(message.text());
        });

        await page.addInitScript((time) => {
            const original = globalThis.requestAnimationFrame;
            globalThis.requestAnimationFrame = (callback) =>
                original(() => callback(time));
        }, backgroundTimeMs);

        await page.goto(url, { waitUntil: "load" });

        // The canvas is 300px wide until HeroBackground sets it up
        await page.waitForFunction(
            (width) => document.querySelector("canvas")?.width === width,
            viewport.width,
        ).catch((error) => {
            throw new Error(
                ["Hero background didn't load", ...errors].join("\n"),
                {
                    cause: error,
                },
            );
        });

        await page.evaluate(async () => {
            await document.fonts.ready;

            // Wait for the background to be drawn
            for (let i = 0; i < 3; i++) {
                await new Promise((resolve) => requestAnimationFrame(resolve));
            }
        });

        const png = await page.screenshot();

        if (errors.length > 0) {
            throw new Error(["The page had errors", ...errors].join("\n"));
        }

        return png;
    } finally {
        await browser.close();
    }
}

async function waitForServer(server: Deno.ChildProcess, url: string) {
    let stopped = false;
    server.status.then(() => stopped = true);

    const deadline = Date.now() + 30_000;

    while (Date.now() < deadline) {
        if (stopped) {
            throw new Error("The server stopped before it was ready");
        }

        try {
            const response = await fetch(url, {
                signal: AbortSignal.timeout(5_000),
            });
            await response.body?.cancel();
            if (response.ok) return;
        } catch {
            // Not listening yet
        }

        await new Promise((resolve) => setTimeout(resolve, 200));
    }

    throw new Error("The server took too long to start");
}

function getFreePort() {
    using listener = Deno.listen({ hostname: "localhost", port: 0 });
    return listener.addr.port;
}
