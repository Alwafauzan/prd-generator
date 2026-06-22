/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Allow importing the plain-ESM parser in lib/*.mjs from server code.
    esmExternals: true,
    // Do NOT webpack-bundle these — pdfjs-dist (used by pdf-parse) breaks when
    // bundled ("Object.defineProperty called on non-object"). mammoth/xlsx too.
    // Kept external so route handlers require() them natively at runtime.
    serverComponentsExternalPackages: ["pdf-parse", "pdfjs-dist", "mammoth", "xlsx"],
  },
};
export default nextConfig;
