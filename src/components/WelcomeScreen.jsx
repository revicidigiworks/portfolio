
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/images/revici.webp";

export default function WelcomeScreen({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-neutral-950"
          aria-label="Welcome to Rafli Tawil portfolio"
          role="status"
        >
          {/* Glow */}
          <div className="absolute h-[250px] w-[250px] rounded-full bg-blue-500/15 blur-3xl" />

          <div className="absolute h-[250px] w-[250px] translate-x-16 translate-y-16 rounded-full bg-pink-500/15 blur-3xl" />

          {/* Logo */}
          <motion.img
            src={logo}
            alt="Rafli Tawil"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-20 object-contain md:w-24"
          />

          {/* Light Sweep */}
          <motion.div
            initial={{ x: "-120%", opacity: 0 }}
            animate={{ x: "120%", opacity: 0.25 }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeInOut",
            }}
            className="absolute h-[180px] w-[180px] rotate-45 bg-white/10 blur-2xl"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
