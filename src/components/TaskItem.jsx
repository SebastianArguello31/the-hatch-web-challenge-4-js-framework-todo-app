import { createElement } from "../framework/mini-framework.js";

// Recibe la tarea y las acciones que App pasa a través de TaskList.
export function TaskItem({ task, onToggle, onRemove, onOpenEdit }) {
    return (
        <li className="task-item" data-task-id={task.id}>
            {/* La casilla refleja el estado y permite completar o reabrir la tarea. */}
            <input
                type="checkbox"
                checked={task.completed}
                aria-label={`Cambiar estado de: ${task.title}`}
                onChange={() => onToggle(task.id)}
            />

            <p className={task.completed ? "task-title completed" : "task-title"}>
                {task.title}
            </p>

            <div className="task-actions">
                <button
                    type="button"
                    className="edit-button"
                    disabled={task.completed}
                    onClick={() => onOpenEdit(task.id)}
                >
                    Editar
                </button>

                {/* Envía el id para eliminar únicamente esta tarea. */}
                <button
                    type="button"
                    className="delete-button"
                    aria-label={`Eliminar tarea: ${task.title}`}
                    onClick={() => onRemove(task.id)}
                >
                    Eliminar
                </button>
            </div>
        </li>
    );
}