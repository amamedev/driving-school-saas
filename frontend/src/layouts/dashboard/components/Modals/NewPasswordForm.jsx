import { useState } from "react";

const NewPasswordForm = ({ onSubmit, onCancel }) => {
  const [form, setForm] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.newPassword !== form.confirmPassword) {
      return alert("Las contraseñas no coinciden");
    }

    onSubmit(form.newPassword);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-sm text-gray-600">
        Es tu primer acceso. Establece una contraseña nueva para continuar.
      </p>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Nueva contraseña
        </label>
        <input
          type="password"
          value={form.newPassword}
          onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
          minLength={8}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Confirmar contraseña
        </label>
        <input
          type="password"
          value={form.confirmPassword}
          onChange={(e) =>
            setForm({ ...form, confirmPassword: e.target.value })
          }
          minLength={8}
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2"
        />
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-50"
        >
          Volver
        </button>

        <button
          type="submit"
          className="rounded-lg bg-[var(--accent)] px-4 py-2 text-white hover:bg-[var(--accent-hover)]"
        >
          Establecer contraseña
        </button>
      </div>
    </form>
  );
};

export default NewPasswordForm;
