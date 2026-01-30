import Link from "next/link";

export default function UnauthorizedPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-zinc-900 text-center px-4">
            <h1 className="text-6xl font-black text-red-500 mb-4">403</h1>
            <h2 className="text-2xl font-bold dark:text-white mb-2">Access Denied</h2>
            <p className="text-gray-500 mb-8 max-w-md">
                You do not have permission to view this page. Please log in with the correct account.
            </p>
            <div className="flex gap-4">
                <Link
                    href="/login"
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg font-bold shadow-lg hover:bg-blue-700 transition"
                >
                    Back to Login
                </Link>
                <Link
                    href="/"
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-bold hover:bg-gray-300 transition"
                >
                    Go Home
                </Link>
            </div>
        </div>
    )
}
