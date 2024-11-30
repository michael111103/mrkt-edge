import { motion } from "framer-motion";

export const SessionVolumeMock = () => {
  return (
    <div className="p-5 h-full flex flex-col">
      {/* <div className="flex items-center justify-end mb-6">
        <div className="bg-[#222] text-white px-3 py-1.5 text-sm rounded-md border border-[#333]">
          Nov 28, 2024
        </div>
      </div> */}

      <div className="relative flex-1 flex items-center">
        <svg
          className="w-full h-full"
          viewBox="0 0 500 320"
          preserveAspectRatio="xMidYMid meet"
        >
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            d="M 0 200 Q 80 50, 160 150 T 320 100 T 480 200"
            fill="none"
            stroke="#8b5cf6"
            strokeWidth="2"
          />
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
            d="M 0 150 Q 80 250, 160 100 T 320 200 T 480 150"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
          />
        </svg>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-0 left-0 right-0 flex justify-between text-sm text-gray-400 px-4"
        >
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>24:00</span>
        </motion.div>
      </div>
    </div>
  );
};
