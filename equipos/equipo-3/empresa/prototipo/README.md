# Prototipo: diagnóstico y monitoreo de energía reactiva

La documentación técnica está en [docs/](docs/README.md).

| Carpeta | Qué tiene |
| --- | --- |
| `app/` | App Next.js: pantallas, API y el motor de cálculo (`src/lib/energia`) |
| `supabase/` | Esquema de la base de datos (`migrations/`) y datos semilla (`seed.sql`) |
| `simulador/` | Simulador del medidor, sin dependencias |

## Cómo se pone a funcionar

### 1. Supabase
1. Crear un proyecto en [supabase.com](https://supabase.com).
2. En **SQL Editor**, correr en orden `supabase/migrations/0001_esquema.sql`, `0002_el_80_paga_todo.sql`, `0003_permisos.sql` y por último `supabase/seed.sql`. Si la base ya estaba creada, correr solo las migraciones que falten.
3. En **Authentication → Sign In / Providers → Email**, desactivar "Confirm email" para la demo.
4. En **Project Settings → API Keys**, copiar la URL del proyecto (solo `https://xxxx.supabase.co`, sin `/rest/v1/`), la clave publishable y la secret.

### 2. App
```powershell
cd app
copy .env.example .env.local   # y pegar ahí las claves de Supabase
npm install
npm run dev                    # http://localhost:3000
npm test                       # casos de prueba del motor
```

### 3. Vercel
- **Root Directory:** `equipos/equipo-3/empresa/prototipo/app`.
- **Environment Variables:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY`.

### 4. Simulador
Cuando el ingeniero aprueba un diagnóstico, la app muestra **una sola vez** el token del dispositivo.
```powershell
cd simulador
copy .env.example .env         # y pegar el token
npm run precargar              # llena el mes y sigue en vivo
```
En la consola del simulador: `degradar`, `falla`, `sobre`, `reparar`, `estado`, `salir`.

### 5. Roles de la demo
Quien se registra queda como `cliente`. Para volver ingeniero a un usuario, en el SQL Editor:
```sql
update perfiles set rol = 'ingeniero' where id = (select id from auth.users where email = 'correo@ejemplo.com');
```

## Pantallas (para diseño)
La guía completa para diseño está en [docs/guia-diseno.md](docs/guia-diseno.md).

Son funcionales y sin estilos: HTML semántico listo para diseñar. La lógica está en `src/lib/acciones` y `src/lib/servidor`; el diseño solo toca `src/app` y `src/componentes`.

| Ruta | Quién | Qué tiene |
| --- | --- | --- |
| `/` | Todos | Landing de FactorUno (diseño de Laura, repo `landing_page_energy`, rama `landing-diagnostico`) |
| `/diagnostico`, `/resultado` | Todos | Diagnóstico con 5 facturas y su resultado, calculado en el navegador con el mismo motor |
| `/ingresar` | Todos | Ingreso con Supabase: el cliente va a `/tablero`, el equipo a `/equipo` |
| `/registro` | Todos | Crea la cuenta, la empresa y la planta, guarda las facturas del diagnóstico, calcula la estimación y pide la visita (`acciones/portal.ts`) |
| `/tablero` | Cliente | Tablero del diseño de Laura con los datos reales del cliente; las lecturas son de ejemplo hasta tener contrato |
| `/cliente` | Cliente | Registro de la empresa y su primer sitio; lista de sitios |
| `/equipo` | Ingeniero | Bandeja de sitios, primero los que esperan una acción |
| `/sitios/[id]` | Ambos | Facturas → estimación → visita → propuesta del plan → aprobación. Cada rol ve sus acciones. El banco estimado solo lo ve el ingeniero |
| `/sitios/[id]/tablero` | Ambos | FP en vivo, pasos del banco, alertas, última hora y cumplimiento del mes. Falta la gráfica: los datos están en `lecturas` dentro de `EnVivo.tsx` |
| `/sitios/[id]/cuenta` | Ambos | Estado de cuenta mes a mes; el ingeniero registra la factura del mes |

Los formularios usan `Formulario` y `Campo` (`src/componentes/Formulario.tsx`), que muestran el error o la confirmación de cada acción. Para la demo, un sitio sin facturas tiene el botón **Cargar 12 facturas de ejemplo**.

## Qué es real y qué es simulado
Ver [docs/arquitectura.md, sección 8](docs/arquitectura.md#8-qué-es-real-y-qué-es-simulado-en-la-demo).
