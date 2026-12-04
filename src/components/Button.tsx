import styles from '../styles/Button.module.css';

interface ButtonProps {
  text: string;
  onClick: () => void;
  className?: string;
  disabled?: boolean;
}

function Button({ text, onClick, className, disabled = false }: ButtonProps) {
  const buttonClass = className 
    ? `${styles.button} ${className}` 
    : styles.button;

  return (
    <button
      className={buttonClass}
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      {text}
    </button>
  );
}

export { Button };