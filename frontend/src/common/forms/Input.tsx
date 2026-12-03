import type { ChangeEventHandler, HTMLInputTypeAttribute } from "react"

interface InputProps {
    label: string
    name: string
    value: string
    type?: HTMLInputTypeAttribute
    disabled?: boolean
    error?: string | null
    onChange?: (name: string, value: string) => void
};

const Input = ({ label, name, type = 'text', value, onChange, disabled = false, error }: InputProps) => {
    const inputHandler: ChangeEventHandler<HTMLInputElement, HTMLInputElement> = (event) => {
        event.preventDefault();

        const value = event.target.value;
        onChange?.(name, value);
    }

    return (
        <fieldset>
            <label htmlFor={name}>{label}</label>
            <input name={name} autoComplete={name} id={name} type={type} value={value} onChange={inputHandler} disabled={disabled}/>
            { error && <span>{error}</span> }
        </fieldset>
    );
};

export default Input;