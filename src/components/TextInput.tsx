import styles from '../styles/TextInput.module.css';

interface TextInputProps {
  value: string;
  placeholder?: string;
  type?: 'text' | 'color' | 'number';
  onChange?: (value: string) => void;
  className?: string;
}

function TextInput({ 
  value, 
  placeholder, 
  type = 'text', 
  onChange, 
  className 
}: TextInputProps) {
  
  const inputClass = className 
    ? `${styles.input} ${className}` 
    : styles.input;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  return (
    <input
      className={inputClass}
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={handleChange}
    />
  );
}

export { TextInput };