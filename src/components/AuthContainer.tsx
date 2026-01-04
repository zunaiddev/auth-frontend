import {type JSX, type ReactNode} from "react";
import {twMerge} from "tailwind-merge";

interface Props {
    children: ReactNode,
    classname?: string,
}

function AuthContainer({children, classname}: Props): JSX.Element {
    return (
        <div className={twMerge('w-full min-h-130 text-white bg-gray-950 rounded-lg max-w-md py-9', classname)}>
            {children}
        </div>
    );
}

export default AuthContainer;