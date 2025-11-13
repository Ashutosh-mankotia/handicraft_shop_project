"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import React, { useEffect, useState } from "react";

const SlideAnimation = () => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Transition timing
    const timers = [
      setTimeout(() => setStage(1), 1000), // Show image 1
      setTimeout(() => setStage(2), 2500), // Show image 2
      setTimeout(() => setStage(3), 4500), // Split apart
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative flex items-center justify-center h-[400px] w-full overflow-hidden bg-gray-100">
      {/* Image 1 */}
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={
          stage === 0
            ? { x: "-100%", opacity: 0 }
            : stage === 1
            ? { x: "0%", opacity: 1 }
            : stage === 2
            ? { x: "0%", opacity: 1 }
            : { x: "50%", opacity: 1, scale: 0.9 }
        }
        transition={{ duration: 1 }}
        className="absolute"
      >
       <img src="https://thewowstyle.com/wp-content/uploads/2015/01/nature-images..jpg" alt="Image 1" className="rounded-lg shadow-md" />

      </motion.div>

      {/* Image 2 */}
      <motion.div
        initial={{ x: "-100%", opacity: 0 }}
        animate={
          stage < 2
            ? { x: "-100%", opacity: 0 }
            : stage === 2
            ? { x: "0%", opacity: 1 }
            : { x: "-50%", opacity: 1, scale: 0.9 }
        }
        transition={{ duration: 1 }}
        className="absolute"
      >
       <img src="https://www.pixelstalk.net/wp-content/uploads/2016/07/3840x2160-Images-Free-Download.jpg" alt="Image 1" className="rounded-lg shadow-md" />

    
      </motion.div>
    </div>
  );
};

export default SlideAnimation;
