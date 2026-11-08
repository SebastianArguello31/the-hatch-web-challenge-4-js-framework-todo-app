// La clave identifica el formato de esta aplicación dentro del almacenamiento del sitio.
const STORAGE_KEY = "ch4.todo.v1";

// Devuelve datos iniciales nuevos para cuando no existe un guardado utilizable.
function emptyTaskData() {
    return { tasks: [], nextTaskId: 1 };
}

// JSON válido no garantiza datos válidos: verificamos estructura y tipos antes
// de entregarlos al store, para que pueda recorrer las tareas con seguridad.
function isValidTaskData(data) {
    if (
        data === null ||
        typeof data !== "object" ||
        !Array.isArray(data.tasks) ||
        !Number.isSafeInteger(data.nextTaskId) ||
        data.nextTaskId < 1
    ) {
        return false;
    }

    // Los ids deben ser únicos para que completar o eliminar afecte una sola tarea.
    // nextTaskId debe superar todos los ids recuperados para evitar colisiones.
    const ids = new Set();

    for (const task of data.tasks) {
        if (
            task === null ||
            typeof task !== "object" ||
            !Number.isSafeInteger(task.id) ||
            task.id < 1 ||
            task.id >= data.nextTaskId ||
            ids.has(task.id) ||
            typeof task.title !== "string" ||
            task.title.trim() === "" ||
            typeof task.completed !== "boolean"
        ) {
            return false;
        }

        ids.add(task.id);
    }

    return true;
}

// Al iniciar se valida el contenido guardado. Si está dañado o no hay navegador, se parte de una lista vacía.
export function loadTaskData() {
    if (typeof window === "undefined") {
        return emptyTaskData();
    }

    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);

        if (raw === null) {
            return emptyTaskData();
        }

        // localStorage guarda texto; JSON.parse reconstruye el objeto de datos.
        const data = JSON.parse(raw);

        if (!isValidTaskData(data)) {
            console.warn("Los datos guardados del TODO tienen un formato inválido.");
            return emptyTaskData();
        }

        return {
            tasks: data.tasks,
            nextTaskId: data.nextTaskId
        };
    } catch (error) {
        // Captura tanto JSON dañado como errores al acceder al almacenamiento.
        console.warn("No se pudieron recuperar las tareas guardadas.", error);
        return emptyTaskData();
    }
}

// Guardar el próximo id junto a las tareas permite continuar la numeración incluso después de vaciar la lista.
// Solo se guardan tareas y su próximo id; filtro y ayuda quedan fuera.
export function saveTaskData({ tasks, nextTaskId }) {
    if (typeof window === "undefined") {
        return;
    }

    try {
        // Convertimos a texto para escribir una única entrada en localStorage.
        const raw = JSON.stringify({ tasks, nextTaskId });
        window.localStorage.setItem(STORAGE_KEY, raw);
    } catch (error) {
        console.warn("Las tareas siguen en memoria, pero no se pudieron guardar.", error);
    }
}
