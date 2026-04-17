FROM node:18-slim
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# This service (The UI) lives on 3003
EXPOSE 3003
CMD ["node", "index.js"]