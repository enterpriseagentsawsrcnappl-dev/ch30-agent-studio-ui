FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# The platform API (ch26) is a separate stack on host port 19026.
ENV API_PROXY_TARGET=http://host.docker.internal:19026
EXPOSE 19030

CMD ["npx", "vite", "preview", "--host", "0.0.0.0", "--port", "19030"]
