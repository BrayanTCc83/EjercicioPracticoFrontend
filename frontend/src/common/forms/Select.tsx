import type { ChangeEventHandler } from "react"

interface SelectOption {
    value: string
    label: string
}

interface SelectProps {
    label: string
    name: string
    value: string
    disabled?: boolean
    options: SelectOption[]
    onChange?: (name: string, value: string) => void
};

const Select = ({ label, name, value, onChange, disabled = false, options }: SelectProps) => {
    const inputHandler: ChangeEventHandler<HTMLSelectElement, HTMLSelectElement> = (event) => {
        event.preventDefault();

        const value = event.target.value;
        onChange?.(name, value);
    }

    return (
        <fieldset>
            <label htmlFor={name}>{label}</label>
            <select name={name} id={name} value={value} onChange={inputHandler} disabled={disabled}>
                <option value="">Selecciona una opción</option>
                {
                    options.map(({ label, value }) => <option key={`select_${name}_option_${value}`} value={value}>{label}</option> )
                }
            </select>
        </fieldset>
    );
};

export default Select;