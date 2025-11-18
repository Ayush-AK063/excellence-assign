# 1. Base image
FROM node:18-alpine AS builder

# Create directory inside container
WORKDIR /app

# Copy package files & install deps first (build caching)
COPY package.json package-lock.json ./
RUN npm install

# Copy the rest of the frontend project
COPY . .

# Build Next.js app
RUN npm run build



# 2. Production image (small + faster)
FROM node:18-alpine AS runner
WORKDIR /app

# Set Next.js runtime mode
ENV NODE_ENV=production

# Allow Next.js to know it runs in Docker
ENV NEXT_TELEMETRY_DISABLED=1

# Copy build output from builder
COPY --from=builder /app ./

# Expose port
EXPOSE 3000

# Start the Next.js production server
CMD ["npm", "start"]
