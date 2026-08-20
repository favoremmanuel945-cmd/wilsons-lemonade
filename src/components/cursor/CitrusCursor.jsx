import { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";

function CitrusCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, {
    stiffness: 500,
    damping: 34,
    mass: 0.28,
  });

  const y = useSpring(mouseY, {
    stiffness: 500,
    damping: 34,
    mass: 0.28,
  });

  useEffect(() => {
    const handleMouseMove = (event) => {
      mouseX.set(event.clientX - 9);
      mouseY.set(event.clientY - 9);
    };

    window.addEventListener(
      "mousemove",
      handleMouseMove,
      {
        passive: true,
      }
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
    };
  }, [mouseX, mouseY]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <motion.div
      className="citrus-cursor"
      style={{
        x,
        y,
      }}
      aria-hidden="true"
    >
      <span className="citrus-cursor__dot" />
      <span className="citrus-cursor__leaf" />
    </motion.div>,
    document.body
  );
}

export default CitrusCursor;