import SignupForm from './SignupForm'
import LoginForm from './LoginForm'
import { NavLink } from 'react-router-dom'

const Template = ({ title, subtitle, formType }) => {
    return (
        <div className="min-h-[85vh] bg-gray-50 flex items-center justify-center px-4 py-12">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 w-full max-w-md p-8">
                <div className="mb-8 text-center">
                    <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
                    {subtitle && (
                        <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
                    )}
                </div>
                {formType === "signup" ? <SignupForm /> : <LoginForm />}
                <p className="text-center text-sm text-gray-500 mt-6">
                    {formType === "signup" ? (
                        <>Already have an account?{' '}
                            <NavLink to="/login" className="text-indigo-600 font-semibold hover:text-indigo-700">
                                Login
                            </NavLink>
                        </>
                    ) : (
                        <>Don't have an account?{' '}
                            <NavLink to="/signup" className="text-indigo-600 font-semibold hover:text-indigo-700">
                                Sign up
                            </NavLink>
                        </>
                    )}
                </p>
            </div>
        </div>
    )
}

export default Template