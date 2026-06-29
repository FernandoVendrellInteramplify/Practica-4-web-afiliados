# Los Mejores Monitores

Aplicación web desarrollada con **Next.js** para consultar, comparar y analizar monitores. Incluye un panel de administración para gestionar el contenido y un sistema de autenticación con distintos roles de usuario.

## Tecnologías

- Next.js
- React
- TypeScript
- Tailwind CSS
- SQLite (better-sqlite3)
- NextAuth
- Lucide React

## Funcionalidades

- Catálogo de monitores.
- Página de detalle con especificaciones y análisis.
- Sistema de reviews.
- Carrusel de productos destacados.
- Gestión de marcas, monitores, reviews y usuarios.
- Roles de **Administrador** y **Editor**.
- Enlaces de afiliación a Amazon.

## Instalación

```bash
pnpm install
pnpm dev
```

La aplicación estará disponible en:

```
http://localhost:3000
```

## Usuario administrador

Si la base de datos se inicializa mediante la seed, se crea un usuario administrador por defecto:

- **Email:** `admin@example.com`
- **Contraseña:** `admin123`

## Autor

Proyecto desarrollado como aplicación de gestión y comparador de monitores con fines educativos.
Recomendado crear un nuevo usuario administrador y borrar el creado por defecto.