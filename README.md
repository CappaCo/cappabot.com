<p align="center">
  <img src="public/images/projects/cappabot.com.webp"/>
  <img alt="Technologies" src="https://skillicons.dev/icons?i=next,react,tailwind,deno,ts,cloudflare" />
</p>

<h1 align="center"><a href="https://cappabot.com/">cappabot.com</a></h1>

This is my personal website! Mainly a place where I can show off projects and
where you can learn a bit about me\
I made it using [Next.js](https://nextjs.org/), [React](https://react.dev/), and
[Tailwind](https://tailwindcss.com/). I developed it on
[Linux Mint](https://www.linuxmint.com/) using
[VSCodium](https://vscodium.com/), and it's hosted with
[railway.com](https://railway.com), with [Deno](https://deno.com/) as the
server-side runtime.

## Usage

Make sure you have deno installed first, then install dependencies using:

```sh
deno install
```

After that, you can run the development environment with:

```sh
deno task dev
```

If you want to build and host my website (why would you want to do that?) then
set [`PUBLIC_HOSTNAME`](#environment-variables) and run:

```sh
deno task build && deno task start
```

### Home page screenshot

The home page screenshot (`public/images/projects/cappabot.com.png` and `.webp`)
is made by a script. Download its browser once:

```sh
deno run -A npm:playwright install --only-shell chromium
```

Then, after changing the home page, build the website and retake the screenshot
with:

```sh
deno task screenshot
```

### Environment variables

| Variable          | Required                   | Default                      |
| ----------------- | -------------------------- | ---------------------------- |
| `PUBLIC_HOSTNAME` | When building and starting | `localhost` (in development) |

`PUBLIC_HOSTNAME` is the hostname the website is served from. It's used to make
the absolute URLs in the page metadata, `robots.txt`, and `sitemap.xml`. Leave
out the protocol and any trailing slash, since `https://` is added automatically
in production (`http://` in development).

You can set it in your host's settings, or in a `.env.local` file:

```sh
PUBLIC_HOSTNAME=cappabot.com
```

If it isn't set in production, an error is thrown. Set it before building, as
the URLs are generated at build time.
