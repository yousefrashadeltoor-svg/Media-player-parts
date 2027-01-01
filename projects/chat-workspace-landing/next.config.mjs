const isGalleryStatic = process.env.GALLERY_STATIC_EXPORT === "1";
const galleryBasePath = process.env.GALLERY_BASE_PATH || "";
const nextConfig = {
  ...(isGalleryStatic ? {
    output: "export",
    basePath: galleryBasePath,
    env: { NEXT_PUBLIC_GALLERY_BASE_PATH: galleryBasePath }
  } : {}),
  typescript: { ignoreBuildErrors: true },
  images: { unoptimized: true }
};
export default nextConfig;
