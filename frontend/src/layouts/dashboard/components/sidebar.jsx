import { NavLink } from "react-router-dom";
import { Home, CheckSquare, UserPlus, LogOut } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import SignUpForm from "./Modals/SignUpForm";
import Modal from "./Modal";
import useAuth from "../../../modules/auth/hooks/useAuth";
import usersService from "../../../modules/users/services/users.service";

const Sidebar = () => {
  const { token, currentUser, logout } = useAuth();

  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);

  const handleCreateUser = async (userData) => {
    try {
      await usersService.signup(userData, token);

      toast.success("Usuario creado correctamente");
      setIsSignupModalOpen(false);
    } catch (error) {
      toast.error(error.message || "Error al crear el usuario");
    }
  };

  return (
    <aside className="w-60 bg-[var(--accent-bg)] flex flex-col h-screen">
      <Modal
        isOpen={isSignupModalOpen}
        onClose={() => setIsSignupModalOpen(false)}
        title="Crear Usuario"
      >
        <SignUpForm
          onSubmit={handleCreateUser}
          onCancel={() => setIsSignupModalOpen(false)}
        />
      </Modal>

      {/* LOGO */}
      <div className="h-16 flex items-center px-6">
        <h1 className="text-xl text-[var(--sb-hd-text)] font-bold">
          AU Gestión
        </h1>
      </div>

      {/* NAV */}
      <nav className="flex-1 px-4 py-6">
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg ${
              isActive
                ? "text-[var(--accent)] font-semibold"
                : "text-[var(--bg)] hover:text-[var(--accent)]"
            }`
          }
        >
          <Home size={22} />
          General
        </NavLink>

        {/* TAREAS */}
        <NavLink
          to="/dashboard/tasks"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg ${
              isActive
                ? "text-[var(--accent)] font-semibold"
                : "text-[var(--bg)] hover:text-[var(--accent)]"
            }`
          }
        >
          <CheckSquare size={22} />
          Tareas
        </NavLink>

        {/* CREAR USUARIO: SOLO ADMIN */}
        {currentUser?.role === "admin" && (
          <button
            onClick={() => setIsSignupModalOpen(true)}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-[var(--bg)] hover:text-[var(--accent)] cursor-pointer"
          >
            <UserPlus size={22} />
            Crear Usuario
          </button>
        )}
      </nav>

      <button
        onClick={logout}
        className="flex items-center gap-3 px-3 py-2 rounded-lg text-[var(--bg)] hover:text-[var(--accent)] cursor-pointer"
      >
        <LogOut size={22} />
        Cerrar sesión
      </button>
    </aside>
  );
};

export default Sidebar;
