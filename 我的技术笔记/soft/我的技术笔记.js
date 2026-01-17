
        // 使用DOMContentLoaded事件，确保DOM完全加载后执行JavaScript
        document.addEventListener('DOMContentLoaded', function() {
            // 获取DOM元素引用
            const mainNavLinks = document.querySelectorAll('.main-nav-links a'); // 主导航链接
            const sections = document.querySelectorAll('section'); // 所有章节元素
            const subNav = document.getElementById('subNav'); // 副导航栏
            const subNavLinks = document.getElementById('subNavLinks'); // 副导航链接容器
            const sidebar = document.getElementById('sidebar'); // 侧边栏
            const sidebarNav = document.getElementById('sidebarNav'); // 侧边栏导航容器
            const sidebarTitle = document.getElementById('sidebarTitle'); // 侧边栏标题
            const sidebarHoverArea = document.getElementById('sidebarHoverArea'); // 侧边栏悬停区域
            
            // 当前状态变量
            let currentSection = ''; // 当前所在章节的ID
            let sidebarHideTimeout = null; // 侧边栏隐藏计时器
            // ========== 侧边栏数据定义 ==========
            // 结构化存储每个章节的侧边栏导航数据
            const sidebarData = {
                // HTML章节的侧边栏数据
                'html-section': {
                    // HTML4子分类的h4/h5标题
                    'html4': [
                        { name: 'HTML标准结构', id: 'html-standard-structure' },
                        { name: '全局属性', id: 'global-attributes' },
                        { name: '排版标签', id: 'layout-tags' },
                        { name: '文本标签', id: 'text-tags' },
                        { name: '图片标签', id: 'image-tags' },
                        { name: '路径的分类', id: 'path-types' },
                        { name: '超链接', id: 'hyperlink' },
                        { name: '列表', id: 'list' },
                        { name: '表格', id: 'table-section' },
                        { name: '表单', id: 'form-section' },
                        { name: 'HTML实体', id: 'html-entities' },
                        { name: 'meta元信息', id: 'meta-data' },
                        { name: 'CSS2基础', id: 'css2-basics' },
                        { name: 'CSS简介', id: 'css2-summary' },
                        { name: 'CSS的编写位置', id: 'css2-position' },
                        { name: '样式表的优先级', id: 'css-specificity' },
                        { name: 'CSS语法规范', id: 'css-syntax' },
                        { name: 'CSS代码风格', id: 'css-coding-style' },
                        { name: 'css的选择器', id: 'css-selectors' },
                    ],  
                    // HTML5子分类的h4/h5标题
                    'html5': [
                        { name: 'HTML5的新特性', id: 'html5-features' }
                    ],
                    // CSS2子分类的h4/h5标题
                    'css2': [
                        { name: 'CSS2的第一节', id: 'css2-section1' },
                        { name: 'CSS2的第二节', id: 'css2-section2' },
                        { name: 'CSS2的第三节', id: 'css2-section3' }
                    ]
                },
                // PLC章节的侧边栏数据
                'plc-section': {
                    // 三菱子分类的h4/h5标题
                    'mitsubishi': [
                        { name: '三菱第一节', id: 'mitsubishi-section1' },
                        { name: '三菱第二节', id: 'mitsubishi-section2' },
                        { name: '三菱第二节第一段', id: 'mitsubishi-section2-1' },
                        { name: '三菱第二节第二段', id: 'mitsubishi-section2-2' },
                        { name: '三菱第二节第三段', id: 'mitsubishi-section2-3' }
                    ],
                    // 西门子子分类的h4/h5标题
                    'siemens': [
                        { name: '西门子第一节', id: 'siemens-section1' },
                        { name: '西门子第二节', id: 'siemens-section2' },
                        { name: '西门子第二节第一段', id: 'siemens-section2-1' },
                        { name: '西门子第二节第二段', id: 'siemens-section2-2' },
                        { name: '西门子第二节第三段', id: 'siemens-section2-3' }
                    ]
                }
            };
            
            // ========== 更新侧边栏函数 ==========
            /**
             * 根据章节ID更新侧边栏内容
             * @param {string} sectionId - 章节ID（如'html-section'）
             */
            function updateSidebar(sectionId) {
                // 检查该章节是否有对应的侧边栏数据
                if (!sidebarData[sectionId]) {
                    sidebarNav.innerHTML = '<p>暂无内容</p>'; // 显示提示信息
                    return; // 结束函数执行
                }
                
                // 清空侧边栏当前内容
                sidebarNav.innerHTML = '';
                
                // 获取当前章节的DOM元素
                const currentSection = document.getElementById(sectionId);
                // 获取当前章节中的所有h3标题元素
                const h3Elements = currentSection.querySelectorAll('article h3');
                
                // 遍历所有h3标题
                h3Elements.forEach(h3 => {
                    const h3Id = h3.id; // 获取h3元素的ID
                    const h3Text = h3.textContent; // 获取h3元素的文本内容
                    
                    // 检查该h3是否有对应的侧边栏数据
                    if (sidebarData[sectionId][h3Id]) {
                        // 创建h3标题容器
                        const h3Item = document.createElement('div');
                        h3Item.className = 'sidebar-h3'; // 添加CSS类
                        h3Item.innerHTML = `<strong>${h3Text}</strong>`; // 设置HTML内容
                        sidebarNav.appendChild(h3Item); // 添加到侧边栏
                        
                        // 遍历该h3下的所有h4/h5项
                        sidebarData[sectionId][h3Id].forEach(item => {
                            // 创建导航链接
                            const link = document.createElement('a');
                            link.href = `#${item.id}`; // 设置锚点链接
                            link.textContent = item.name; // 设置链接文本
                            
                            // 为链接添加点击事件
                            link.addEventListener('click', function(e) {
                                e.preventDefault(); // 阻止默认的锚点跳转
                                const target = document.querySelector(this.getAttribute('href')); // 获取目标元素
                                if (target) {
                                    // 平滑滚动到目标元素
                                    target.scrollIntoView({
                                        behavior: 'smooth',
                                        block: 'start'
                                    });
                                }
                            });
                            
                            sidebarNav.appendChild(link); // 添加到侧边栏
                        });
                    }
                });
                
                // 更新侧边栏标题
                const sectionTitle = currentSection.querySelector('h2').textContent; // 获取章节标题
                sidebarTitle.textContent = `${sectionTitle} 目录`; // 设置侧边栏标题
            }
            
            // ========== 更新副导航栏函数 ==========
            /**
             * 根据章节ID更新副导航栏内容
             * @param {string} sectionId - 章节ID
             */
            function updateSubNav(sectionId) {
                // 显示副导航栏
                subNav.classList.add('active');
                
                // 清空副导航栏当前内容
                subNavLinks.innerHTML = '';
                
                // 获取当前章节的DOM元素
                const currentSection = document.getElementById(sectionId);
                // 获取当前章节中的所有h3标题元素
                const h3Elements = currentSection.querySelectorAll('article h3');
                
                // 为每个h3标题创建副导航链接
                h3Elements.forEach(h3 => {
                    const link = document.createElement('a'); // 创建链接元素
                    link.href = `#${h3.id}`; // 设置锚点链接
                    link.textContent = h3.textContent; // 设置链接文本
                    
                    // 为链接添加点击事件
                    link.addEventListener('click', function(e) {
                        e.preventDefault(); // 阻止默认的锚点跳转
                        const target = document.querySelector(this.getAttribute('href')); // 获取目标元素
                        if (target) {
                            // 平滑滚动到目标元素
                            target.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                            });
                        }
                    });
                    
                    subNavLinks.appendChild(link); // 添加到副导航栏
                });
            }
            
            // ========== 滚动时更新导航状态函数 ==========
            /**
             * 根据当前滚动位置更新所有导航的激活状态
             * 包括：主导航、副导航、侧边栏
             */
            function updateNavActiveState() {
                let newCurrentSection = ''; // 新的当前章节ID
                
                // 遍历所有章节，确定当前所在的章节
                sections.forEach(section => {
                    const sectionTop = section.offsetTop; // 章节距离文档顶部的距离
                    const sectionHeight = section.clientHeight; // 章节的高度
                    
                    // 如果滚动位置超过了章节顶部减去100像素的位置
                    // 则认为该章节是当前章节
                    if (window.pageYOffset >= (sectionTop - 100)) {
                        newCurrentSection = section.id; // 更新当前章节ID
                    }
                });
                
                // 更新主导航链接的激活状态
                mainNavLinks.forEach(link => {
                    link.classList.remove('active'); // 移除所有链接的active类
                    const targetSection = link.getAttribute('href').substring(1); // 获取链接目标章节ID
                    
                    // 如果链接目标与当前章节匹配，则激活该链接
                    if (targetSection === newCurrentSection) {
                        link.classList.add('active');
                        
                        // 显示对应章节的副导航栏
                        updateSubNav(targetSection);
                    }
                });
                
                // 如果章节发生变化，更新侧边栏内容
                if (newCurrentSection !== currentSection && newCurrentSection) {
                    currentSection = newCurrentSection; // 更新当前章节
                    updateSidebar(currentSection); // 更新侧边栏
                }
                
                // 更新副导航链接的激活状态
                const subNavLinksAll = subNavLinks.querySelectorAll('a');
                subNavLinksAll.forEach(link => {
                    link.classList.remove('active'); // 移除所有链接的active类
                    
                    const targetElement = document.querySelector(link.getAttribute('href')); // 获取目标元素
                    if (targetElement) {
                        const rect = targetElement.getBoundingClientRect(); // 获取元素在视口中的位置
                        // 如果元素在视口中（顶部在200像素内，底部在100像素外），则激活该链接
                        if (rect.top <= 200 && rect.bottom >= 100) {
                            link.classList.add('active');
                        }
                    }
                });
                
                // 更新侧边栏链接的激活状态
                const sidebarLinks = sidebarNav.querySelectorAll('a');
                sidebarLinks.forEach(link => {
                    link.classList.remove('active'); // 移除所有链接的active类
                    
                    const targetElement = document.querySelector(link.getAttribute('href')); // 获取目标元素
                    if (targetElement) {
                        const rect = targetElement.getBoundingClientRect(); // 获取元素在视口中的位置
                        // 如果元素在视口中，则激活该链接
                        if (rect.top <= 200 && rect.bottom >= 100) {
                            link.classList.add('active');
                        }
                    }
                });
            }
            
            // ========== 主导航点击事件处理 ==========
            mainNavLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault(); // 阻止默认的锚点跳转
                    const targetId = this.getAttribute('href').substring(1); // 获取目标章节ID
                    const targetSection = document.querySelector(`#${targetId}`); // 获取目标章节元素
                    
                    if (targetSection) {
                        // 平滑滚动到目标章节，确保h2标题完全显示
                        targetSection.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                        
                        // 更新浏览器地址栏的hash（不刷新页面）
                        history.pushState(null, null, this.getAttribute('href'));
                        
                        // 更新副导航栏
                        updateSubNav(targetId);
                        
                        // 更新侧边栏
                        updateSidebar(targetId);
                        
                        // 更新当前章节
                        currentSection = targetId;
                    }
                });
            });
            
            // ========== 侧边栏悬停控制 ==========
            // 鼠标进入悬停区域时显示侧边栏
            sidebarHoverArea.addEventListener('mouseenter', function() {
                if (sidebarHideTimeout) {
                    clearTimeout(sidebarHideTimeout); // 清除隐藏计时器
                    sidebarHideTimeout = null; // 重置计时器变量
                }
                sidebar.classList.add('show'); // 显示侧边栏
            });
            
            // 鼠标离开侧边栏时隐藏（延迟0.5秒）
            sidebar.addEventListener('mouseleave', function() {
                sidebarHideTimeout = setTimeout(() => {
                    sidebar.classList.remove('show'); // 隐藏侧边栏
                }, 500); // 0.5秒延迟
            });
            
            // 鼠标进入侧边栏时取消隐藏
            sidebar.addEventListener('mouseenter', function() {
                if (sidebarHideTimeout) {
                    clearTimeout(sidebarHideTimeout); // 清除隐藏计时器
                    sidebarHideTimeout = null; // 重置计时器变量
                }
            });
            
            // ========== 滚动事件监听 ==========
            window.addEventListener('scroll', updateNavActiveState);
            
            // ========== 初始化 ==========
            // 初始显示第一个章节的侧边栏和副导航
            if (sections.length > 0) {
                const firstSection = sections[0].id; // 获取第一个章节的ID
                updateSidebar(firstSection); // 更新侧边栏
                updateSubNav(firstSection); // 更新副导航栏
                currentSection = firstSection; // 设置当前章节
            }
            
            // 初始更新导航状态
            updateNavActiveState();
            
            // ========== 处理URL hash（页面加载时） ==========
            if (window.location.hash) {
                const hash = window.location.hash; // 获取URL中的hash
                const targetElement = document.querySelector(hash); // 获取hash对应的元素
                
                if (targetElement) {
                    // 找到目标元素所在的章节
                    const parentSection = targetElement.closest('section');
                    
                    if (parentSection) {
                        const sectionId = parentSection.id; // 获取章节ID
                        
                        // 延迟100毫秒后滚动到目标元素（确保页面完全加载）
                        setTimeout(() => {
                            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 100);
                        
                        // 更新副导航栏
                        updateSubNav(sectionId);
                        
                        // 更新侧边栏
                        updateSidebar(sectionId);
                        
                        // 更新当前章节
                        currentSection = sectionId;
                    }
                }
            }
            
            // ========== 键盘快捷键支持 ==========
            document.addEventListener('keydown', function(e) {
                // Alt+S 切换侧边栏显示/隐藏
                if (e.altKey && e.key === 's') {
                    e.preventDefault(); // 阻止浏览器默认行为
                    sidebar.classList.toggle('show'); // 切换侧边栏显示状态
                }
                
                // Esc 关闭侧边栏
                if (e.key === 'Escape') {
                    sidebar.classList.remove('show'); // 隐藏侧边栏
                }
            });
        });
    