# 汽配研发项目管理系统（APQP-PMS）

汽车零配件研发与试制项目全流程管理系统，参考 APQP 流程，覆盖 **G0 立项 → G1 设计评审 → G2 样件试制 → G3 工艺验证 → G4 量产爬坡 → G5 量产移交**。

- 功能清单：[docs/01-功能清单.md](docs/01-功能清单.md)
- 实施方案：[docs/02-实施方案.md](docs/02-实施方案.md)

## 技术栈

| 层 | 技术 |
|---|---|
| 前端 | Vue 3 + Vite + TypeScript + Element Plus + Pinia |
| 后端 | Spring Boot 3.3（Java 17 语法，JDK 17/21 均可运行）+ Spring Security + JWT + MyBatis-Plus |
| 数据库 | MySQL 8.0 |

## 目录结构

```
apqp-pms/
├── docs/        功能清单、实施方案
├── backend/     Spring Boot 后端（IDEA 打开此目录）
│   └── src/main/resources/
│       ├── application.yml     配置（数据库账号密码在这里改）
│       └── db/schema.sql, data.sql   建表与初始化数据（启动时自动执行）
└── frontend/    Vue3 前端
```

## 本地运行（Windows）

### 1. 准备数据库

只需要 MySQL 服务处于启动状态即可。**数据库 `apqp_pms`、表和初始数据会在后端启动时自动创建**，不需要手动执行 SQL。

> 如想手动建库：在 Navicat 中新建数据库 `apqp_pms`（字符集 utf8mb4），再依次执行 `backend/src/main/resources/db/schema.sql` 和 `data.sql`。

### 2. 启动后端

1. 打开 `backend/src/main/resources/application.yml`，把数据库账号密码改成你本机的：
   ```yaml
   username: ${DB_USER:root}      # 冒号后面的 root 改成你的账号
   password: ${DB_PASSWORD:root}  # 冒号后面的 root 改成你的密码
   ```
2. IDEA → `File → Open` → 选择 `E:\Projects\apqp-pms\backend`，等待 Maven 依赖下载完成。
   - Project SDK 选 JDK 21（`File → Project Structure → Project`），Language level 选 17。
3. 运行 `com.apqp.pms.PmsApplication`，控制台出现 `Started PmsApplication` 即成功，端口 8080。

命令行方式：
```bat
cd E:\Projects\apqp-pms\backend
mvn spring-boot:run
```

> Maven 下载慢：在 `C:\Users\<你>\.m2\settings.xml` 配置阿里云镜像：
> ```xml
> <settings><mirrors><mirror>
>   <id>aliyun</id><mirrorOf>*</mirrorOf>
>   <url>https://maven.aliyun.com/repository/public</url>
> </mirror></mirrors></settings>
> ```

### 3. 启动前端

```bat
cd E:\Projects\apqp-pms\frontend
npm install
npm run dev
```

浏览器访问 **http://localhost:5173**（`/api` 请求会自动代理到后端 8080）。

> npm 下载慢可先执行：`npm config set registry https://registry.npmmirror.com`

### 4. 演示账号（密码均为 `123456`）

| 账号 | 姓名 | 角色 | 可见导航 |
|---|---|---|---|
| admin | 系统管理员 | 系统管理员 | 全部菜单（含基础数据、系统管理） |
| pm01 | 张伟 | 项目经理 | 工作台、看板、项目管理（列表/立项）、审批、交付物、阶段门评审、问题、预警 |
| member01 / member02 | 李娜 / 陈刚 | 项目成员 | 工作台、看板、项目列表、交付物、问题、预警 |
| approver01 | 王强 | 审批人 | 工作台、看板、项目列表、审批、交付物、阶段门评审、问题 |
| manager01 | 赵明 | 管理层 | 工作台、看板、项目列表、审批、阶段门评审、问题、预警 |

## 当前进度

- [x] 功能清单与实施方案
- [x] 真实登录：数据库账号 + BCrypt 密码校验 + JWT，登录日志，修改密码
- [x] 按角色加载导航菜单（菜单与角色权限存在数据库 `sys_menu` / `sys_role_menu`）
- [x] 主界面框架：侧边导航、面包屑、用户下拉、工作台、个人中心、403/404
- [x] 页面级权限：访问无权限页面跳转 403；后端接口未登录返回 401
- [ ] 按导航栏逐个开发业务模块（当前为“开发中”占位页，展示规划功能）

## 接口

- 接口文档（Swagger）：http://localhost:8080/swagger-ui.html
- `POST /api/auth/login` 登录 `{username, password}` → `{token}`
- `GET  /api/auth/info` 当前用户 + 角色 + 菜单树（需 `Authorization: Bearer <token>`）
- `POST /api/auth/password` 修改密码
- `POST /api/auth/logout` 退出
