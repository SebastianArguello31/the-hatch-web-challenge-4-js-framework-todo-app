import { createElement } from "../framework/mini-framework.js";

// El formulario solo recoge el título; App le entrega la acción para guardarlo.
export function TaskForm({ onAdd }) {
    function handleSubmit(event) {
        // Intercepta el envío por clic o Enter para evitar recargar la página.
        event.preventDefault();

        // currentTarget es el formulario; namedItem busca el campo por su name.
        const input = event.currentTarget.elements.namedItem("title");
        const title = input.value.trim();

        // required detecta el vacío; trim permite rechazar también solo espacios.
        if (title === "") return;

        // Dispara el flujo FLUX: acción → estado → actualización de la vista.
        onAdd(title);

        // El texto en edición vive en el input; el store guarda la tarea enviada.
        // Dejamos el campo listo para escribir la próxima tarea.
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
