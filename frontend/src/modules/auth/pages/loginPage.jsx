import { useState, useEffect } from "react";
import useAuth from "../hooks/useAuth";
import authService from "../services/authService";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import NewPasswordForm from "../../../layouts/dashboard/components/Modals/NewPasswordForm";
import Modal from "../../../layouts/dashboard/components/Modal";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [pendingChallenge, setPendingChallenge] = useState(null);
  const { login, token } = useAuth();

  useEffect(() => {
    if (token) {
      navigate("/dashboard");
    }
  }, [token, navigate]);

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      return toast.error("Por favor, completa todos los campos");
    }

    try {
      const session = await authService.login(form);

      // Comprobar si Cognito exige cambiar la contraseña
      if (session.requiresNewPassword) {
        setPendingChallenge({
          username: session.username,
          session: session.session,
        });
        return;
      }

      // Inicio de sesión normal
      login(session);
      toast.success(session.message);
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.message || "Error al iniciar sesión");
      console.log(error);
    }
  };

  const handleNewPassword = async (newPassword) => {
    try {
      const session = await authService.changePassword({
        username: form.email,
        newPassword,
        session: pendingChallenge.session,
      });

      login(session);
      setPendingChallenge(null);

      toast.success("Contraseña actualizada correctamente");
      navigate("/dashboard");
    } catch (error) {
      console.log("ERROR CAMBIO PASSWORD:", error);
      toast.error(error.message || "Error al cambiar la contraseña");
      console.log("ERROR COMPLETO:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 p-4">
      {/* Modal de cambio obligatorio */}
      <Modal
        isOpen={Boolean(pendingChallenge)}
        onClose={() => setPendingChallenge(null)}
        title="Establecer contraseña"
      >
        <NewPasswordForm
          onSubmit={handleNewPassword}
          onCancel={() => setPendingChallenge(null)}
        />
      </Modal>

      <h1 className="text-1xl text-[var(--text-color)] font-bold mb-7">
        AU Gestión
      </h1>

      <form
        className="flex flex-col w-80 gap-4 bg-white p-4 rounded-lg shadow-lg"
        onSubmit={handleFormSubmit}
      >
        <input
          type="email"
          placeholder="Email"
          name="email"
          autoComplete="email"
          autoFocus
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border border-gray-300 rounded-lg p-2"
        />

        <input
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="border border-gray-300 rounded-lg p-2"
        />

        <label className="flex text-xs items-center gap-2">
          <input
            type="checkbox"
            className="border w-3.5 h-3.5 border-gray-300 rounded-lg p-2"
          />
          Recordarme
        </label>

        <button
          type="submit"
          className="bg-[var(--accent)] text-white rounded-lg p-2 hover:bg-[var(--accent-hover)]"
        >
          Iniciar sesión
        </button>
      </form>
    </div>
  );
};

export default Login;
