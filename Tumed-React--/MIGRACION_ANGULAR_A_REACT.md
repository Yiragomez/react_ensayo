# Integración de funcionalidades Angular en TUMED React

## Proyecto base

Este proyecto conserva React + Vite como aplicación principal. No se copió Angular como una segunda aplicación ni se reemplazó la interfaz React.

## Funcionalidades complementarias incorporadas

Se agregó el módulo `src/components/ComplementosAngular.tsx`, disponible desde la opción **Funciones adicionales** del menú de cada rol:

- **Usuario:** lista personal de medicamentos, edición de cantidades, notas, eliminación, edición local del perfil y consulta de ofertas.
- **Farmacia:** alta de medicamentos en el catálogo, cambio de disponibilidad, eliminación de medicamentos y edición local de la información del perfil.
- **Administrador:** activación/desactivación local de farmacias y creación/eliminación de ofertas.
- Persistencia de los datos complementarios en `localStorage` bajo la clave `tumed_complementos_angular_v1`.

## Archivos añadidos/modificados en esta copia

- Añadido: `src/components/ComplementosAngular.tsx`.
- Modificado: `src/App.tsx` para abrir el módulo desde cada rol.
- Modificado: `src/components/comun/Sidebar.tsx` para agregar el acceso en el menú.
- Añadido: este documento.

El resto de los componentes, estilos, imágenes, datos, configuración y dependencias originales de React se conservaron.

## Ejecución

Requiere Node.js. Desde la carpeta del proyecto:

```bash
npm install
npm run dev
```

Para generar la versión de producción:

```bash
npm run build
```

## Alcance y consideraciones

- Los datos del módulo complementario se guardan en el navegador actual; todavía no existe una API/backend compartida entre usuarios o equipos.
- La activación de farmacias y la edición del perfil complementario son datos locales de demostración; no sustituyen un flujo real de aprobación ni una base de datos central.
- La versión Angular tiene autenticación y registro persistentes propios. El inicio de sesión de React conserva su mecanismo original de demostración; no se importaron contraseñas ni sesiones de Angular.
- No se trasladaron rutas, servicios ni componentes Angular literalmente: sus comportamientos compatibles se adaptaron a componentes React para evitar mantener dos frameworks dentro del proyecto final.
