#!/bin/bash

# 李东澳个人简历网站部署脚本
# 使用方法: ./deploy.sh "提交信息"

echo "🚀 开始部署李东澳个人简历网站..."

# 检查是否有提交信息
if [ -z "$1" ]; then
    echo "❌ 请提供提交信息"
    echo "使用方法: ./deploy.sh \"提交信息\""
    exit 1
fi

# 检查Git状态
echo "📋 检查Git状态..."
if [ -n "$(git status --porcelain)" ]; then
    echo "📝 发现未提交的更改，正在添加..."
    git add .
    
    echo "💾 提交更改..."
    git commit -m "$1"
    
    echo "📤 推送到GitHub..."
    git push origin main
    
    echo "✅ 代码已推送到GitHub！"
    echo ""
    echo "🌐 接下来请："
    echo "1. 访问 https://dash.deno.com/"
    echo "2. 选择您的项目"
    echo "3. 点击 'Redeploy' 或等待自动部署"
    echo ""
    echo "🎉 部署完成！您的网站将自动更新。"
else
    echo "ℹ️  没有发现新的更改"
fi

echo ""
echo "📊 项目信息："
echo "- 项目名称: 李东澳个人简历网站"
echo "- 技术栈: HTML + CSS + JavaScript + Deno"
echo "- AI集成: DeepSeek API"
echo "- 部署平台: Deno Deploy"
echo ""
echo "🔗 有用的链接："
echo "- Deno Deploy: https://dash.deno.com/"
echo "- DeepSeek API: https://api-docs.deepseek.com/"
echo "- 项目文档: README.md"
