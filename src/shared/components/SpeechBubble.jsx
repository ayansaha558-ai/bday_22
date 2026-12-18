import { motion } from "framer-motion";

export default function SpeechBubble({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={`relative inline-block max-w-xs rounded-2xl bg-white px-5 py-3 text-center text-[15px] leading-snug font-medium text-[#6e451e] shadow-lg ${className}`}
    >
      {children}
      <span className="absolute -bottom-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 bg-white" />
    </motion.div>
  );
}
