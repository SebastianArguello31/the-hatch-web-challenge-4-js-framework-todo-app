import { createElement } from "../framework/mini-framework.js";

export function VentanaModal({ isOpen, task, onSave, onClose }) {
    if (!isOpen || !task) return null;

    function handleSubmit(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const input = form.elements.namedItem("title");
        const title = input.value.trim();

        if (!title || title === task.title) {
            onClose();
            return;
        }

        onSave(task.id, title);
        onClose();
    }

    return (
        <div
            className="modal-backdrop"
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                className="edit-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="edit-modal-title"
                onKeyDown={(event) => {
                    if (event.key === "Escape") onClose();
                }}
            >
                <h2 id="edit-modal-title">Editar tarea</h2>

                <form onSubmit={handleSubmit}>
                    <label htmlFor="edit-task-title">Título</label>
                    <input
                        id="edit-task-title"
                        name="title"
                        type="text"
                        defaultValue={task.title}
                        required
                        autoFocus
                    />

                    <div className="modal-actions">
                        <button type="button" className="cancel-button" onClick={onClose}>
                            Cancelar
                        </button>
                        <button type="submit">Guardar</button>
                    </div>
                </form>
            </section>
        </div>
    );
}