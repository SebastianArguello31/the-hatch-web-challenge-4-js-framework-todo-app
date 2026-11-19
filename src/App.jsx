import { createElement } from "./framework/mini-framework.js";
import { TaskForm } from "./components/TaskForm.jsx";
import { TaskList } from "./components/TaskList.jsx";
import { BotonAyuda } from "./components/BotonAyuda.jsx";
import { actions as taskActions, getVisibleTasks } from "./store/taskStore.js";
import { VentanaModal } from "./components/VentanaEditar.jsx";


// App distribuye datos y acciones. Los componentes no necesitan importar el store.
export function App({ state, actions }) {
    // Los contadores incluyen todas las tareas, independientemente del filtro.
    const total = state.tasks.length;

    const pending = state.tasks.filter((task) => {
        return !task.completed;
    }).length;

    // Filtrar cambia lo que se ve, sin eliminar tareas del estado.
    const visibleTasks = getVisibleTasks(state.tasks, state.filter);

    // onAdd, onToggle y onRemove son funciones que los hijos ejecutan al interactuar.
    // El select refleja state.filter y envía el nuevo valor mediante setFilter.
    return (
        <main className="todo-app">
            <header>
                <input
                    type="text"
                    aria-label="Cambiar titulo de la aplicación"
                    value={state.appTitle}
                    onInput={(event) => {
                        actions.setAppTitle(event.currentTarget.value);
                    }}
                />

                <h1>{state.appTitle}</h1>

                <BotonAyuda
                    showHelp={state.showHelp}
                    onToggle={actions.toggleHelp}
                />
            </header>

            <TaskForm onAdd={actions.addTask} />

            <section aria-labelledby="tasks-heading">
                <h2 id="tasks-heading">Lista de tareas</h2>

                <p aria-live="polite" aria-atomic="true">
                    Total: {total} · Pendientes: {pending}
                </p>

                <p>
                    <label htmlFor="task-filter">
                        Mostrar tareas:{" "}
                    </label>

                    <select
                        id="task-filter"
                        value={state.filter}
                        onChange={(event) => {
                            actions.setFilter(event.currentTarget.value);
                        }}
                    >
                        <option value="all">Todas</option>
                        <option value="pending">Pendientes</option>
                        <option value="completed">Completadas</option>
                    </select>
                </p>

                <TaskList
                    tasks={visibleTasks}
                    onToggle={actions.toggleTask}
                    onRemove={actions.removeTask}
                    onOpenEdit={taskActions.openEditModal}
                    emptyMessage="No hay tareas para mostrar."
                />
            </section>

            <VentanaModal
                isOpen={state.setOpen}
                task={state.tasks.find((item) => item.id === state.editingTaskId)}
                onSave={actions.editTask}
                onClose={taskActions.closeEditModal}
            />
        </main>
    );
}
