// next.config.js
//
// Next.js configuration file.
//
// WHAT THIS DOES:
//   By default, Next.js <Image> only allows images from certain domains.
//   The `dangerouslyAllowSVG` option allows SVG files to be served through
//   the Next.js image optimisation pipeline (needed for the logo and icons).
//
//   If you add external image sources later (e.g. a CDN or CMS), add their
//   hostnames to the `remotePatterns` array.

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow SVG files to pass through the image optimiser.
    // "dangerous" refers to the fact that SVGs can contain scripts —
    // since all our SVGs are local and trusted, this is safe here.
    dangerouslyAllowSVG: true,

    // Recommended security header when serving SVGs
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",

    // Add remote hostnames here if you ever load images from an external URL:
    // remotePatterns: [
    //   { protocol: 'https', hostname: 'your-cdn.com' },
    // ],
  },
};

module.exports = nextConfig;
