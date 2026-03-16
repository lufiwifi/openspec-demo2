## Why

当前 Todo API 是一个公开的接口，任何人都可以访问和修改所有数据。为了支持多用户场景和数据隔离，需要添加用户认证系统，确保每个用户只能访问自己的待办事项。

## What Changes

- 新增用户注册和登录接口
- 使用 JWT Token 进行身份验证
- 密码使用 bcrypt 加密存储
- 所有 Todo 接口需要认证才能访问
- 每个用户只能访问自己的待办事项数据

## Capabilities

### New Capabilities
- `user-auth`: 用户认证系统，包含注册、登录、JWT Token 验证
- `todo-ownership`: 待办事项所有权管理，实现用户数据隔离

### Modified Capabilities
- `todo-api`: 所有接口需要添加认证要求，返回数据只包含当前用户的内容

## Impact

- 新增 `/api/v1/auth/*` 接口
- 所有 `/api/v1/todos/*` 接口需要 `Authorization: Bearer <token>` 头
- 引入 JWT 和 bcrypt 依赖
- Todo 模型需要添加 userId 字段
