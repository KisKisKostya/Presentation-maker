import styles from '../styles/Button.module.css';

interface ButtonProps {
  text: string;
  onClick: () => void;
  className?: string;
}

function Button({ text, onClick, className }: ButtonProps) {
  const buttonClass = className 
    ? `${styles.button} ${className}` 
    : styles.button;

  return (
    <button
      className={buttonClass}
      onClick={onClick}
      type="button"
    >
      {text}
    </button>
  );
}

export { Button };