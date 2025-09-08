# 李东澳个人简历网站

[![Deploy on Deno Deploy](https://deno.com/deno-deploy-button.svg)](https://dash.deno.com/new?url=https://github.com/your-username/your-repo-name/blob/main/server.ts)

一个现代化、响应式的个人简历网站，集成DeepSeek AI聊天助手，展示机械电控工程师的专业技能和项目经验。

> 🚀 **一键部署**：点击上方按钮即可直接部署到Deno Deploy！

## ✨ 主要特性

- 🎨 **现代化设计** - 简洁高级的界面设计，参考大厂审美
- 📱 **响应式布局** - 完美适配桌面端和移动端
- ✨ **高级动画** - 丰富的交互动画效果
- 🤖 **AI聊天助手** - 集成DeepSeek API，智能回答简历相关问题
- ⚡ **高性能** - 优化的加载速度和用户体验
- 🌙 **深色模式** - 支持系统深色模式
- 📄 **打印友好** - 优化的打印样式
- 🔒 **安全部署** - 支持Deno部署，CORS安全配置

## 🛠 技术栈

- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **样式**: 现代CSS Grid/Flexbox布局，CSS变量系统
- **动画**: CSS动画 + JavaScript交互
- **AI集成**: DeepSeek API (deepseek-chat模型)
- **部署**: Deno + TypeScript
- **字体**: Inter字体家族
- **图标**: Font Awesome 6.0

## 🚀 快速开始

### 环境要求

- [Deno](https://deno.land/) 1.0+
- 现代浏览器 (Chrome 60+, Firefox 60+, Safari 12+, Edge 79+)
- GitHub账号（用于部署）

### 本地开发

1. **克隆项目**
```bash
git clone <your-repo-url>
cd 个人网站
```

2. **启动开发服务器**
```bash
deno task dev
```

3. **访问网站**
打开浏览器访问 `http://localhost:8000`

### 生产部署

1. **启动生产服务器**
```bash
deno task start
```

2. **或直接运行**
```bash
deno run --allow-net --allow-read server.ts
```

## 🌐 一键部署到Deno Deploy

### 方法一：GitHub + Deno Deploy（推荐）

1. **Fork或克隆此仓库**
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   cd your-repo-name
   ```

2. **推送到GitHub**
   ```bash
   git add .
   git commit -m "Initial commit: 李东澳个人简历网站"
   git push origin main
   ```

3. **部署到Deno Deploy**
   - 访问 [Deno Deploy](https://dash.deno.com/)
   - 点击 "New Project"
   - 选择 "Import from GitHub repository"
   - 选择您的仓库
   - 设置项目名称（如：li-dongao-resume）
   - **重要**：设置 Entrypoint 为 `server.ts`
   - 点击 "Deploy"

4. **完成部署**
   - 等待部署完成（通常1-2分钟）
   - 获得您的网站URL（如：https://li-dongao-resume.deno.dev/）

### 方法二：直接上传到Deno Deploy

1. **访问Deno Deploy**
   - 打开 [Deno Deploy](https://dash.deno.com/)
   - 点击 "New Project"

2. **上传文件**
   - 选择 "Upload files"
   - 上传所有项目文件：
     - `index.html`
     - `styles.css`
     - `script.js`
     - `server.ts`
     - `deno.json`
   - 设置 Entrypoint 为 `server.ts`

3. **部署**
   - 点击 "Deploy"
   - 等待部署完成

### 部署后配置

部署完成后，您的网站将自动获得一个Deno Deploy域名。如果需要自定义域名：

1. 在Deno Deploy项目设置中添加自定义域名
2. 配置DNS记录指向Deno Deploy
3. 等待SSL证书自动配置

## 📁 项目结构

```
├── index.html          # 主页面HTML
├── styles.css          # 样式文件
├── script.js           # JavaScript功能模块
├── server.ts           # Deno服务器
├── deno.json           # Deno配置文件
└── README.md           # 项目文档
```

## 🔧 功能模块详解

### 1. 导航系统
- **平滑滚动**: 点击导航链接平滑滚动到对应部分
- **移动端菜单**: 响应式汉堡菜单
- **当前部分高亮**: 滚动时自动高亮当前浏览部分

### 2. 内容展示模块
- **首页**: 个人介绍和浮动动画元素
- **关于我**: 基本信息卡片和个人评价
- **教育背景**: 学习经历和专业技能展示
- **实习经历**: 时间线形式展示工作经历
- **校园经历**: 网格布局展示项目经验
- **荣誉奖项**: 卡片形式展示获奖情况
- **联系我**: 联系方式信息

### 3. AI聊天助手 🤖
- **DeepSeek集成**: 使用DeepSeek API提供智能对话
- **简历知识库**: 内置完整简历信息
- **实时对话**: 支持实时问答交互
- **错误处理**: 完善的错误处理和用户提示
- **加载状态**: 发送消息时的加载动画

### 4. 动画效果系统
- **页面加载**: 渐入动画效果
- **滚动动画**: 元素进入视口时的动画
- **悬停效果**: 丰富的鼠标悬停交互
- **浮动动画**: 首页浮动元素动画

## ⚙️ 配置说明

### AI聊天助手配置

在 `script.js` 中配置DeepSeek API：

```javascript
class ChatBot {
    constructor() {
        // DeepSeek API配置
        this.apiKey = 'your-deepseek-api-key';
        this.apiUrl = 'https://api.deepseek.com/chat/completions';
        this.model = 'deepseek-chat';
    }
}
```

### 个人信息配置

编辑 `script.js` 中的 `resumeData` 对象：

```javascript
const resumeData = {
    personalInfo: {
        name: "您的姓名",
        birthdate: "出生日期",
        location: "现居地",
        phone: "联系电话",
        email: "邮箱地址",
        jobIntention: "求职意向"
    },
    // ... 其他数据
};
```

### 样式主题配置

修改 `styles.css` 中的CSS变量：

```css
:root {
    --primary-color: #2563eb;      /* 主色调 */
    --secondary-color: #64748b;    /* 次要颜色 */
    --accent-color: #06b6d4;       /* 强调色 */
    --text-primary: #0f172a;       /* 主要文字颜色 */
    --bg-primary: #ffffff;         /* 主要背景色 */
    /* ... 其他变量 */
}
```

## 🔐 API配置

### DeepSeek API设置

1. **获取API Key**
   - 访问 [DeepSeek Platform](https://platform.deepseek.com/api_keys)
   - 注册账号并获取API Key

2. **配置API参数**
   ```javascript
   // 在script.js中配置
   this.apiKey = 'sk-your-api-key-here';
   this.model = 'deepseek-chat';  // 或 'deepseek-reasoner'
   ```

3. **API限制说明**
   - 请求频率限制：根据DeepSeek API文档
   - Token限制：max_tokens设置为1000
   - 温度设置：0.7（平衡创造性和准确性）

## 🌐 部署指南

### 快速部署步骤

#### 步骤1：准备GitHub仓库
```bash
# 1. 克隆或下载此项目
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

# 2. 确保所有文件都在目录中
ls -la
# 应该看到：index.html, styles.css, script.js, server.ts, deno.json, README.md

# 3. 推送到GitHub
git add .
git commit -m "Initial commit: 李东澳个人简历网站"
git push origin main
```

#### 步骤2：Deno Deploy部署
1. **访问Deno Deploy**
   - 打开 [Deno Deploy Dashboard](https://dash.deno.com/)
   - 使用GitHub账号登录

2. **创建新项目**
   - 点击 "New Project"
   - 选择 "Import from GitHub repository"
   - 选择您的仓库

3. **配置项目**
   - **项目名称**：`li-dongao-resume`（或您喜欢的名称）
   - **入口文件**：`server.ts` ⚠️ **重要**
   - **分支**：`main`（或您的主分支）

4. **部署**
   - 点击 "Deploy"
   - 等待部署完成（1-2分钟）
   - 获得您的网站URL

#### 步骤3：验证部署
- 访问您的网站URL
- 测试AI聊天功能
- 检查移动端适配
- 确认所有功能正常

### 部署后管理

#### 更新网站
```bash
# 修改代码后
git add .
git commit -m "Update: 描述您的更改"
git push origin main
# Deno Deploy会自动重新部署
```

#### 自定义域名
1. 在Deno Deploy项目设置中添加自定义域名
2. 配置DNS记录：
   ```
   Type: CNAME
   Name: www (或您想要的子域名)
   Value: your-project-name.deno.dev
   ```
3. 等待SSL证书自动配置

### 其他部署平台

#### Vercel部署
```bash
# 安装Vercel CLI
npm i -g vercel

# 部署
vercel --prod
```

#### Netlify部署
```bash
# 构建命令
deno task start

# 发布目录
./
```

## 🔧 开发指南

### 添加新功能

1. **扩展AI聊天功能**
   ```javascript
   // 在callDeepSeekAPI方法中修改systemPrompt
   const systemPrompt = `你是李东澳的AI简历助手...
   // 添加新的简历信息
   `;
   ```

2. **添加新的页面部分**
   ```html
   <!-- 在index.html中添加新的section -->
   <section id="new-section" class="new-section">
       <!-- 内容 -->
   </section>
   ```

3. **自定义样式**
   ```css
   /* 在styles.css中添加新样式 */
   .new-section {
       /* 样式定义 */
   }
   ```

### 调试技巧

1. **AI聊天调试**
   ```javascript
   // 在浏览器控制台查看API响应
   console.log('API Response:', data);
   ```

2. **样式调试**
   ```css
   /* 临时添加边框查看布局 */
   * { border: 1px solid red; }
   ```

## 📊 性能优化

- **代码分割**: 模块化JavaScript代码
- **CSS优化**: 使用CSS变量和现代布局
- **图片优化**: 无图片设计，减少加载时间
- **缓存策略**: 静态资源缓存配置
- **防抖优化**: 滚动事件防抖处理

## 🔒 安全考虑

- **API Key保护**: 前端API Key仅用于演示，生产环境建议使用代理
- **CORS配置**: 服务器端CORS安全配置
- **输入验证**: 用户输入验证和清理
- **错误处理**: 完善的错误处理机制

## 🐛 常见问题

### Q: AI聊天助手没有响应？
A: 检查以下几点：
1. API Key是否正确配置
2. 网络连接是否正常
3. DeepSeek API服务是否可用
4. 浏览器控制台是否有错误信息

### Q: 移动端显示异常？
A: 确保：
1. 使用了现代浏览器
2. 启用了JavaScript
3. 网络连接正常

### Q: 部署后无法访问？
A: 检查：
1. 服务器配置是否正确
2. 端口是否开放
3. 域名解析是否正确

## 📞 技术支持

- **开发者**: 李东澳
- **电话**: 15712454281
- **邮箱**: 17192413622@163.com
- **地址**: 辽宁沈阳市

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

- [DeepSeek](https://www.deepseek.com/) - 提供AI API服务
- [Deno](https://deno.land/) - 现代JavaScript运行时
- [Font Awesome](https://fontawesome.com/) - 图标库
- [Inter Font](https://rsms.me/inter/) - 字体设计

---

*这个简历网站展示了现代Web开发的最佳实践，结合了优雅的设计、强大的功能和AI智能交互。*
