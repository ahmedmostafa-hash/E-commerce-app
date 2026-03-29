import { motion } from "framer-motion";

export default function CreativeStoreHeader() {
  return (
    <header className="relative min-h-screen bg-white text-black overflow-hidden">

      {/* Grid Background */}
      <motion.div
        className="absolute inset-0 opacity-[0.035]"
        initial={{ backgroundPosition: "0% 0%" }}
        animate={{ backgroundPosition: "100% 100%" }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage:
            "linear-gradient(to right, black 1px, transparent 1px), linear-gradient(to bottom, black 1px, transparent 1px)",
          backgroundSize: "90px 90px",
        }}
      />

      {/* Floating Circle */}
      <motion.div
        className="absolute top-1/4 left-1/2 w-40 h-40 rounded-full border border-black/20"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      {/* Vertical Line */}
      <motion.div
        className="absolute left-1/2 top-0 h-full w-px bg-black/10"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      {/* Content */}
      <div className="relative container mx-auto px-6 min-h-screen flex items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <h1 className="text-5xl lg:text-6xl font-medium leading-tight tracking-tight">
            Made to be used.
            <br />
            <span className="text-black/50">
              Chosen to be kept.
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-600">
            A calm marketplace for products that earn their place in your
            everyday life.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="px-12 py-4 bg-black text-white rounded-md font-medium"
            >
              Explore Store
            </motion.button>

            <motion.button
              whileHover={{ x: 6 }}
              className="px-12 py-4 font-medium flex items-center justify-center gap-2"
            >
              View Categories
              <span className="text-xl">→</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
