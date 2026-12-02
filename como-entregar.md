# Cómo entregar

**Fecha límite: jueves 3 de diciembre, 4:00 p. m.** A esa hora todo queda congelado y subido a este repositorio. El tanque de pensamiento debe tener acceso a todo. El equipo que no entregue a tiempo **pierde el 10 % de su nota**.

## Reglas de la entrega

- **Sube una sola persona por equipo.** No todos manejan Git. Pónganse de acuerdo desde hoy sobre quién es.
- Cada producto o servicio trae un **video de respaldo** del prototipo, de máximo 90 segundos, por si la demostración en vivo no conecta.
- En el **pitch previo del jueves a las 12:00 m.** cada equipo hace una **subida de prueba**. Si algo falla ahí, todavía hay tiempo de arreglarlo.

## Qué va en su carpeta

```text
equipos/equipo-N/
  README.md        integrantes, carrera, quién hizo qué y consumo de tokens
  ciudadano/
    idea.md        la ficha del producto o servicio
    pitch.pdf      o pitch.html
    prototipo/     el código, o un enlace en prototipo.md
    evidencia.md   con quién hablaron, con quién probaron y qué cambiaron
    costeo.md      o costeo.xlsx
  empresa/         la misma estructura
```

Todo en Markdown, con la fuente en cada dato y «no lo encontré» cuando falta.

## Pasos con Git, uno por uno

Los comandos se escriben en una terminal, **dentro de la carpeta del repositorio**. Reemplacen `N` por el número de su equipo.

1. **Descargar el repositorio** (solo la primera vez). El repositorio es privado: tienen que haber aceptado la invitación que les llega al correo de su cuenta de GitHub.

   ```bash
   git clone https://github.com/Diegojbt/tanque-hackathon-energia.git
   cd tanque-hackathon-energia
   ```

2. **Traer lo último** antes de empezar a subir:

   ```bash
   git pull --no-rebase --no-edit
   ```

3. **Copiar su trabajo** a `equipos/equipo-N/ciudadano/` y `equipos/equipo-N/empresa/`.

4. **Ver qué cambió:**

   ```bash
   git status
   ```

5. **Preparar todo para subir:**

   ```bash
   git add equipos/equipo-N
   ```

6. **Guardar con un mensaje:**

   ```bash
   git commit -m "equipo N: entrega"
   ```

7. **Subir:**

   ```bash
   git push
   ```

8. **Comprobar:** abran el repositorio en el navegador y vean que sus archivos están en `equipos/equipo-N/`. Si no los ven, no está entregado.

Pueden subir varias veces antes de las 4:00 p. m. La última subida antes de esa hora es la que cuenta.

## Si Git falla

Dos veces que falle el mismo comando, no insistan. Hagan esto:

1. Compriman su carpeta `equipo-N` en un archivo `.zip`.
2. **Entréguenselo a Samuel antes de las 4:00 p. m.** (memoria USB, AirDrop o el medio que él indique).
3. Samuel lo sube y deja constancia de la hora.

Errores comunes:

- `fatal: not a git repository`: no están dentro de la carpeta del repositorio. Usen `cd` para entrar.
- `Authentication failed` o `Permission denied`: no tienen acceso al repositorio o no iniciaron sesión. Avisen a Samuel.
- `rejected` al hacer `git push`: otro equipo subió antes. Corran `git pull --no-rebase --no-edit` y luego `git push` otra vez.

## Penalidad

Quien entrega después de las 4:00 p. m. o no entrega pierde el **10 % de la nota del equipo**. Si Git falló pero Samuel recibió el `.zip` a tiempo, no hay penalidad.
