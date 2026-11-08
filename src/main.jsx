import { createElement, render } from "./framework/mini-framework.js";
import { taskStore, actions } from "./store/taskStore.js";
import { App } from "./App.jsx";
import "./styles.css";

const container = document.getElementById("app");

// Construye la vista con el estado actual.
function updateView() {
    render(
        <App
            state={taskStore.getState()}
            actions={actions}
        />,
        container
    );
}

// Actualiza la vista cuando cambia el estado.
taskStore.subscribe(updateView);

// Muestra la aplicación por primera vez.
updateView();