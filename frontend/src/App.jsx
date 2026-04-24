import { GraduationCap, LayoutDashboard, PlusSquare } from "lucide-react";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import AddStudentPage from "./pages/AddStudentPage";
import DashboardPage from "./pages/DashboardPage";
import EditStudentPage from "./pages/EditStudentPage";

const navLinkClass = ({ isActive }) =>
  `inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
    isActive
      ? "bg-brand-500 text-white shadow-soft"
      : "text-slate-700 hover:bg-white/70 hover:text-slateBlue"
  }`;

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-50 via-white to-sky-100">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 rounded-2xl border border-white/60 bg-white/70 p-5 shadow-soft backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-brand-500 p-2 text-white">
              <GraduationCap size={22} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slateBlue">StudentHub Dashboard</h1>
              <p className="text-sm text-slate-500">Manage students with a clean and modern workflow.</p>
            </div>
          </div>
          <nav className="flex flex-wrap items-center gap-2">
            <NavLink to="/" className={navLinkClass}>
              <LayoutDashboard size={16} /> Dashboard
            </NavLink>
            <NavLink to="/students/new" className={navLinkClass}>
              <PlusSquare size={16} /> Add Student
            </NavLink>
          </nav>
        </header>

        <main className="pb-10">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/students/new" element={<AddStudentPage />} />
            <Route path="/students/:id/edit" element={<EditStudentPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
