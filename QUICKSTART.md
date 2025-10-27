# 快速开始指南

这是一个快速开始指南，帮助你在 5 分钟内启动 n8n Tutorial Hub。

## 前提条件

- Node.js 18+ 已安装
- Git 已安装
- 一个文本编辑器（VS Code 推荐）

## 第一步：克隆并安装

```bash
# 克隆仓库（替换为你的仓库 URL）
git clone <your-repo-url>
cd project

# 安装依赖
npm install
```

## 第二步：设置环境变量

```bash
# 复制环境变量模板
cp .env.example .env.local

# 编辑 .env.local 文件
# 暂时可以使用占位符，稍后配置真实值
```

## 第三步：设置 Supabase（免费）

1. 访问 [supabase.com](https://supabase.com)
2. 创建新项目（等待 1-2 分钟）
3. 进入项目后，点击左侧菜单的 "SQL Editor"
4. 新建查询，复制粘贴 `supabase/schema.sql` 的全部内容
5. 点击 "Run" 执行
6. 可选：运行 `supabase/sample-data.sql` 添加示例文章

### 获取 Supabase 凭证

1. 点击左侧菜单的 ⚙️ "Project Settings"
2. 选择 "API"
3. 复制以下信息到 `.env.local`:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - anon public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - service_role key → `SUPABASE_SERVICE_ROLE_KEY` (点击 "Reveal" 查看)

## 第四步：设置认证重定向

1. 在 Supabase 中，进入 "Authentication" → "URL Configuration"
2. 添加以下 URL:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: `http://localhost:3000/auth/callback`

## 第五步：启动开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看你的网站！

## 测试功能

### 测试认证
1. 访问 `/login` 页面
2. 注册一个新账户
3. 检查邮箱的确认邮件（如果启用了邮件确认）
4. 登录后访问 `/dashboard`

### 查看示例文章
如果你运行了 `sample-data.sql`：
1. 访问首页
2. 点击任何文章卡片
3. 查看 markdown 渲染效果

### 测试付费墙
1. 访问任何标记为 premium 的文章
2. 未登录或未订阅时会看到付费墙

## Creem.io 设置（用于支付）

目前支付功能需要 Creem.io 配置，但你可以先跳过这一步进行开发：

1. 访问 [creem.io](https://creem.io) 注册
2. 获取 API 密钥
3. 更新 `.env.local` 中的 Creem 相关变量

**注意**: 不配置 Creem 的话，支付功能将无法工作，但网站其他功能都能正常使用。

## 常见问题

### Q: 网站打开但数据库连接失败？
A: 检查 `.env.local` 中的 Supabase 凭证是否正确。

### Q: 注册后无法登录？
A: 检查 Supabase 的邮件设置，或暂时禁用邮箱确认（Authentication → Providers → Email → Confirm email 取消勾选）

### Q: 页面显示空白？
A: 检查终端的错误信息，通常是环境变量未配置。

### Q: 如何添加文章？
A: 现在需要直接在 Supabase 的 Table Editor 中添加。后期可以开发管理后台。

## 下一步

- ✅ 添加更多示例文章
- ✅ 自定义网站名称和品牌
- ✅ 配置 Creem.io 启用支付
- ✅ 部署到 Vercel（参考 DEPLOYMENT.md）

## 需要帮助？

查看完整文档：
- `README.md` - 完整项目文档
- `DEPLOYMENT.md` - 部署指南
- `PROJECT_SUMMARY.md` - 项目总结

祝你使用愉快！🚀
