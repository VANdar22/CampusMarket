
import { motion } from "framer-motion";

interface RevealImageProps {
  src: string;
  alt?: string;
  height?: string;
  background?: string;
}

export default function RevealImage({
  src,
  alt = "image",
  height = "300px",
  background = "",
}: RevealImageProps) {
  return (
    <div
      className="relative overflow-hidden bg-background w-full"
      style={{ height, background }}
    >
      {/* IMAGE */}
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover block"
      />

      {/* REVEAL LAYER */}
      <motion.div
        initial={{ x: 0 }}
        whileInView={{ x: "100%" }}
        transition={{
          duration: 1.4,
          ease: [0.77, 0, 0.175, 1],
        }}
        viewport={{ once: true }}
        className="absolute inset-0 bg-background z-10"
      />
    </div>
  );
}
