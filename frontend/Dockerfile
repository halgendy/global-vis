FROM node:22-slim
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# We must expose the host as 0.0.0.0 for Vite to be accessible outside the container
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]