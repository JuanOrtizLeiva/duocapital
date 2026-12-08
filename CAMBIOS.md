# Rediseño de la portada (diciembre 2026)

- Estructura: el sitio público vive en `public/` (Netlify publica solo esa carpeta).
  `herramientas/armar.py` arma `public/index.html` desde `herramientas/plantilla.html`
  (sectores y clientes se editan en ese script). `marca/` guarda los logos oficiales.
- Formulario: envía a `https://contacto.duocapital.cl/enviar` (servicio en el servidor propio,
  carpeta /home/ops/duocapital-contacto), que reenvía a info@duocapital.cl por Microsoft 365.
- Chat con IA: retirado; guardado fuera del repositorio en /home/ops/duocapital-chat-pausado.
- Volver atrás: `git revert` del merge, o restaurar la etiqueta `respaldo-antes-rediseno-2026-12`.
  Copia completa en /home/ops/backups/duocapital-web/.
