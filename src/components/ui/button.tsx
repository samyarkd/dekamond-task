import type { ButtonHTMLAttributes } from "react";
import styles from "~/styles/components/ui/button.module.scss";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Variant of the button
   * @default "default"
   */
  variant?: "default" | "ghost" | "outline";
  /**
   * Size of the button
   * @default "lg"
   */
  size?: "lg" | "sm";
  children?: React.ReactNode;
}

const Button = ({ children, variant, size, ...props }: ButtonProps) => {
  return (
    <button
      type="button"
      data-variant={variant}
      data-size={size}
      className={styles.button}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
