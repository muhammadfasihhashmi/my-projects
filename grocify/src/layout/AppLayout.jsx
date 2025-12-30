import { Outlet } from "react-router-dom";
import Navbar from "../components/Header/Navbar";
import Footer from "../components/Footer/Footer";

function AppLayout() {
  return (
    <>
      <Navbar />
      <main className="mt-28">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default AppLayout;
