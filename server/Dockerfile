FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (including devDependencies for development)
RUN npm ci

# Copy source code
COPY . .

# Expose port
EXPOSE 5000

# Start the application (command will be overridden by docker-compose)
CMD ["npm", "run", "dev"]
