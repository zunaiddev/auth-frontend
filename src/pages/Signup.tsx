import AuthContainer from "../components/AuthContainer.tsx";
import AuthHeader from "../components/AuthHeader.tsx";
import Input from "../components/Input.tsx";
import Button from "../components/Button.tsx";
import SocialButton from "../components/SocialButton.tsx";
import GitHubIcon from "../assets/GitHubIcon.tsx";
import GoogleIcon from "../assets/GoogleIcon.tsx";
import {Link} from "react-router-dom";
import {useForm} from "react-hook-form";
import type {SignupRequest} from "../types/requests.ts";
import * as regex from "../constants/regularExpressions.ts";

function Signup() {
    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting}
    } = useForm<SignupRequest>();

    function handleGithubLogin(): void {

    }

    function handleGoogleLogin(): void {

    }

    function onSubmit(data: SignupRequest): void {
        console.log(data);
    }

    return (
        <AuthContainer classname='space-y-5 px-5'>
            <AuthHeader title="Welcome" desc="Please Signup to continue."/>
            <form className='space-y-3' onSubmit={handleSubmit(onSubmit)}>
                <Input error={errors.name}
                       label="Name"
                       register={register('name', {
                           required: 'Name is required',
                           pattern: {value: regex.name, message: "Enter a valid name"}
                       })}/>

                <Input error={errors.email}
                       label="Email"
                       register={register('email', {
                           required: 'Email is required',
                           pattern: {value: regex.email, message: "Enter a valid email"}
                       })}/>

                <Input type="password" error={errors.password}
                       label="Password"
                       register={register('password', {
                           required: 'Password is required',
                           pattern: {value: regex.password, message: "Please enter strong password"}
                       })}/>
                <Button>Sign up</Button>
            </form>

            <SocialButton onClick={handleGithubLogin} disabled={isSubmitting} icon={GitHubIcon}
                          title="Sign up with GitHub"/>

            <SocialButton onClick={handleGoogleLogin} disabled={isSubmitting} icon={GoogleIcon}
                          title="Sign up with Google"/>

            <center className="w-full">
                <span className="text-gray-300">Do have an account?{" "}</span>
                <Link to="/login" className="text-blue-500 hover:underline">Sign in here</Link>
            </center>
        </AuthContainer>
    );
}

export default Signup;