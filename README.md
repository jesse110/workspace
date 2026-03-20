# 图书商城支付系统（Vue 3 + Spring Boot + MySQL）

一个“可直接演示/验收”的图书商城：图书浏览 → 加入购物车 → 下单 → 选择 **微信/支付宝/网银** → 展示 **二维码** → 进入 **模拟收银台** → 支付成功回调 → 订单变更为已支付。

## 一键启动（推荐：Docker Compose）

在项目根目录执行：

```bash
docker compose up --build
```

- 前端（Nginx + SPA）：`http://localhost:8080`
- 后端 API（直连调试用）：`http://localhost:8081`
- Swagger UI（后端）：`http://localhost:8081/swagger-ui`
- OpenAPI（后端）：`http://localhost:8081/api-docs`

数据库会由 Flyway 自动迁移并注入种子图书数据。

## 本地开发

- **前端本地 dev**：

```bash
cd frontend
npm install
npm run dev
```

然后访问 `http://localhost:5173`（已通过 Vite proxy 转发 `/api/*` 到后端）。

- **后端本地运行**：推荐直接用 compose（本机未必安装 Maven）。

## 测试

- **后端（JUnit + MockMvc）**：`backend/src/test` 下已包含下单→发起支付→模拟回调→订单已支付的集成用例（H2）。
- **前端 E2E（Playwright）**：

```bash
cd frontend
npm run test:e2e
```

首次运行可能需要安装浏览器：`npx playwright install`。

