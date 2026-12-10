import Modal from "../Modal";

const ConfirmDialog = ({
  isOpen,
  onClose,
  title,
  description,
  cancelText,
  confirmText,
  onConfirm,
  tasks,
  task,
}) => {
  return (
    <Modal className="test" isOpen={isOpen} onClose={onClose} title={title}>
      <div className="space-y-6">
        {tasks && tasks.length > 0 ? (
          <div className="flex flex-col gap-2">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center gap-2">
                <span className="text-sm text-gray-600">{task.title}</span>
              </div>
            ))}
          </div>
        ) : task ? (
          <p className="flex text-sm text-gray-600">{task.title}</p>
        ) : null}
        <div className="flex items-center justify-between gap-3 border-t pt-4">
          <p className="flex text-sm text-gray-600">{description}</p>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-5 py-2 hover:bg-gray-100"
            >
              {cancelText}
            </button>

            <button
              type="button"
              disabled={!onConfirm}
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="rounded-lg bg-red-600 px-5 py-2 font-medium text-white hover:bg-red-700"
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmDialog;
