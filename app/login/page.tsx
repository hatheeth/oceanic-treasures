
import SignUpHero from "../components/layout/SignUpHero"
import LoginForm from "../components/forms/LoginForm";

export default function LoginPage() {
    return (<main className="min-h-screen w-full flex flex-col lg:flex-row">
                {/* Left Side: Image & Quote */}
                <div className="w-full lg:w-1/2 p-4 lg:p-12 flex items-center justify-center bg-[#F9F7F2]">
                    <SignUpHero /> {/* Use the component here */}
                </div>
    
                {/* Right Side: The Form */}
                <div className="w-full lg:w-1/2 flex items-center justify-center p-4 lg:p-12 bg-[#F9F7F2]">
                    <div className="w-full max-w-md">
                        <LoginForm/>
                    </div>
                </div>
            </main>);
}