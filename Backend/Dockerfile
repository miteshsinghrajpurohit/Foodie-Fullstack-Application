# 1️⃣ Lightweight Node image
FROM node:20-alpine

# 2️⃣ Set working directory
WORKDIR /app

# 3️⃣ Copy package files first (for caching)
COPY package*.json ./

# 4️⃣ Install only production dependencies
RUN npm install --production

# 5️⃣ Copy rest of the code
COPY . .

# 6️⃣ Expose backend port
EXPOSE 4000

# 7️⃣ Start backend (NO nodemon)
CMD ["node", "server.js"]
