// Vite lee este archivo al iniciar el servidor de desarrollo o compilar la app.
// defineConfig ayuda a describir su configuración; no forma parte del framework.
import { defineConfig } from "vite";

// El navegador no ejecuta JSX directamente: Vite lo convierte a JavaScript.
// classic utiliza llamadas a una función; pragma elige nuestra createElement.
// Por ejemplo, <h1>Hola</h1> se convierte en createElement("h1", null, "Hola").
// Cada archivo JSX debe importar createElement desde nuestro framework.
const jsx = { runtime: "classic", pragma: "createElement" };

export default defineConfig({
    // Oxc transforma el código JSX de la aplicación durante desarrollo y compilación.
    oxc: { jsx },

    // El análisis de dependencias durante el desarrollo usa la misma regla JSX.
    // Compartir jsx mantiene ambos pasos configurados para nuestro framework.
    optimizeDeps: {
        rolldownOptions: { transform: { jsx } }
    }
});

// Sin root personalizado, Vite busca index.html en la raíz del proyecto.
// Sin build.outDir personalizado, la compilación utiliza la carpeta dist.
