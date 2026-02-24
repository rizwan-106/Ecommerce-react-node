import React, { useState } from 'react'
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'

const Input = ({
    type = "text",
    id,
    name,
    value,
    onChange,
    placeholder,
    showPassword = false,
    required = false,
    disabled = false,
    className = "",
    error = "",
}) => {

    const [visible, setVisible] = useState(false)
    const inputType = type === "password" && showPassword
        ? visible ? "text" : "password"
        : type

    return (
        <div className="flex flex-col gap-1 w-full">
            <div className={`
                flex items-center w-full
                border rounded-xl px-3 py-2.5 gap-2
                bg-white transition-all duration-200
                focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500
                ${error ? "border-red-400 focus-within:ring-red-400" : "border-gray-200"}
                ${disabled ? "opacity-50 cursor-not-allowed bg-gray-50" : ""}
                ${className}
            `}>
                <input
                    id={id}
                    type={inputType}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    disabled={disabled}
                    className="flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder:text-gray-400 disabled:cursor-not-allowed"
                />

                {type === "password" && showPassword && (
                    <button
                        type="button"
                        onClick={() => setVisible(!visible)}
                        className="text-gray-400 hover:text-gray-600 transition-colors shrink-0"
                    >
                        {visible
                            ? <AiOutlineEye size={18} />
                            : <AiOutlineEyeInvisible size={18} />
                        }
                    </button>
                )}
            </div>
            {error && (
                <p className="text-xs text-red-500 px-1">{error}</p>
            )}
        </div>
    )
}

export default Input