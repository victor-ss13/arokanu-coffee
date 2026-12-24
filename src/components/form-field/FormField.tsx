import { useId } from "react";
import styles from "./FormField.module.scss";

type FormFieldProps = {
  label: string;
  name: string;
  type?: "text" | "email";
  multiline?: boolean;
  autoComplete?: string; // what the browser may fill in by itself
  required?: boolean;
  error?: string;
};

// A label, its field and the message when something is wrong
export function FormField({ label, multiline, type = "text", error, ...rest }: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const control = {
    ...rest,
    id,
    "aria-invalid": Boolean(error),
    "aria-describedby": error && errorId, // screen readers read the message with the field
  };

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {multiline ? <textarea rows={3} {...control} /> : <input type={type} {...control} />}
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
