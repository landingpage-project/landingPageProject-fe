## Stage 1: Build
FROM node:20-alpine AS build

WORKDIR /app

# Add build-time argument
ARG VITE_BASE_URL
ARG VITE_SYSTEM_DOMAIN

# Add variable env
ENV VITE_BASE_URL=$VITE_BASE_URL
ENV VITE_SYSTEM_DOMAIN=$VITE_SYSTEM_DOMAIN

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the app
RUN npm run build

## Stage 2: Serve with nginx
FROM nginx:alpine

# Copy built app from build stage
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]