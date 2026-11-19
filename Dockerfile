FROM nginx:alpine

# Serve the existing static frontend from the Nginx document root.
COPY src/ /usr/share/nginx/html/

# Use the project's Nginx configuration.
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
