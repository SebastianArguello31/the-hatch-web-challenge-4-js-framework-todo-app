import { createElement } from "../framework/mini-framework.js";

// Recibe la tarea y las acciones que App pasa a través de TaskList.
export function TaskItem({ task, onToggle, onRemove, onEdit }) {
    function handleSave(event) {
        // Evita recargar la página al guardar con el botón o con Enter.
        event.preventDefault();

        // Busca el campo por su name y envía el título al store.
        // El reducer valida el cambio antes de actualizar la tarea.
        const input = event.currentTarget.elements.namedItem("title");
        onEdit(task.id, input.value);
    }

    function handleInput(event) {
        const input = event.currentTarget;
        const title = input.value.trim();

        // Habilita Guardar solo si hay un título no vacío y diferente.
        input.form.elements.namedItem("save").disabled =
            !title || title === task.title;
    }

    return (
        <li className="task-item" data-task-id={task.id}>
            {/* La casilla refleja el estado y permite completar o reabrir la tarea. */}
            <input
                type="checkbox"
                checked={task.completed}
                aria-label={`Cambiar estado de: ${task.title}`}
                onChange={() => onToggle(task.id)}
            />

            <form className="task-label" onSubmit={handleSave}>
                {/* Las tareas completadas no permiten modificar el título. */}
                <input
                    name="title"
                    type="text"
                    value={task.title}
                    disabled={task.completed}
                    onInput={handleInput}
                    aria-label="Título de la tarea"
                    required
                />

                {/* Empieza deshabilitado; handleInput lo habilita al escribir.
                    Cada renderizado vuelve a deshabilitarlo. */}
                <button
                    name="save"
                    type="submit"
                    className="edit-button"
                    disabled={true}
                >
                    Guardar
                </button>
            </form>

            {/* Envía el id para eliminar únicamente esta tarea. */}
            <button
                type="button"
                className="delete-button"
                aria-label={`Eliminar tarea: ${task.title}`}
                onClick={() => onRemove(task.id)}
            >
                Eliminar
            </button>
        </li>
    );
}