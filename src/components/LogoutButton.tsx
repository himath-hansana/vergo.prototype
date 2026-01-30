"use client";

export default function LogoutButton() {
    return (
        <button
            onClick={() => {
                document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT";
                localStorage.removeItem("vergo_user");
                window.location.href = "/login";
            }}
            className="text-xs font-bold text-red-500 border border-red-200 px-3 py-1 rounded-full hover:bg-red-50"
        >
            LOGOUT
        </button>
    )
}
