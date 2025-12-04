FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --production

# Copy built files (you must run npm run build locally first)
COPY dist ./dist

# Expose port
EXPOSE 5000

# Start server
CMD ["node", "dist/server.js"]