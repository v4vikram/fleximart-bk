# 1️⃣ Create root project folder
mkdir ecommerce-api && cd ecommerce-api

# 2️⃣ Initialize Node project
npm init -y

# 3️⃣ Create folders
mkdir -p src/{config,routes,controllers,models,middleware,services,utils,docs} tests

# 4️⃣ Create files
touch src/app.js \
src/config/db.js \
src/routes/products.js \
src/controllers/productsController.js \
src/utils/logger.js \
src/docs/openapi.yaml \
.env \
.gitignore \
README.md
