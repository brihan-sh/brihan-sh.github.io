# Static portfolio served by nginx running as a non-root user on port 8080.
FROM nginxinc/nginx-unprivileged:1.30.6-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

# Only the public site files are copied. When you add new files (for example
# an assets/ folder), list them here and allow them in .dockerignore.
COPY index.html styles.css main.js favicon.svg /usr/share/nginx/html/
COPY arquitectura/ /usr/share/nginx/html/arquitectura/
COPY proyectos/ /usr/share/nginx/html/proyectos/

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
