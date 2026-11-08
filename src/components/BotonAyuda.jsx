import { createElement } from "../framework/mini-framework.js";

// No guarda estado propio: recibe la visibilidad y la acción desde App.
// El clic cambia showHelp en el store; la siguiente vista refleja ese cambio.
// showHelp && (...) incluye el párrafo solo cuando la ayuda está abierta.
// aria-expanded comunica la visibilidad y aria-controls identifica su contenido.
export function BotonAyuda({ showHelp, onToggle }) {
    return (
        <div>
            <button type="button" className="help-button" aria-expanded={showHelp} aria-controls="help-content" onClick={onToggle}>
                {showHelp ? "Ocultar ayuda" : "Mostrar ayuda"}
            </button>

            <div id="help-content">
                {showHelp && (
                    <p>
                        Escribe una tarea y pulsa Agregar o Enter.
                        Usa la casilla para cambiar su estado y el filtro
                        para elegir qué tareas ver.
                    </p>
                )}
            </div>
        </div>
    );
}
