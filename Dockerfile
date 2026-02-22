FROM nginx:alpine

# Copy application files
COPY index.html /usr/share/nginx/html/
COPY index.js /usr/share/nginx/html/
COPY barcode.js /usr/share/nginx/html/
COPY styles.css /usr/share/nginx/html/

# Custom nginx config for SPA
RUN echo 'server { \
    listen 8080; \
    root /usr/share/nginx/html; \
    index index.html; \
    location / { \
        try_files $uri $uri/ /index.html; \
    } \
    gzip on; \
    gzip_types text/plain text/css application/javascript; \
}' > /etc/nginx/conf.d/default.conf

# Non-root user setup
RUN chown -R nginx:nginx /usr/share/nginx/html && \
    chown -R nginx:nginx /var/cache/nginx && \
    chown -R nginx:nginx /var/log/nginx && \
    touch /var/run/nginx.pid && \
    chown -R nginx:nginx /var/run/nginx.pid

USER nginx

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]

