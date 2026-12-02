import { forwardRef, type ForwardedRef } from "react";
import type { FieldError } from "react-hook-form";

type TextFieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string,
  error?: FieldError | undefined,
}


export const FormFieldset = forwardRef(
    (props: TextFieldProps, ref: ForwardedRef<HTMLInputElement>) => 
    {
        const {
        id,
        autoFocus,
        label,
        placeholder,
        error,
        type = "text",
        className = "",
        ...register
        } = props;
        return (
            <fieldset className="form-group">
                {label && <label htmlFor={id}>{label}</label>}
                <input
                ref={ref}
                id={id}
                autoFocus={autoFocus}
                placeholder={placeholder}
                type={type}
                {...register}
                />
                {error && <span className="text-danger">{error.message}</span>}
            </fieldset>
        );
    }
)