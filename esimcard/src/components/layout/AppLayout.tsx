import { Outlet } from "react-router-dom";
import NavBar from "../my-ui/NavBar";
// import Footer from "../my-ui/Footer";

function AppLayout() {
  return (
    <>
      <NavBar />
      <Outlet />
      {/* <Footer /> */}
    </>
  );
}

export default AppLayout;
