import { motion } from "framer-motion";

interface Props {
  title: string;
  body?: string;
  align?: "left" | "center" | "right";
  isLogo?: boolean;
  logo?: {
    src: string;
    alt: string;
  };
}

export default function AnimatedTitle({
  title,
  body,
  align = "center",
  isLogo = false,
  logo,
}: Props) {
  const alignClass =
    align === "left"
      ? "items-start text-left"
      : align === "right"
        ? "items-end text-right"
        : "items-center text-center";

  return (
    <div className={`flex flex-col justify-center ${alignClass}`}>
      {/* Logo distribuidor oficial */}
      {isLogo && logo && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="flex flex-col items-center gap-0.5 mt-2"
        >
          <img
            src={logo.src}
            alt={logo.alt}
            className="h-10 w-auto object-contain"
          />
          <span className="text-[10px] font-semibold tracking-wide uppercase text-primary">
            Distribuidor autorizado
          </span>
        </motion.div>
      )}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-4xl font-bold text-BgPrimary"
      >
        {title}
      </motion.h1>

      {body && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-sm text-blackMate mt-1 mb-2"
        >
          {body}
        </motion.p>
      )}

      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: "400px", opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="h-1 bg-primary mt-2"
        style={{ maxWidth: "100%" }}
      ></motion.div>
    </div>
  );
}
