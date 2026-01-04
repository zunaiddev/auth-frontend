import AuthContainer from "../components/AuthContainer.tsx";
import AuthHeader from "../components/AuthHeader.tsx";
import {useForm} from "react-hook-form";
import type {LoginRequest} from "../types/requests.ts";
import Input from "../components/Input.tsx";
import Button from "../components/Button.tsx";
import SocialButton from "../components/SocialButton.tsx";
import GitHubIcon from "../assets/GitHubIcon.tsx";
import GoogleIcon from "../assets/GoogleIcon.tsx";
import {Link} from "react-router-dom";
import oauth from "../constants/oauth.ts";

function Login() {
    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting}
    } = useForm<LoginRequest>();

    function handleGithubLogin(): void {
    }

    function handleGoogleLogin(): void {
        window.open(oauth.google, "_blank", "width=500,height=600");
    }

    function onSubmit(data: LoginRequest): void {
        console.log(data);
    }

    return (
        <AuthContainer classname='space-y-5 px-5'>
            <AuthHeader title="Welcome Back!" desc="Please login to continue."/>
            <form className='space-y-3' onSubmit={handleSubmit(onSubmit)}>
                <Input error={errors.email}
                       label="Email"
                       register={register('email', {
                           required: 'Email is required',
                       })}/>

                <Input type="password" error={errors.password}
                       label="Password"
                       register={register('password', {
                           required: 'Password is required'
                       })}/>
                <Button>Sign in</Button>
            </form>

            <SocialButton onClick={handleGithubLogin} disabled={isSubmitting} icon={GitHubIcon}
                          title="Sign in with GitHub"/>
            <SocialButton onClick={handleGoogleLogin} disabled={isSubmitting} icon={GoogleIcon}
                          title="Sign in with Google"/>

            <center className="w-full">
                <span className="text-gray-300">Don't have an account?{" "}</span>
                <Link to="/signup" className="text-blue-500 hover:underline">Sign up here</Link>
            </center>
        </AuthContainer>
    );
}

export default Login;