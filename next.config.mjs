const enPages = process.env.PAGES === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: enPages ? "/ciclo-revision-normativa" : "",
  assetPrefix: enPages ? "/ciclo-revision-normativa/" : undefined,
};

export default nextConfig;
