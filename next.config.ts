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
  async rewrites() {
    return [{ source: "/v1/:path*", destination: "/v1/index.html" }];
  },
};

export default config;
