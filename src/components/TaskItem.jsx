import { createElement } from "../framework/mini-framework.js";

// La casilla y la clase CSS reflejan el mismo dato: task.completed.
// Las funciones flecha esperan al evento para enviar el id, no el título.
// Así se distingue cada tarea aunque varias tengan el mismo nombre.
// data-task-id permite inspeccionar la fila; no es una clave de reconciliación.
export function TaskItem({ task, onToggle, onRemove }) {
    return (
        <li className="task-item" data-task-id={task.id}>
            <label className="task-label">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                />

                <span
                    className={
                        task.completed
                            ? "task-title completed"
                            : "task-title"
                    }
                >
                    {task.title}
                </span>
            </label>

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
