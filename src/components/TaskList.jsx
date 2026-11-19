import { createElement } from "../framework/mini-framework.js";
import { TaskItem } from "./TaskItem.jsx";

// Recibe las tareas ya filtradas por App; no consulta ni modifica el store.
export function TaskList({ tasks, onToggle, onRemove, onOpenEdit, emptyMessage = "Todavía no hay tareas."}) {
    // Puede no haber tareas visibles aunque existan tareas en otro filtro.
    if (tasks.length === 0) {
        return <p className="empty-state">{emptyMessage}</p>;
    }

    // map crea una fila por tarea y le pasa las mismas funciones de acción.
    return (
        <ul className="task-list">
            {tasks.map((task) => (
                <TaskItem
                    task={task}
                    onToggle={onToggle}
                    onRemove={onRemove}
                    onOpenEdit={onOpenEdit}
                />
            ))}
        </ul>
    );
}
