import type { InputHTMLAttributes } from "react";

import classNames from "classnames";
import styles from "~/styles/components/ui/input.module.scss";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label: string;
}

const Input = ({ className, error, ...props }: InputProps) => {
  return (
    <div className={styles.inputContainer}>
      <label className={styles.label} htmlFor={props.id}>
        {props.label}
      </label>
      <input
        type="text"
        className={classNames(styles.input, className)}
        title={props.label || props.title}
        {...props}
      />
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
};

export default Input;
