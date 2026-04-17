FROM node:18-slim
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# This service lives on 3001
EXPOSE 3001
CMD ["node", "index.js"]