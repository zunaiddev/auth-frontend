import type {ElementType, JSX} from "react";

interface Props {
    icon: ElementType,
    title: string,
    disabled: boolean,
    onClick: () => void,
}

function SocialButton({icon: Icon, title, onClick, disabled}: Props): JSX.Element {
    return (
        <button disabled={disabled} onClick={onClick}
                className='w-full flex justify-center rounded py-1 cursor-pointer items-center gap-2 bg-gray-700'>
            {Icon && <Icon/>}
            <h2>{title}</h2>
        </button>
    );
}

export default SocialButton;