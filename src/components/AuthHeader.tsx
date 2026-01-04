interface Props {
    title: string;
    desc: string;
}

function AuthHeader({title, desc}: Props) {
    return (
        <center className="w-full ">
            <h1 className="text-2xl font-bold text-white">{title}</h1>
            <p className="text-gray-300 text-sm">{desc}</p>
        </center>
    );
}

export default AuthHeader;