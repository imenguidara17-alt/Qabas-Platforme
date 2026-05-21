import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

const shakeVariant = {
  error: {
    x: [0, -6, 6, -6, 6, 0],
    transition: { duration: 0.4 }
  }
};

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <motion.div
        animate={error ? "error" : "normal"}
        variants={shakeVariant}
        className="w-full"
      >
        <input
          type={type}
          className={cn(
            "flex w-full rounded-[20px] border bg-white px-6 py-3.5 text-base shadow-sm transition-all duration-300",
            "placeholder:text-gray-300 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
            /* État Normal */
            "border-gray-200",
            
            /* --- CORRECTION ICI --- */
            /* On utilise 'focus' au lieu de 'focus-visible' pour tuer l'outline du navigateur immédiatement */
            "outline-none focus:outline-none focus:border-[#10878B] focus:ring-4 focus:ring-[#10878B]/10",
            
            /* État Erreur */
            error && "border-red-500 bg-red-50 focus:ring-red-500/10",
            
            className,
          )}
          ref={ref}
          {...props}
        />
      </motion.div>
    );
  },
);

Input.displayName = "Input";

export { Input };