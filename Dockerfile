
FROM node:22-bookworm-slim

WORKDIR /app

# Install tools required to compile better-sqlite3
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

# Copy dependency files
COPY package*.json ./

# Install application dependencies
RUN npm ci

# Copy application source code
COPY . .

# Create database directory
RUN mkdir -p data

EXPOSE 3000

CMD ["npm", "start"]
