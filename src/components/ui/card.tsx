import classNames from "classnames";
import styles from "~/styles/components/ui/card.module.scss";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className }: CardProps) => {
  return <div className={classNames(styles.card, className)}>{children}</div>;
};

export default Card;
