import { Outlet } from "react-router-dom";
import Switch from "./Switch"; // import your styled-components Switch

export default function Layout() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Header */}
            <header className="bg-gray-800 text-white p-4 shadow-md">
                <div className="container mx-auto flex justify-between items-center">
                    <h1 className="text-xl font-bold">MyApp</h1>

                    <div className="flex items-center space-x-4">
                        <nav className="space-x-4">
                            <a href="/" className="hover:text-gray-300">Home</a>
                            <a href="/login" className="hover:text-gray-300">Login</a>
                            <a href="/signup" className="hover:text-gray-300">Signup</a>
                            <a href="/users" className="hover:text-gray-300">User</a>
                        </nav>
                        {/* Add the switch here */}
                        <Switch />
                    </div>
                </div>
            </header>

            {/* Main content */}
            <main className="flex-1 container mx-auto p-4">
                <Outlet />
            </main>
        </div>
    );
}
