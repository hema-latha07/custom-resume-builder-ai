import React from "react";
import { motion } from "framer-motion";

const Button = ({ type = "button", children, className }) => {
  return (
    <motion.button
      type={type}
      className={className}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
};

export default Button;
