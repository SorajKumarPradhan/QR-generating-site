import { stagger } from "framer-motion";

export const textAnim = {
  hidden: { opacity: 0, y: 100 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
    },
  },
};
export const Grow = {
  hidden: { opacity: 0, x: 200, rotate: 90 },
  show: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.8,
    },
  },
};
export const textDelay = {
  hidden: {},
  show: {
    transition: { delayChildren: stagger(0.5) },
  },
};
