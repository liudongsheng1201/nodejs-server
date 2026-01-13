# Node.js Server

### This is a Node.js server built with Express + Rollup

### Architecture

Classic three-tier architecture:

- Routing layer: src\routers
- Service layer: src\services
- Data access layer: src\dataAccessObject

### Main Project Features

1. User Management
   - Login (JWT + graphical captcha)
   - User CRUD operations, enable/disable
2. File Upload
   - Local storage engine
   - Automatic logo watermarking for images
   - Image hotlink protection
3. Other Features
   - Code style management with prettierrc
   - Code quality management with eslint

**Note: Rollup is only responsible for bundling, the development server is Express!!!**

#### 1. Create database and modify configuration in .env file

#### 2. Install dependencies

npm install

#### 3. Start development server (hot reload)

npm run dev

#### 4. Access via browser: http://localhost:3000

#### 5. Test API: http://localhost:3000/api/test

When you see the following page and successfully get a response after clicking the "Test API" button, congratulations, you have successfully started the project.
![alt text](public/static/images/success.png)

#### 6. Build project (development environment)

npm run build

#### 7. Build project (production environment)

npm run build:prod

#### 8. Run the built project

npm run serve

#### 9. Run the built project in production environment

npm run serve:prod
