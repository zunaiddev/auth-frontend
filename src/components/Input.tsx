import {Activity} from "react";
import type {FieldError, UseFormRegisterReturn} from "react-hook-form";

interface Props {
    type?: 'text' | 'password';
    register: UseFormRegisterReturn;
    error: FieldError | undefined;
    label?: string;
    placeholder?: string;
}

function Input({label, placeholder, type = 'text', register, error}: Props) {

    return (
        <div className='w-full flex flex-col'>
            <label className="text-gray-200" htmlFor={register.name}>{label}</label>
            <input className="rounded outline-none py-1 px-2 border-gray-500/90 border-2"
                   id={register.name}
                   autoComplete="on"
                   type={type}
                   {...register}
                   placeholder={placeholder}/>
            <Activity mode={error ? 'visible' : 'hidden'}>
                <small className='text-red-800/95'>{error?.message}</small>
            </Activity>
        </div>
    );
}

export default Input;