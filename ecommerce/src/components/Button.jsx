
const Button = ({ buttonText, type = "button", onClick, disabled = false, variant = "primary", size = "md",
    className = "", }) => {
    const styles = {
        primary: "bg-indigo-600 text-white hover:bg-indigo-700",
        secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200",
        tertiary: "bg-yellow-300",
        danger: "bg-red-500 text-white hover:bg-red-600",
        ghost: "text-gray-400 hover:text-red-500 bg-transparent",
    }
    const sizes = {
        sm: "text-xs px-2 py-1",
        md: "text-sm px-2 py-1",
        lg: "text-base px-6 py-3",
    }
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`px-4 py-2 rounded-xl font-semibold transition-all cursor-pointer
                ${styles[variant]}
                ${sizes[size]}
                ${className}
                ${disabled ? "opacity-50 cursor-not-allowed" : "active:scale-95"}`}
        >
            {buttonText}
        </button>
    )
}
export default Button