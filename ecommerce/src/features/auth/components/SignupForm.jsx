import React, { useCallback, useState } from 'react'
import Label from '../../../components/Label'
import Input from '../../../components/Input'
import Button from '../../../components/Button'
import { signupUser } from '../services/authServices'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const SignupForm = () => {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        name: "", email: "", password: "", confirmPassword: ""
    })
    const [loading, setLoading] = useState(false)
    const fields = [
        { label: "Name", type: "text", name: "name", placeholder: "Enter your name" },
        { label: "Email", type: "email", name: "email", placeholder: "Enter your email" },
        { label: "Password", type: "password", name: "password", placeholder: "Enter your password", showPassword: true },
        { label: "Confirm Password", type: "password", name: "confirmPassword", placeholder: "Re-enter your password", showPassword: true }
    ]

    const handleChange = useCallback((e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }, [])
    const validate = useCallback(() => {
        if (!form.name || !form.email || !form.password || !form.confirmPassword) {
            toast.error("All fields are required")
            return false
        }
        if (form.password !== form.confirmPassword) {
            toast.error("Password didn't match")
            return false
        }
        if (form.password.length < 8) {
            toast.error("Password must be at least 8 characters")
            return false
        }
        return true
    }, [form])

    const handleSubmit = useCallback(async (e) => {
        e.preventDefault()
        if (!validate()) return
        setLoading(true)
        try {
            const data = await signupUser(form)
            toast.success(data.message)
            navigate("/login")
        } catch (err) {
            toast.error(err.message || "Signup failed")
        } finally {
            setLoading(false)
        }
    }, [form, validate, navigate])

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {fields.map((field) => (
                <div key={field.name} className="flex flex-col gap-1.5">
                    <Label text={field.label} mandatory="*" />

                    <Input
                        type={field.type}
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        required={true}
                        showPassword={field.showPassword}
                    />
                </div>
            ))}
            <Button
                buttonText={loading ? "Creating account..." : "Register"}
                type="submit"
                disabled={loading}
            />
        </form>
    )
}
export default SignupForm