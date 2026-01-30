export default function AdminDashboard() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold dark:text-white">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl text-white shadow-lg">
                    <h3 className="text-lg font-medium opacity-90">Total New Orders</h3>
                    <p className="text-4xl font-bold mt-2">12</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl text-white shadow-lg">
                    <h3 className="text-lg font-medium opacity-90">Pending Verification</h3>
                    <p className="text-4xl font-bold mt-2">3</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl text-white shadow-lg">
                    <h3 className="text-lg font-medium opacity-90">Active Employees</h3>
                    <p className="text-4xl font-bold mt-2">4</p>
                </div>
            </div>
        </div>
    )
}
