# Colmillos y Garras · Peluquería canina en Valdemorillo

**▶ [Prueba la demo](https://jbarrenodev.github.io/proyectos/colmillos-y-garras/)**: entra al panel sin contraseña y edita el blog tú mismo.

Web de **Colmillos y Garras** con un **blog que la propia peluquería edita** desde un panel privado, sin tocar código.

- **Web pública**: HTML, CSS y JavaScript sin frameworks, publicada gratis en **GitHub Pages**.
- **Blog dinámico**: las entradas se leen de una base de datos **PostgreSQL en Supabase**.
- **Panel privado** (`/admin/`): login con correo y contraseña (**Supabase Auth**) y **CRUD** completo de entradas: crear, listar, editar (con hasta dos fotos) y borrar. Hay borradores que no salen en la web.
- **Fotos** en **Supabase Storage**. Se reducen en el navegador antes de subirlas, así una foto del móvil de 6 MB se queda en unos cientos de KB.
- **Modo demo** para enseñarlo en un portfolio: cualquiera entra al panel sin contraseña y edita el blog. Los cambios solo se guardan en su navegador, así que nadie puede estropear nada.

Coste: **0 €**. Solo se paga el dominio, si se quiere uno propio.

> Este proyecto nació como práctica de clase con **PHP + MariaDB + Docker** (MVC, sesiones, CSRF, `password_hash`). Esta versión lleva la misma funcionalidad a un caso real con hosting gratuito: la lógica de permisos que antes estaba en el controlador PHP ahora la hacen las **políticas Row Level Security** de PostgreSQL.

## Estructura

```
├── index.html               # web pública
├── admin/index.html         # panel privado (una sola página, rutas con #)
├── css/estilos.css          # estilos de la web
├── css/panel.css            # estilos del panel
├── js/
│   ├── config.js            # modo (supabase / demo) y claves públicas de Supabase
│   ├── datos.js             # capa de datos: Supabase o localStorage (demo), con la misma interfaz
│   ├── blog.js              # pinta el blog en la web pública
│   ├── admin.js             # login, listado, formulario, borrado, cierre por inactividad
│   ├── comun.js             # escape HTML, fechas, enlaces de WhatsApp, reducción de fotos
│   ├── semilla.js           # entradas iniciales
│   └── web.js               # menú, antes/después, visor de fotos, copiar teléfono
├── img/                     # fotos y logos
├── supabase/schema.sql      # tablas, políticas RLS, bucket de fotos y datos iniciales
└── .github/workflows/
    └── mantener-supabase.yml  # consulta diaria para que Supabase no pause el proyecto
```

## Seguridad

- La **anon key** de Supabase es pública a propósito (va en el navegador). Lo que protege los datos son las políticas RLS:
  - cualquiera puede **leer** las entradas publicadas;
  - solo los usuarios de la tabla `administradores` pueden leer borradores, **crear, editar y borrar**, y subir o borrar fotos.
- Todo el texto se escapa antes de meterlo en el HTML (contra XSS).
- Las fotos se validan por tipo (JPG, PNG o WEBP) y el bucket solo acepta imágenes de hasta 5 MB.
- La sesión se cierra sola tras 30 minutos sin actividad.

## Puesta en marcha

### 1. Supabase (gratis)

1. Crea una cuenta en [supabase.com](https://supabase.com) y un proyecto nuevo (región: Europa).
2. **SQL Editor** → pega `supabase/schema.sql` entero → **Run**.
3. **Authentication → Sign In / Providers**: desactiva *Allow new users to sign up*, para que nadie pueda crearse una cuenta.
4. **Authentication → Users → Add user**: crea la cuenta de la peluquería (correo + contraseña, con *Auto Confirm User*).
5. En el **SQL Editor**, dale permiso de edición (cambia el correo):
   ```sql
   insert into public.administradores (user_id, nombre)
   select id, 'Gema' from auth.users where email = 'CORREO_DE_LA_PELU@ejemplo.com';
   ```
6. **Project Settings → API**: copia la *Project URL* y la *anon public key* en `js/config.js`.

### 2. GitHub Pages

1. Sube el repositorio a GitHub.
2. **Settings → Pages**: *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
3. Para que Supabase no se pause, en **Settings → Secrets and variables → Actions → Variables** crea `SUPABASE_URL` y `SUPABASE_ANON_KEY`. La tarea `mantener-supabase.yml` hará una consulta al día.

> GitHub desactiva las tareas programadas de un repositorio público si pasa 60 días sin cambios. Si te llega un correo avisándolo, entra en **Actions** y vuelve a activarla.

### 3. Dominio propio (opcional)

Compra el dominio (un `.es` cuesta unos 8 € al año), ponlo en **Settings → Pages → Custom domain** y crea en tu proveedor los registros DNS que indica GitHub. Marca **Enforce HTTPS**.

## Versión de portfolio (modo demo)

En `js/config.js` pon `modo: 'demo'`. No hace falta Supabase: el panel se abre sin contraseña, la web muestra una cinta que invita a probarlo y hay un botón **Restablecer demo**.

## Probar en local

Cualquier servidor estático vale, por ejemplo:

```bash
python -m http.server 8080
```

y abre <http://localhost:8080> y <http://localhost:8080/admin/>.

---

Hecho por **Julián Barreno López**.
