import React, { useCallback, useState } from 'react'
import Label from '../../../components/Label'
import Input from '../../../components/Input'
import Button from '../../../components/Button'
import { useAuth } from '../hooks/useAuth'
import { loginUser } from '../services/authServices'
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast'

const LoginForm = () => {
    const { login } = useAuth()
    const [form, setForm] = useState({ email: "", password: "" })
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const fields = [
        { label: "Email", type: "email", name: "email", placeholder: "Enter your email" },
        { label: "Password", type: "password", name: "password", placeholder: "Enter your password", showPassword: true },
    ]

    const validate = useCallback(() => {
        if (!form.email || !form.password) {
            toast.error("All fields are required")
            return false
        }
        if (form.password.length < 8) {
            toast.error("Password should have min 8 characters")
            return false
        }
        return true
    }, [form])

    const handleChange = useCallback((e) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }, [])

    const handleSubmit = useCallback(async (e) => {
        e.preventDefault()
        if (!validate()) return
        setLoading(true)
        try {
            const data = await loginUser(form)
            toast.success(data.message)
            login(data)
            setForm({ email: "", password: "" })
            if (data?.user?.role === "admin")
                navigate('/admin')
            else
                navigate('/')
        } catch (err) {
            console.log(err.message);
            toast.error(err.message || "Invalid email or password")
        } finally {
            setLoading(false)
        }
    }, [form, login, navigate, validate])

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
                buttonText={loading ? "Logging in..." : "Login"}
                type="submit"
                disabled={loading}
            />
        </form>
    )
}
export default LoginForm