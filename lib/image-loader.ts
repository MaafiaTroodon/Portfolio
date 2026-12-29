/** Serves the pre-built 840px copy of a photo when the slot is small. No paid image service. */
export default function loader({ src, width }: { src: string; width: number }) {
  const small = src.startsWith("/photos/optimized/") && width <= 840;
  const path = small ? src.replace("/photos/optimized/", "/photos/optimized/sm/") : src;
  return `${path}?w=${width}`;
}
