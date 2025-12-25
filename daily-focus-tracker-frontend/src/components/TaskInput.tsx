import type { FormEvent, ChangeEvent } from "react";

interface TaskInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  disabled: boolean;
}

export function TaskInput({
  value,
  onChange,
  onSubmit,
  disabled,
}: TaskInputProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <form className="task-form" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="What will you focus on today?"
        value={value}
        onChange={handleChange}
        className="task-input"
        disabled={disabled}
        maxLength={100} 
        autoFocus 
      />
      <button
        type="submit"
        className="add-button"
        disabled={disabled || !value.trim()}
      >
        {disabled ? "Adding..." : "Add"}
      </button>
    </form>
  );
}
