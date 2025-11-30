import { Routes, Route, NavLink } from "react-router-dom";
import Articles from "../pages/Articles";
import Users from "../pages/Users";
import Photos from "../pages/Photos";

export default function AppRoutes() {
  return (
    <>
      {}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
        <div className="container">
          <span className="navbar-brand">React Example</span>

          <div className="navbar-nav ms-auto">
            <NavLink to="/articles" className="nav-link">
              Home
            </NavLink>
            <NavLink to="/users" className="nav-link">
              Users
            </NavLink>
            <NavLink to="/photos" className="nav-link">
              Photos
            </NavLink>
          </div>
        </div>
      </nav>

      {}
      <div style={{ height: "56px" }} />

      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Articles />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/users" element={<Users />} />
          <Route path="/photos" element={<Photos />} />
        </Routes>
      </main>
    </>
  );
}
