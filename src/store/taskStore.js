import { createStore } from "../framework/mini-framework.js";
import { loadTaskData, saveTaskData } from "./taskStorage.js";

// Recuperamos tareas e ids guardados. El filtro y la ayuda no se persisten.
const initialState = {
    ...loadTaskData(),
    filter: "all",
    showHelp: false,
    appTitle: "Mis Tareas",
    setOpen: false,
    editingTaskId: null,
};

// El reducer calcula datos, sin tocar el DOM ni localStorage.
// type indica la operación; payload contiene su título, id o filtro.
// Devolver objetos nuevos permite al store detectar el cambio de estado.
export function taskReducer(state, action) {
    console.log("hola");
    switch (action.type) {
        case "task/add": {
            if (typeof action.payload !== "string") {
                return state;
            }

            const title = action.payload.trim();

            if (title === "") return state;

            const alreadyExists = state.tasks.some(
                (task) => task.title.toLowerCase() === title.toLowerCase()
            );

            if (alreadyExists) return state;    

            // El contador evita reutilizar ids al eliminar tareas o recargar.
            const task = {
                id: state.nextTaskId,
                title,
                completed: false
            };

            // Conservamos filtro y ayuda, agregamos la tarea y avanzamos el id.
            return {
                ...state,
                tasks: [...state.tasks, task],
                nextTaskId: state.nextTaskId + 1
            };
        }

        // map conserva las demás tareas y reemplaza solo el objeto seleccionado.
        // Si el id no existe, igualmente se crea un array y un estado nuevos.
        case "task/toggle":
            return {
                ...state,
                tasks: state.tasks.map((task) => {
                    if (task.id !== action.payload) {
                        return task;
                    }

                    return {
                        ...task,
                        completed: !task.completed
                    };
                })
            };

        // filter produce un array sin el id indicado; no modifica el original.
        case "task/remove":
            return {
                ...state,
                tasks: state.tasks.filter((task) => {
                    return task.id !== action.payload;
                })
            };

        // Un filtro inválido o sin cambios conserva el estado y no notifica.
        case "filter/set":
            if (!["all", "pending", "completed"].includes(action.payload) || action.payload === state.filter) {
                return state;
            }

            return {
                ...state,
                filter: action.payload
            };

        // La ayuda cambia sin modificar la referencia del array de tareas.
        case "help/toggle":
            return {
                ...state,
                showHelp: !state.showHelp
            };

        case "task/edit": {
            const { id, title } = action.payload;
            const newTitle = title.trim();

            const task = state.tasks.find((task) => task.id === id);

            if (!task || task.completed || !newTitle || task.title === newTitle) {
                return state;
            }

            const alreadyExists = state.tasks.some(
                (task) =>
                    task.id !== id &&
                    task.title.toLowerCase() === newTitle.toLowerCase()
            );

            if (alreadyExists) return state;
            
            return {
                ...state,
                tasks: state.tasks.map((task) =>
                    task.id === id ? { ...task, title: newTitle } : task
                )
            };
        }  

        case "title/set":
            if (typeof action.payload !== "string" || action.payload === state.appTitle) {
                return state;
            }

            return {
                ...state,
                appTitle: action.payload
            }

        case "abrir/modal": {
            const task = state.tasks.find((task) => task.id === action.payload);

            if (!task || task.completed) return state;

            return {
                ...state,
                setOpen: true,
                editingTaskId: task.id,
            };
        }

        case "cerrar/modal":
            return {
                ...state,
                setOpen: false,
                editingTaskId: null,
            };

        default:
            return state;
    }
}

// Selección para la vista: no despacha acciones ni modifica el estado.
export function getVisibleTasks(tasks, filter) {
    if (filter === "pending") {
        return tasks.filter((task) => !task.completed);
    }

    if (filter === "completed") {
        return tasks.filter((task) => task.completed);
    }

    return tasks;
}

// Única fuente de estado de la aplicación.
export const taskStore = createStore(taskReducer, initialState);

// Recordamos la referencia para no guardar al abrir ayuda o cambiar el filtro.
let previousTasks = initialState.tasks;

// Esta suscripción persiste datos; main.jsx registra otra para dibujar la vista.
taskStore.subscribe(() => {
    const state = taskStore.getState();

    if (state.tasks !== previousTasks) {
        saveTaskData(state);
        previousTasks = state.tasks;
    }
});

// Los componentes llaman a estas funciones sin construir acciones manualmente.
// dispatch entrega la acción al reducer y el store avisa si el estado cambia.
export const actions = {
    addTask(title) {
        taskStore.dispatch({
            type: "task/add",
            payload: title
        });
    },

    toggleTask(id) {
        taskStore.dispatch({
            type: "task/toggle",
            payload: id
        });
    },

    removeTask(id) {
        taskStore.dispatch({
            type: "task/remove",
            payload: id
        });
    },

    setFilter(filter) {
        taskStore.dispatch({
            type: "filter/set",
            payload: filter
        });
    },

    toggleHelp() {
        taskStore.dispatch({
            type: "help/toggle"
        });
    },

    editTask(id, title) {
        taskStore.dispatch({
            type: "task/edit",
            payload: { id, title }
        });
    },

    setAppTitle(title) {
        taskStore.dispatch({
            type: "title/set",
            payload: title
        });
    },

    openEditModal(id) {
        taskStore.dispatch({
            type: "abrir/modal",
            payload: id,
        });
    },

    closeEditModal() {
        taskStore.dispatch({
            type: "cerrar/modal",
        });
    },
};
