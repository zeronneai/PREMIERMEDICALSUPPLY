import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// Old home-care URLs → their closest page on the surgical site.
const moved: [string, string][] = [
  ["/products", "/specialties"],
  ["/products/:slug", "/specialties"],
  ["/insurance", "/faq"],
  ["/guides", "/about"],
  ["/guides/:slug", "/about"],
  ["/referrals", "/surgeons-practices"],
  ["/request", "/contact"],
  ["/service-areas", "/contact"],
  ["/service-areas/:slug", "/contact"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return moved.flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      { source: `/es${from}`, destination: `/es${to}`, permanent: true },
    ]);
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The staff portal must never be indexed or cached by shared caches.
      {
        source: "/portal/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
    ];
  },
};

export default nextConfig;
