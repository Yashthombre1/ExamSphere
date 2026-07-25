import React from "react";

export default function Button({
    css = "",
    handleClick,
    children,
    type = "button",
    disabled = false
}) {

    return (
        <button
            type={type}
            onClick={handleClick}
            disabled={disabled}
            className={`${css} ${
                disabled ? "opacity-50 cursor-not-allowed" : ""
            }`}
        >
            {children}
        </button>
    );
}