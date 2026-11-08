import { createElement } from "../framework/mini-framework.js";

export function TaskForm({ onAdd }) {
    function handleSubmit(event) {
        event.preventDefault();

        const input = event.currentTarget.elements.namedItem("title");
        const title = input.value.trim();

        if (title === "") return;

        onAdd(title);

        input.value = "";
        input.focus();
    }

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <label htmlFor="task-title">Nueva tarea</label>

            <div className="task-form-row">
                <input
                    id="task-title"
                    name="title"
                    type="text"
                    placeholder="Escribe una tarea"
                    required
                />

                <button type="submit">Agregar</button>
            </div>
        </form>
    );
}