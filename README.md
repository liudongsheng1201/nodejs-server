# nodejs-server

### 这是一个基于 Express + Rollup 构建的NODEJS服务器

### 架构

经典三层架构

- 路由层 src\routers
- 服务层 src\services
- 数据层 src\dataAccessObject

### 项目主要功能

1. 用户管理
   登录（JWT + 图形验证码）
   用户增改查，启用停用
2. 文件上传
   本地存储引擎
   图片自动添加logo水印
   图片防盗链
3. 其他
   代码风格管理 prettierrc
   代码质量管理 eslint

**注意：rollup只负责打包，开发服务器是Express!!!**

#### 1. 创建数据库，并修改.env文件配置。

#### 2. 安装依赖

npm install

#### 3. 启动开发服务器（热重载）

npm run dev

#### 4. 浏览器访问 http://localhost:3000

#### 5. 测试 API：http://localhost:3000/api/test

当你看见如下页面并点击“测试API”按钮成功响应后，恭喜您，您已经成功启动了项目。
![alt text](public/static/images/success.png)

#### 6. 打包项目（开发环境）

npm run build

#### 7. 打包项目（生产环境）

npm run build:prod

#### 8. 运行打包后的项目

npm run serve

#### 9. 生产环境运行打包后的项目

npm run serve:prod
