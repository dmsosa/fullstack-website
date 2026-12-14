import { forwardRef, type ForwardedRef } from "react";
import type { FieldError } from "react-hook-form";

export type TSelectOption<T extends string | number = string> = {
    label: string;
    value: T;
}
type SelectControlProps<T extends string | number = string> = React.SelectHTMLAttributes<HTMLSelectElement> & {
    options: TSelectOption<T>[];
    label?: string;
    placeholder?: string;
    error?: FieldError | undefined;
}

function SelectControlInner<T extends string | number = string>(
    props: SelectControlProps<T>,
    ref: ForwardedRef<HTMLSelectElement>
) {
    const {
        options,
        id,
        autoFocus,
        label,
        placeholder,
        error,
        className = "",
        disabled = false,
        ...register
    } = props;
    return (
        <fieldset disabled={disabled} className={className}>
            {label && <label htmlFor={id} className="form-label">{label}</label>}
            <select
            ref={ref}
            id={id}
            autoFocus={autoFocus}
            className="form-control"
            {...register}
            >
                {placeholder && (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                )}
                {options.map((opt) => (
                    <option key={String(opt.value)} value={opt.value}>{opt.label}</option>
                ))}
            </select>
            {error && <span className="text-danger">{error.message}</span>}
        </fieldset>
    );
}
export const SelectControl = forwardRef(SelectControlInner) as <T extends string | number = string>(props: SelectControlProps<T> & { ref?: ForwardedRef<HTMLSelectElement> }) => React.ReactElement;