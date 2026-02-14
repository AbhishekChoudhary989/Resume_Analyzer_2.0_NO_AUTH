import { Outlet } from "react-router";

export default function ProtectedLayout() {
    // ✅ NO AUTH CHECK. NO REDIRECTS.
    // Just render the page immediately.
    return (
        <div className="flex h-screen bg-slate-950">
            {/* If you have a Sidebar, you can uncomment the line below */}
            {/* <Sidebar /> */}
            <div className="flex-1 overflow-auto">
                <Outlet />
            </div>
        </div>
    );
}