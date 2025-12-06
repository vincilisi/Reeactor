import { Outlet } from "react-router-dom";
import Navbar from "../LayoutComponents/Navbar";
import Footer from "../LayoutComponents/Footer";
import Sidebar from "../LayoutComponents/Sidebar";


export default function Layout() {
    return (
        <>
            <Navbar />
            <section className="grid grid-cols-7 gap-4">
                <div>
                    <Sidebar />
                </div>
                <div className="col-span-6">
                    <Outlet />
                </div>
            </section>
            <Footer />
        </>
    );
}