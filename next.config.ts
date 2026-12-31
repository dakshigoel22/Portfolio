import type { NextConfig } from "next";

const config: NextConfig = {
  // The chat route reads the project files when it starts.
  outputFileTracingIncludes: { "/api/chat": ["./content/projects/**"] },
  async redirects() {
    return [
      { source: "/project", destination: "/work", permanent: true },
      { source: "/chat", destination: "/#ask", permanent: true },
    ];
  },
  // The previous site is a static single-page app: files are served first, other paths get its index.
  // The old site's resume PDF was removed; its links lead to the current resume.
  async redirects() {
    return ["/v1/Resume_DakshiGoel.pdf", "/v1/static/media/:file(Resume_DakshiGoel.*)"].map((source) => ({ source, destination: "/resume", permanent: false }));
  },
  async rewrites() {
    return [{ source: "/v1/:path*", destination: "/v1/index.html" }];
  },
};

export default config;
