// 简历数据
const resumeData = {
    personalInfo: {
        name: "李东澳",
        birthdate: "2004.06.17",
        location: "辽宁沈阳市",
        phone: "15712454281",
        email: "17192413622@163.com",
        jobIntention: "机械电控相关工作岗位"
    },
    education: {
        university: "辽宁工业大学",
        period: "2022.09 - 2026.06",
        major: "机器人工程 / 本科",
        skills: [
            "SolidWorks 机械结构设计",
            "MATLAB 仿真",
            "AutoCAD 工程制图",
            "Ansys 结构分析和流体动力学分析",
            "Arduino 和 Kail 开发板编程",
            "Portal 梯形图操控单片机",
            "ABB 机械臂操控",
            "RobotStudio 机器人工作站开发"
        ],
        crossDomainSkills: [
            "Android APP / 微信小程序 / 网站全栈开发",
            "达芬奇/PR/剪映视频剪辑",
            "KeyShot 产品图渲染",
            "Blender/UE5 建模场景渲染",
            "摄影摄像",
            "PS/LR 图像处理",
            "CursorAI 编程",
            "无人机操控与调试",
            "AI 图像生成与修复",
            "网络渗透与 Linux 使用",
            "前后端开发 (HTML/CSS/JS, C/Java/Python)",
            "Git 协同开发与 MySQL 数据库"
        ]
    },
    experiences: [
        {
            company: "观典防务特种装备有限公司",
            position: "装调技术员",
            period: "2025.7.18 - 2025.8.17",
            description: "参与了酒泉卫星基地载人航天地面保障无人机的装调，使用SolidWorks对部分结构的设计和现场试飞调试，对军科院的无人机模型进行装配和风洞测试，学习了地面站操作以及航线绘制，工件的机加工和光固化打印，无人机机体的相关加工工艺如冲压机对冲压模具的冲压，线切割碳板，光固化打印，加工中心加工机加件等。"
        },
        {
            company: "辽宁双华焊割装备有限公司",
            position: "实习生",
            period: "2025.7.1 - 2025.7.15",
            description: "学习了焊接机器人的操作，完成路径规划与运动控制，对设备进行日常维护并了解基本的问题处理。"
        },
        {
            company: "辽宁工业大学实训基地",
            position: "实习生",
            period: "2024.9.1 - 2024.9.22",
            description: "学习并使用普车，数控车，铣床，数控铣床，CAD线割，加工中心等，掌握了机械制造技术的知识。"
        }
    ],
    projects: [
        {
            name: "JIT 机械创新设计团队",
            role: "团队副队长",
            period: "2023.8 - 2026.6",
            description: "在校期间参与各项机械类竞赛，有制作实物作品的经验和比赛经历。负责学校创新团队新生招新工作，自习室宣讲，学院机械展比赛作品的讲解和演示。"
        },
        {
            name: "基于AI的全领域全语言音视频转译APP",
            role: "总负责人",
            period: "2025.4 - 2025.5",
            description: "利用众多AI模型结合Cursor和AndroidStudio，独立对‘Metis’项目进行开发，设计APP架构，调研市场，独自完成该项目的全栈开发。解决了部分API中转的问题，对AI返回JSON格式文件进行分批处理，实现了优于市面其他竞品的全领域全语言音视频语义级转译。"
        },
        {
            name: "胡萝卜收获一体机实物样机",
            role: "总负责人",
            period: "2022.10 - 2023.10",
            description: "制作实物样机参加比赛，从零开始构思，使用SolidWorks对机器进行建模，装配模拟机构。购买材料，使用各种加工工具进行加工，使用SolidWorks和CrealityPrint绘制3D打印件，用螺丝等零件组装样机，使用32单片机调电测试。最后使用AutoCAD绘制总装配图纸。"
        },
        {
            name: "遥控全地形车和视觉全自主车",
            role: "总负责人",
            period: "2025.4 - 2025.6",
            description: "独立完成遥控全地形车和视觉全自主车的结构设计以及实物制作，使用Arduino和Kail设计程序以及对开发板进行烧录，实现通过蓝牙串口的远程控制，以及灰度传感器和颜色传感器的全自主循迹和投放工件。"
        },
        {
            name: "《缘与圆·寻径》纪录片",
            role: "总负责人",
            period: "2023.8 - 2024.9",
            description: "独立完成脚本以及分镜头的设计，人员的调度以及分配，场地的勘探选定。独立使用稳定器和微单拍摄地景，四旋翼飞行器拍摄空景等，使用达芬奇进行剪辑/调色/修音，使用AE完成片中的特效镜头，以及使用PS对海报的设计。"
        },
        {
            name: "校电视台新闻编辑部",
            role: "新闻编辑部",
            period: "2022.9 - 2023.6",
            description: "负责校园活动以及会议的记录，对接校领导和老师，拍摄以及剪辑校园新闻，开设线下培训，传授拍摄以及剪辑技术。"
        },
        {
            name: "遇见文化传媒有限公司",
            role: "摄影师/剪辑师",
            period: "2023.6 - 2025.3",
            description: "拍摄企业宣传片，活动记录，负责分镜头设计，前期拍摄以及后期视频剪辑/调色，照片精修/调色等。"
        }
    ],
    awards: [
        { name: "全国三维数字化创新设计大赛精英联赛", level: "国家级三等奖" },
        { name: "第二十七届中国机器人及人工智能大赛", level: "省级三等奖" },
        { name: "辽宁省本科大学生机械创新设计大赛", level: "省级三等奖" },
        { name: "辽宁省‘创新杯’未来飞行器设计大赛", level: "省级一等奖" },
        { name: "辽宁省本科大学生计算机设计竞赛", level: "省级二等奖" },
        { name: "第四届辽宁省智能制造科普创意创新大赛", level: "省级三等奖" }
    ],
    selfEvaluation: "在技术上精益求精，热爱学习新鲜事物，对一切科技相关的事物都报以热情，可将所学之物结合当前所需，优化自己的工作流，提高工作效率。善于学习缺少的任何知识来实现目标。"
};

// AI聊天功能
class ChatBot {
    constructor() {
        this.chatToggle = document.getElementById('chat-toggle');
        this.chatContainer = document.getElementById('chat-container');
        this.chatClose = document.getElementById('chat-close');
        this.chatMessages = document.getElementById('chat-messages');
        this.chatInput = document.getElementById('chat-input');
        this.chatSend = document.getElementById('chat-send');
        
        // DeepSeek API配置
        this.apiKey = 'sk-310536aaf67e4237b59150fa3cddb3b3';
        this.apiUrl = 'https://api.deepseek.com/chat/completions';
        this.model = 'deepseek-chat';
        
        this.init();
    }
    
    init() {
        this.chatToggle.addEventListener('click', () => this.toggleChat());
        this.chatClose.addEventListener('click', () => this.closeChat());
        this.chatSend.addEventListener('click', () => this.sendMessage());
        this.chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }
    
    toggleChat() {
        this.chatContainer.classList.toggle('active');
        if (this.chatContainer.classList.contains('active')) {
            this.chatInput.focus();
        }
    }
    
    closeChat() {
        this.chatContainer.classList.remove('active');
    }
    
    async sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message) return;
        
        // 添加用户消息
        this.addMessage(message, 'user');
        this.chatInput.value = '';
        
        // 禁用发送按钮
        this.chatSend.disabled = true;
        this.chatSend.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        
        try {
            // 调用DeepSeek API (流式响应)
            await this.callDeepSeekAPI(message);
        } catch (error) {
            console.error('API调用失败:', error);
            this.addMessage('抱歉，我现在无法回复您的消息。请稍后再试。', 'bot');
        } finally {
            // 恢复发送按钮
            this.chatSend.disabled = false;
            this.chatSend.innerHTML = '<i class="fas fa-paper-plane"></i>';
        }
    }
    
    async callDeepSeekAPI(userMessage) {
        const systemPrompt = `你是李东澳的AI简历助手。请根据以下简历信息回答用户的问题：

个人信息：
- 姓名：李东澳
- 出生日期：2004.06.17
- 现居地：辽宁沈阳市
- 联系电话：15712454281
- 邮箱：17192413622@163.com
- 求职意向：机械电控相关工作岗位

教育背景：
- 学校：辽宁工业大学
- 专业：机器人工程 / 本科
- 时间：2022.09 - 2026.06
- 专业技能：SolidWorks机械设计、MATLAB仿真、AutoCAD制图、Ansys分析、Arduino编程、ABB机械臂操控、RobotStudio等
- 跨领域能力：全栈开发、视频剪辑、AI编程、无人机操控、摄影摄像等

实习经历：
1. 观典防务特种装备有限公司 - 装调技术员 (2025.7.18-2025.8.17)
2. 辽宁双华焊割装备有限公司 - 实习生 (2025.7.1-2025.7.15)
3. 辽宁工业大学实训基地 - 实习生 (2024.9.1-2024.9.22)

主要项目：
1. 基于AI的全领域全语言音视频转译APP开发
2. 胡萝卜收获一体机实物样机制作
3. 遥控全地形车和视觉全自主车制作
4. 《缘与圆·寻径》纪录片拍摄与剪辑

获奖情况：
- 全国三维数字化创新设计大赛精英联赛 - 国家级三等奖
- 第二十七届中国机器人及人工智能大赛 - 省级三等奖
- 辽宁省本科大学生机械创新设计大赛 - 省级三等奖
- 辽宁省"创新杯"未来飞行器设计大赛 - 省级一等奖
- 辽宁省本科大学生计算机设计竞赛 - 省级二等奖
- 第四届辽宁省智能制造科普创意创新大赛 - 省级三等奖
- 等19项其他奖项

自我评价：在技术上精益求精，热爱学习新鲜事物，对一切科技相关的事物都报以热情，可将所学之物结合当前所需，优化自己的工作流，提高工作效率。善于学习缺少的任何知识来实现目标。

请用中文回答用户的问题，回答要准确、专业、友好。如果用户问的问题不在简历范围内，请礼貌地说明并引导用户询问简历相关内容。`;

        const requestBody = {
            model: this.model,
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userMessage }
            ],
            stream: true,
            temperature: 0.7,
            max_tokens: 1000
        };

        const response = await fetch(this.apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error(`API请求失败: ${response.status} ${response.statusText}`);
        }

        // 处理流式响应
        return await this.handleStreamResponse(response);
    }
    
    async handleStreamResponse(response) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullContent = '';
        
        // 创建一个占位消息用于流式显示
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot-message';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = '<p></p>';
        
        messageDiv.appendChild(contentDiv);
        this.chatMessages.appendChild(messageDiv);
        
        const messageElement = contentDiv.querySelector('p');
        
        try {
            while (true) {
                const { done, value } = await reader.read();
                
                if (done) break;
                
                const chunk = decoder.decode(value, { stream: true });
                const lines = chunk.split('\n');
                
                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const data = line.slice(6);
                        
                        if (data === '[DONE]') {
                            // 移除打字机光标
                            messageElement.classList.add('completed');
                            return fullContent;
                        }
                        
                        try {
                            const parsed = JSON.parse(data);
                            const content = parsed.choices?.[0]?.delta?.content;
                            
                            if (content) {
                                fullContent += content;
                                messageElement.textContent = fullContent;
                                
                                // 滚动到底部
                                this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
                                
                                // 添加打字机效果延迟
                                await new Promise(resolve => setTimeout(resolve, 20));
                            }
                        } catch (e) {
                            // 忽略解析错误，继续处理下一行
                            continue;
                        }
                    }
                }
            }
        } finally {
            reader.releaseLock();
            // 确保在结束时移除打字机光标
            messageElement.classList.add('completed');
        }
        
        return fullContent;
    }
    
    addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = `<p>${content}</p>`;
        
        messageDiv.appendChild(contentDiv);
        this.chatMessages.appendChild(messageDiv);
        
        // 滚动到底部
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
    
}

// 导航功能
class Navigation {
    constructor() {
        this.navLinks = document.querySelectorAll('.nav-link');
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        
        this.init();
    }
    
    init() {
        // 平滑滚动
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 70; // 考虑导航栏高度
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
                
                // 移动端关闭菜单
                this.navMenu.classList.remove('active');
            });
        });
        
        // 移动端菜单切换
        this.hamburger.addEventListener('click', () => {
            this.navMenu.classList.toggle('active');
        });
        
        // 滚动时高亮当前部分
        window.addEventListener('scroll', () => this.highlightCurrentSection());
    }
    
    highlightCurrentSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// 滚动动画
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.init();
    }
    
    init() {
        // 为需要动画的元素添加类
        const animatedElements = document.querySelectorAll('.section-title, .section-subtitle, .info-card, .education-card, .timeline-item, .project-card, .award-card, .contact-item');
        
        animatedElements.forEach(el => {
            el.classList.add('fade-in');
        });
        
        // 创建观察器
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, this.observerOptions);
        
        // 观察所有需要动画的元素
        document.querySelectorAll('.fade-in').forEach(el => {
            this.observer.observe(el);
        });
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    // 确保页面滚动到顶部
    window.scrollTo(0, 0);
    
    // 初始化各个功能模块
    new ChatBot();
    new Navigation();
    new ScrollAnimations();
    
    // 添加页面加载动画
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
        // 再次确保页面在顶部
        window.scrollTo(0, 0);
    }, 100);
    
    // 鼠标跟随效果已移除
});

// 页面刷新时确保滚动到顶部
window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});

// 页面完全加载后再次确保在顶部
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});


// 性能优化：防抖函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 优化滚动性能
const optimizedScrollHandler = debounce(() => {
    // 滚动相关的处理逻辑
}, 16); // 约60fps

window.addEventListener('scroll', optimizedScrollHandler);
