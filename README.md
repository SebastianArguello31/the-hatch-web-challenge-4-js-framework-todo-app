# Mis tareas

Aplicación de tareas construida con un framework JavaScript propio.
Permite agregar tareas, marcarlas como completadas o pendientes, eliminarlas y consultar los contadores. Incluye filtros y persistencia local.

## Requisitos e instalación

Para reproducir el entorno de la guía puedes usar Node.js 22.12 o posterior dentro de la rama 22, con npm. Desde la raíz del repositorio:

```powershell
npm ci
npm run dev
```

Abre la dirección que muestre Vite. `npm ci` utiliza el `package-lock.json` incluido en el proyecto.

## Uso

Escribe un título y pulsa Enter o Agregar. Marca o desmarca la casilla para cambiar el estado de una tarea.
El botón Eliminar actúa sobre su propia fila.

El selector permite ver Todas, Pendientes o Completadas. Los contadores siempre describen la lista completa. 
Al recargar la misma dirección se recuperan las tareas y la aplicación vuelve al filtro Todas, con la ayuda oculta.

Mostrar ayuda y Ocultar ayuda alternan las instrucciones mediante el componente `BotonAyuda`. Una lista visible vacía muestra siempre «No hay tareas para mostrar.», independientemente del filtro.

El formulario recorta espacios al principio y al final. `required` avisa si el campo está vacío; si contiene únicamente espacios, no agrega la tarea y no muestra un error personalizado. Tras agregar, limpia el campo y devuelve el foco.
 
## Tecnologías

JavaScript con módulos ES, JSX, HTML, CSS y `localStorage`.
Vite transforma JSX en llamadas a `createElement` del framework local.

## Estructura

```text
index.html                       Contenedor y entrada de la aplicación
src/main.jsx                     Montaje inicial y suscripción a la vista
src/App.jsx                      Composición, filtros y contadores
src/components/TaskForm.jsx      Entrada, validación y envío
src/components/TaskList.jsx      Lista visible y mensajes de lista vacía
src/components/TaskItem.jsx      Casilla y eliminación de una tarea
src/components/BotonAyuda.jsx    Botón e instrucciones de uso
src/store/taskStore.js           Reducer, acciones, filtros y store
src/store/taskStorage.js         Lectura y escritura de las tareas
src/framework/mini-framework.js  Copia distribuible del framework
src/styles.css                   Estilos y adaptación a pantallas estrechas
tests/taskStore.test.js          Pruebas del reducer y su integración con el store
vite.config.js                  Transformación de JSX con createElement
```

## Gestión de estado

Cada tarea tiene `id`, `title` y `completed`. Los componentes comunican las operaciones mediante acciones. El reducer calcula el siguiente estado, el store avisa a la vista y el framework actualiza el DOM.

El `id` identifica a cada tarea aunque dos compartan título. La vista calcula los contadores desde el array completo y entrega a la lista solo
las filas del filtro seleccionado.

### Flujo de la aplicación

1. `main.jsx` obtiene el contenedor, registra `updateView` y realiza el primer renderizado.
2. `App` recibe `state` y `actions`, calcula contadores y selecciona las tareas visibles.
3. Los componentes llaman a sus callbacks: `onAdd`, `onToggle`, `onRemove` o `onToggle` de la ayuda.
4. `actions` convierte esas llamadas en objetos con `type` y, cuando corresponde, `payload`.
5. `taskReducer` devuelve el siguiente estado sin modificar el anterior.
6. El store avisa a sus suscriptores: uno guarda las tareas si cambió su array y otro actualiza la vista.

`subscribe` no ejecuta el primer renderizado; por eso `main.jsx` llama también a `updateView()`.

### Estado y acciones

El estado contiene `tasks`, `nextTaskId`, `filter` y `showHelp`.

| Acción | Payload | Efecto |
| --- | --- | --- |
| `task/add` | Título | Recorta espacios, agrega una tarea y avanza el id. |
| `task/toggle` | Id | Alterna `completed` de la tarea. |
| `task/remove` | Id | Excluye la tarea del array. |
| `filter/set` | `all`, `pending` o `completed` | Cambia las tareas visibles. |
| `help/toggle` | No requiere | Alterna la ayuda. |

Un título inválido, un filtro inválido o sin cambios y una acción desconocida conservan la referencia del estado. En cambio, completar o eliminar un id inexistente crea un estado y un array nuevos, aunque su contenido no cambie. Eso genera una notificación y un intento de guardado. Los componentes envían ids de tareas existentes.

## Integración del framework

- Proyecto de origen: `the-hatch-web-challenge-4-build-your-own-js-framework`.
- Archivo original: `src/mini-framework.js`.
- Copia local: `src/framework/mini-framework.js`.

La aplicación importa `createElement`, `render` y `createStore` desde la copia local. Para actualizarla, valida primero la revisión del repositorio del framework, copia su archivo distribuible y vuelve a ejecutar las pruebas.

La actualización es manual: no existe un enlace automático entre repositorios. Para comparar los archivos puedes utilizar `Get-FileHash` en PowerShell; no se mantiene un hash fijo en esta guía porque también cambia al editar comentarios.

El framework compara los hijos por posición y no utiliza `key` para reconciliar. El id de una tarea identifica las acciones de negocio; `data-task-id` permite inspeccionar su fila, pero no conserva su identidad al reordenar el DOM.

Cada archivo JSX importa `createElement`. Vite transforma JSX utilizando `runtime: "classic"` y `pragma: "createElement"`, tanto en Oxc como en el análisis de dependencias. La raíz contiene `index.html` y la compilación se genera en `dist`.

## Pruebas y compilación

```powershell
npm test
npm run build
npm run preview
```

`npm test` comprueba las reglas de tareas, los filtros y las notificaciones del store. En la dirección de vista previa, comprueba también el envío con Enter, la navegación por teclado y la recuperación de tareas al recargar.

### Estado de las pruebas tras la simplificación

En la ejecución del 8 de noviembre de 2026 pasaron **5 de 7 pruebas**. Fallaron:

- `acciones sin efecto conservan la referencia al estado`.
- `el store integrado notifica cambios reales y permite cancelar la suscripción`.

Ambas esperan que un id inexistente conserve el estado sin notificar. El reducer simplificado crea un estado nuevo para esas operaciones. Sigue pendiente decidir entre restaurar esa comprobación o adaptar las expectativas al comportamiento documentado. Esta actualización de documentación no cambia código ni pruebas.

La suite de Node no prueba el DOM ni la persistencia real del navegador. Para la comprobación manual:

1. Agrega dos tareas con el mismo título y opera sobre ellas por separado.
2. Completa, desmarca y elimina tareas; prueba los tres filtros y sus contadores.
3. Abre y cierra la ayuda; comprueba que el texto en edición se conserva.
4. Recarga: las tareas deben mantenerse, el filtro volver a Todas y la ayuda quedar oculta.
5. Verifica el envío por Enter y el uso de los controles con teclado.

## Persistencia y límites

Las tareas y el próximo identificador se guardan bajo la clave `ch4.todo.v1` del navegador. Los datos pertenecen al origen de la página y al perfil del navegador. Una dirección con otro puerto utiliza otro almacenamiento.

Una recarga restablece la ayuda y el filtro. Si el navegador impide guardar, la aplicación permite continuar en memoria y registra la incidencia en consola.

`taskStorage.js` valida el objeto recuperado, los tipos de cada tarea, los ids únicos y que `nextTaskId` sea mayor que todos ellos. Si el JSON está dañado o los datos no son válidos, inicia con una lista vacía y avisa en consola. Si no hay datos guardados, inicia vacía sin aviso.

Solo se guardan `tasks` y `nextTaskId`. El store compara la referencia del array para evitar escrituras al cambiar el filtro o abrir la ayuda. El campo del formulario conserva su texto en el DOM hasta enviarlo; no forma parte del estado persistido.

La aplicación está pensada para uso individual en un navegador. Una posible mejora futura es sincronizar los cambios entre pestañas abiertas.
