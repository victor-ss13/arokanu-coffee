import { useId } from "react";
import styles from "./ChoiceGroup.module.scss";

type Choice = { value: string; label: string; detail?: string };

type ChoiceGroupProps = {
  legend: string;
  note?: string; // beside the legend
  name: string; // the name of the field in the form
  choices: Choice[];
  selected: string[];
  onSelect: (selected: string[]) => void;
  multiple?: boolean; // checkboxes instead of radio buttons
  error?: string;
};

// One question with its answers in boxes. The parent keeps what is selected
export function ChoiceGroup(props: ChoiceGroupProps) {
  const { legend, note, name, choices, selected, onSelect, multiple = false, error } = props;
  const errorId = useId();

  const toggle = (value: string) => {
    if (!multiple) onSelect([value]);
    else if (selected.includes(value)) onSelect(selected.filter((item) => item !== value));
    else onSelect([...selected, value]);
  };

  return (
    <fieldset className={styles.group} aria-describedby={error && errorId}>
      <legend>
        {legend} {note && <span>{note}</span>}
      </legend>
      <div className={styles.choices} data-stacked={multiple}>
        {choices.map(({ value, label, detail }) => (
          <label key={value} className={styles.choice}>
            <input
              type={multiple ? "checkbox" : "radio"}
              name={name}
              value={value}
              checked={selected.includes(value)}
              onChange={() => toggle(value)}
            />
            <span>
              <strong>{label}</strong>
              {detail && <span className={styles.detail}>{detail}</span>}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
