# 1. Use the base image (The pre-made environment)
FROM node:18-slim

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy the "ingredients" list first
COPY package*.json ./

# 4. Install the libraries (Express and Axios)
RUN npm install

# 5. Copy your "Jay-as-Scrum-Master" code into the container
COPY . .

# 6. Open the port for the User Service
EXPOSE 3000

# 7. The command to run the app
CMD ["node", "index.js"]