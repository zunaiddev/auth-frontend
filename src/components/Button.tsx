import type {ReactNode} from "react";

interface Props {
    children: ReactNode,
    submitting?: boolean,
    disabled?: boolean,
}

function Button({children, submitting, disabled}: Props) {
    return (
        <button
            className='bg-blue-500 w-full rounded h-10 cursor-pointer disabled:cursor-not-allowed disabled:bg-blue-500/80'
            disabled={submitting || disabled}>
            {submitting ? <span>Loading...</span> : children}
        </button>
    );
}

export default Button;