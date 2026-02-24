import React from "react";
import { NavLink } from "react-router";

const Logo = ({ text, icon, size = "24px", color, role }) => {
    return (
        <>
            {role === 'admin' ? <NavLink to={'/admin'}
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: size,
                    color: color,
                    fontWeight: "bold"
                }}
            >
                {icon && <span>{icon}</span>}
                <span>{text}</span>
            </NavLink>
                :
                <NavLink to={'/'}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: size,
                        color: color,
                        fontWeight: "bold"
                    }}
                >
                    {icon && <span>{icon}</span>}
                    <span>{text}</span>
                </NavLink>
            }
        </>
    );
};

export default Logo;
