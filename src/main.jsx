// Punto de entrada: conecta el estado con la interfaz.
// JSX se transforma en llamadas a createElement, por eso necesitamos importarla.
import { createElement, render } from "./framework/mini-framework.js";
import { taskStore, actions } from "./store/taskStore.js";
import { App } from "./App.jsx";
import "./styles.css";

const container = document.getElementById("app");

// Construye la vista con el estado actual.
function updateView() {
    // App recibe los datos actuales y las funciones que despachan acciones.
    // render compara esta descripción con la anterior y actualiza el DOM.
    render(
        <App
            state={taskStore.getState()}
            actions={actions}
        />,
        container
    );
}

// Flujo: evento → actions → reducer → nuevo estado → updateView → render.
// Esta suscripción atiende cambios futuros; registrarla no ejecuta updateView.
taskStore.subscribe(updateView);

// Muestra la aplicación por primera vez.
updateView();
