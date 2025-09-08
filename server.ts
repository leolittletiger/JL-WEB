import { serve } from "https://deno.land/std@0.208.0/http/server.ts";
import { extname } from "https://deno.land/std@0.208.0/path/mod.ts";

const MIME_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".ts": "application/typescript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".eot": "application/vnd.ms-fontobject",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8"
};

// 安全文件列表 - 只允许访问这些文件
const ALLOWED_FILES = [
  "index.html",
  "styles.css", 
  "script.js",
  "server.ts",
  "deno.json",
  "README.md"
];

async function serveFile(filePath: string): Promise<Response> {
  try {
    // 安全检查：只允许访问允许的文件
    const fileName = filePath.split('/').pop() || '';
    if (!ALLOWED_FILES.includes(fileName) && !fileName.startsWith('.')) {
      return new Response("File not found", { status: 404 });
    }

    const file = await Deno.readFile(filePath);
    const ext = extname(filePath);
    const mimeType = MIME_TYPES[ext] || "text/plain; charset=utf-8";
    
    return new Response(file, {
      headers: {
        "Content-Type": mimeType,
        "Cache-Control": "public, max-age=3600",
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "X-XSS-Protection": "1; mode=block",
      },
    });
  } catch (error) {
    console.error(`Error serving file ${filePath}:`, error);
    return new Response("File not found", { status: 404 });
  }
}

async function handler(request: Request): Promise<Response> {
  const url = new URL(request.url);
  let pathname = url.pathname;
  
  // 处理根路径
  if (pathname === "/" || pathname === "") {
    pathname = "/index.html";
  }
  
  // 移除开头的斜杠
  const filePath = pathname.startsWith("/") ? pathname.slice(1) : pathname;
  
  // 安全检查：防止路径遍历攻击
  if (filePath.includes("..") || filePath.includes("~") || filePath.includes("//")) {
    return new Response("Forbidden", { status: 403 });
  }
  
  // 如果文件不存在，尝试添加 .html 扩展名
  let finalPath = filePath;
  try {
    await Deno.stat(finalPath);
  } catch {
    if (!extname(filePath)) {
      finalPath = filePath + ".html";
    }
  }
  
  return await serveFile(finalPath);
}

// 获取端口号，Deno Deploy会自动设置PORT环境变量
const port = Deno.env.get("PORT") || "8000";
const portNumber = parseInt(port, 10);

console.log(`🚀 李东澳个人简历网站启动中...`);
console.log(`📱 访问地址: http://localhost:${portNumber}/`);
console.log(`🤖 AI聊天助手已就绪`);
console.log(`📊 服务器运行在端口: ${portNumber}`);

serve(handler, { port: portNumber });
