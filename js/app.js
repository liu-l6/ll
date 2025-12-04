// 校园易书 - 主应用逻辑

// 全局状态管理
class AppState {
    constructor() {
        this.currentUser = null;
        this.currentPage = 'home';
        this.books = [];
        this.chatSessions = [];
        this.currentChatSession = null;
        this.unreadCount = 0;
        this.searchResults = [];
        this.myBooks = [];
    }

    setCurrentUser(user) {
        this.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.updateUI();
    }

    getCurrentUser() {
        if (!this.currentUser) {
            const stored = localStorage.getItem('currentUser');
            if (stored) {
                this.currentUser = JSON.parse(stored);
            }
        }
        return this.currentUser;
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateUI();
    }

    updateUI() {
        const user = this.getCurrentUser();
        const navElements = {
            login: document.getElementById('navLogin'),
            logout: document.getElementById('navLogout'),
            chat: document.getElementById('navChat'),
            myBooks: document.getElementById('navMyBooks'),
            profile: document.getElementById('navProfile')
        };

        if (user) {
            // 用户已登录
            if (navElements.login) navElements.login.style.display = 'none';
            if (navElements.logout) navElements.logout.style.display = 'block';
            if (navElements.chat) navElements.chat.style.display = 'block';
            if (navElements.myBooks) navElements.myBooks.style.display = 'block';
            if (navElements.profile) navElements.profile.style.display = 'block';
        } else {
            // 用户未登录
            if (navElements.login) navElements.login.style.display = 'block';
            if (navElements.logout) navElements.logout.style.display = 'none';
            if (navElements.chat) navElements.chat.style.display = 'none';
            if (navElements.myBooks) navElements.myBooks.style.display = 'none';
            if (navElements.profile) navElements.profile.style.display = 'none';
        }
    }
}

// 模拟数据存储
class MockDatabase {
    constructor() {
        this.users = [
            {
                id: 1,
                username: '张同学',
                studentId: '202301001',
                password: 'password123',
                phone: '13800138000',
                wechatAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=100&h=100&fit=crop&crop=face',
                createTime: '2025-01-15 10:00:00'
            },
            {
                id: 2,
                username: '李同学',
                studentId: '202301002',
                password: 'password123',
                phone: '13900139000',
                wechatAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
                createTime: '2025-01-16 14:30:00'
            }
        ];

        this.books = [
            {
                id: 1,
                userId: 1,
                bookName: '高等数学（第七版）',
                author: '同济大学数学系',
                isbn: '9787040396628',
                courseName: '高等数学',
                condition: 1,
                price: 35.00,
                hasNote: 1,
                wechat: 'zhangtongxue2023',
                phone: '13800138000',
                status: 0,
                images: [
                    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop',
                    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop',
                    'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=300&h=400&fit=crop'
                ],
                createTime: '2025-01-20 09:30:00',
                updateTime: '2025-01-20 09:30:00'
            },
            {
                id: 2,
                userId: 2,
                bookName: '大学英语综合教程',
                author: '李荫华',
                isbn: '9787544638357',
                courseName: '大学英语',
                condition: 2,
                price: 25.00,
                hasNote: 0,
                wechat: 'litongxue2023',
                phone: '13900139000',
                status: 0,
                images: [
                    'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop'
                ],
                createTime: '2025-01-21 16:45:00',
                updateTime: '2025-01-21 16:45:00'
            },
            {
                id: 3,
                userId: 1,
                bookName: '数据结构与算法',
                author: '严蔚敏',
                isbn: '9787302147510',
                courseName: '数据结构',
                condition: 1,
                price: 45.00,
                hasNote: 1,
                wechat: 'zhangtongxue2023',
                phone: '13800138000',
                status: 1,
                images: [
                    'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=300&h=400&fit=crop'
                ],
                createTime: '2025-01-19 11:20:00',
                updateTime: '2025-01-22 10:15:00'
            }
        ];

        this.chatSessions = [
            {
                id: 1,
                buyerId: 2,
                sellerId: 1,
                bookId: 1,
                lastMessage: '这本书还有吗？',
                unreadCount: 1,
                createTime: '2025-01-22 14:30:00',
                updateTime: '2025-01-22 14:35:00'
            }
        ];

        this.chatMessages = [
            {
                id: 1,
                sessionId: 1,
                senderId: 2,
                receiverId: 1,
                content: '你好，我对这本书很感兴趣',
                createTime: '2025-01-22 14:30:00'
            },
            {
                id: 2,
                sessionId: 1,
                senderId: 1,
                receiverId: 2,
                content: '你好，这本书还在的',
                createTime: '2025-01-22 14:32:00'
            },
            {
                id: 3,
                sessionId: 1,
                senderId: 2,
                receiverId: 1,
                content: '这本书还有吗？',
                createTime: '2025-01-22 14:35:00'
            }
        ];
    }

    // 用户相关方法
    getUserByStudentId(studentId) {
        return this.users.find(user => user.studentId === studentId);
    }

    getUserById(id) {
        return this.users.find(user => user.id === id);
    }

    createUser(userData) {
        const newUser = {
            id: this.users.length + 1,
            ...userData,
            createTime: new Date().toLocaleString('zh-CN'),
            updateTime: new Date().toLocaleString('zh-CN')
        };
        this.users.push(newUser);
        return newUser;
    }

    validateLogin(studentId, password) {
        const user = this.getUserByStudentId(studentId);
        return user && user.password === password ? user : null;
    }

    // 教材相关方法
    getAllBooks() {
        return this.books.map(book => ({
            ...book,
            seller: this.getUserById(book.userId)
        }));
    }

    getBooksByStatus(status) {
        return this.books.filter(book => book.status === status).map(book => ({
            ...book,
            seller: this.getUserById(book.userId)
        }));
    }

    getBooksByUserId(userId) {
        return this.books.filter(book => book.userId === userId).map(book => ({
            ...book,
            seller: this.getUserById(book.userId)
        }));
    }

    getBookById(id) {
        const book = this.books.find(book => book.id === id);
        if (book) {
            return {
                ...book,
                seller: this.getUserById(book.userId)
            };
        }
        return null;
    }

    searchBooks(keyword, filters = {}) {
        let results = this.books;

        // 关键词搜索
        if (keyword) {
            const lowerKeyword = keyword.toLowerCase();
            results = results.filter(book => 
                book.bookName.toLowerCase().includes(lowerKeyword) ||
                book.author.toLowerCase().includes(lowerKeyword) ||
                book.isbn.includes(keyword) ||
                book.courseName.toLowerCase().includes(lowerKeyword)
            );
        }

        // 筛选条件
        if (filters.condition !== undefined && filters.condition !== '') {
            results = results.filter(book => book.condition == filters.condition);
        }

        if (filters.minPrice !== undefined) {
            results = results.filter(book => book.price >= filters.minPrice);
        }

        if (filters.maxPrice !== undefined) {
            results = results.filter(book => book.price <= filters.maxPrice);
        }

        if (filters.hasNote !== undefined && filters.hasNote !== '') {
            results = results.filter(book => book.hasNote == filters.hasNote);
        }

        // 只显示待交易的教材
        results = results.filter(book => book.status === 0);

        return results.map(book => ({
            ...book,
            seller: this.getUserById(book.userId)
        }));
    }

    createBook(bookData) {
        const newBook = {
            id: this.books.length + 1,
            ...bookData,
            status: 0, // 待交易
            createTime: new Date().toLocaleString('zh-CN'),
            updateTime: new Date().toLocaleString('zh-CN')
        };
        this.books.push(newBook);
        return newBook;
    }

    updateBook(id, bookData) {
        const index = this.books.findIndex(book => book.id === id);
        if (index !== -1) {
            this.books[index] = {
                ...this.books[index],
                ...bookData,
                updateTime: new Date().toLocaleString('zh-CN')
            };
            return this.books[index];
        }
        return null;
    }

    // 聊天相关方法
    getChatSessions(userId) {
        return this.chatSessions.filter(session => 
            session.buyerId === userId || session.sellerId === userId
        ).map(session => ({
            ...session,
            book: this.getBookById(session.bookId),
            otherParty: this.getUserById(
                session.buyerId === userId ? session.sellerId : session.buyerId
            )
        }));
    }

    getChatSessionById(sessionId) {
        const session = this.chatSessions.find(session => session.id === sessionId);
        if (session) {
            return {
                ...session,
                book: this.getBookById(session.bookId),
                otherParty: this.getUserById(
                    session.buyerId === this.appState?.getCurrentUser()?.id ? 
                    session.sellerId : session.buyerId
                )
            };
        }
        return null;
    }

    createOrGetChatSession(buyerId, sellerId, bookId) {
        let session = this.chatSessions.find(s => 
            s.buyerId === buyerId && s.sellerId === sellerId && s.bookId === bookId
        );

        if (!session) {
            session = {
                id: this.chatSessions.length + 1,
                buyerId,
                sellerId,
                bookId,
                lastMessage: '',
                unreadCount: 0,
                createTime: new Date().toLocaleString('zh-CN'),
                updateTime: new Date().toLocaleString('zh-CN')
            };
            this.chatSessions.push(session);
        }

        return {
            ...session,
            book: this.getBookById(bookId),
            otherParty: this.getUserById(sellerId)
        };
    }

    getChatMessages(sessionId) {
        return this.chatMessages
            .filter(message => message.sessionId === sessionId)
            .map(message => ({
                ...message,
                sender: this.getUserById(message.senderId),
                receiver: this.getUserById(message.receiverId)
            }));
    }

    sendMessage(sessionId, senderId, receiverId, content) {
        const newMessage = {
            id: this.chatMessages.length + 1,
            sessionId,
            senderId,
            receiverId,
            content,
            createTime: new Date().toLocaleString('zh-CN')
        };
        this.chatMessages.push(newMessage);

        // 更新会话的最后消息和未读计数
        const session = this.chatSessions.find(s => s.id === sessionId);
        if (session) {
            session.lastMessage = content;
            session.updateTime = new Date().toLocaleString('zh-CN');
            if (senderId !== this.appState?.getCurrentUser()?.id) {
                session.unreadCount += 1;
            }
        }

        return newMessage;
    }

    markMessagesAsRead(sessionId, userId) {
        const session = this.chatSessions.find(s => s.id === sessionId);
        if (session && session.buyerId === userId) {
            session.unreadCount = 0;
        }
    }
}

// 初始化全局状态和数据存储
const appState = new AppState();
const database = new MockDatabase();

// 工具函数
function showNotification(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);

    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.parentNode.removeChild(alertDiv);
        }
    }, 3000);
}

function formatPrice(price) {
    return `¥${parseFloat(price).toFixed(2)}`;
}

function getConditionText(condition) {
    const conditions = {
        0: '全新',
        1: '9成新',
        2: '8成新',
        3: '7成新',
        4: '7成新以下'
    };
    return conditions[condition] || '未知';
}

function getConditionClass(condition) {
    const classes = {
        0: 'condition-new',
        1: 'condition-good',
        2: 'condition-good',
        3: 'condition-fair',
        4: 'condition-fair'
    };
    return classes[condition] || 'condition-fair';
}

function getStatusText(status) {
    const statuses = {
        0: '待交易',
        1: '交易中',
        2: '交易完成'
    };
    return statuses[status] || '未知';
}

function getStatusClass(status) {
    const classes = {
        0: 'status-pending',
        1: 'status-trading',
        2: 'status-completed'
    };
    return classes[status] || 'status-pending';
}

// 页面切换功能
function showPage(pageName) {
    // 隐藏所有页面
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.style.display = 'none');

    // 显示目标页面
    const targetPage = document.getElementById(pageName + 'Page');
    if (targetPage) {
        targetPage.style.display = 'block';
        appState.currentPage = pageName;

        // 根据页面加载相应数据
        switch (pageName) {
            case 'home':
                loadHomeData();
                break;
            case 'search':
                loadSearchData();
                break;
            case 'myBooks':
                loadMyBooks();
                break;
            case 'chat':
                loadChatSessions();
                break;
            case 'profile':
                loadProfile();
                break;
        }
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    appState.updateUI();
    loadHomeData();
    setupEventListeners();
});

function setupEventListeners() {
    // 登录表单
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // 注册表单
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // 发布教材表单
    const publishForm = document.getElementById('publishForm');
    if (publishForm) {
        publishForm.addEventListener('submit', handlePublishBook);
    }

    // 图片上传
    const bookImages = document.getElementById('bookImages');
    if (bookImages) {
        bookImages.addEventListener('change', handleImageUpload);
    }

    // 搜索框回车事件
    const searchKeyword = document.getElementById('searchKeyword');
    if (searchKeyword) {
        searchKeyword.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBooks();
            }
        });
    }

    const homeSearch = document.getElementById('homeSearch');
    if (homeSearch) {
        homeSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchFromHome();
            }
        });
    }
}

// 用户管理功能
function showAuthTab(tab) {
    const tabs = document.querySelectorAll('#authTabs .nav-link');
    tabs.forEach(t => t.classList.remove('active'));
    
    event.target.classList.add('active');
    
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (tab === 'login') {
        loginForm.style.display = 'block';
        registerForm.style.display = 'none';
    } else {
        loginForm.style.display = 'none';
        registerForm.style.display = 'block';
    }
}

function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const studentId = formData.get('studentId');
    const password = formData.get('password');
    
    const user = database.validateLogin(studentId, password);
    if (user) {
        appState.setCurrentUser(user);
        showNotification('登录成功！', 'success');
        showPage('home');
        event.target.reset();
    } else {
        showNotification('学号或密码错误', 'danger');
    }
}

function handleRegister(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const username = formData.get('username');
    const studentId = formData.get('studentId');
    const password = formData.get('password');
    const phone = formData.get('phone');
    
    // 检查学号是否已存在
    if (database.getUserByStudentId(studentId)) {
        showNotification('该学号已注册', 'warning');
        return;
    }
    
    const newUser = database.createUser({
        username,
        studentId,
        password,
        phone,
        wechatAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face'
    });
    
    appState.setCurrentUser(newUser);
    showNotification('注册成功！', 'success');
    showPage('home');
    event.target.reset();
}

function logout() {
    appState.logout();
    showNotification('已退出登录', 'info');
    showPage('home');
}

function loadProfile() {
    const user = appState.getCurrentUser();
    if (!user) {
        showPage('login');
        return;
    }

    document.getElementById('profileName').textContent = user.username;
    document.getElementById('profileStudentId').textContent = `学号：${user.studentId}`;
    document.getElementById('profileAvatar').src = user.wechatAvatar;

    // 计算统计数据
    const myBooks = database.getBooksByUserId(user.id);
    const completedTransactions = myBooks.filter(book => book.status === 2).length;
    const joinDate = new Date(user.createTime);
    const today = new Date();
    const daysSinceJoin = Math.floor((today - joinDate) / (1000 * 60 * 60 * 24));

    document.getElementById('profileBooks').textContent = myBooks.length;
    document.getElementById('profileTransactions').textContent = completedTransactions;
    document.getElementById('profileJoinDate').textContent = daysSinceJoin;
}

// 首页功能
function loadHomeData() {
    // 加载统计数据
    const allBooks = database.getAllBooks();
    const totalBooks = allBooks.filter(book => book.status === 0).length;
    const totalUsers = database.users.length;
    const totalTransactions = allBooks.filter(book => book.status === 2).length;
    const todayNew = allBooks.filter(book => {
        const createDate = new Date(book.createTime);
        const today = new Date();
        return createDate.toDateString() === today.toDateString();
    }).length;

    document.getElementById('totalBooks').textContent = totalBooks;
    document.getElementById('totalUsers').textContent = totalUsers;
    document.getElementById('totalTransactions').textContent = totalTransactions;
    document.getElementById('todayNew').textContent = todayNew;

    // 加载推荐教材（最新的6本）
    const recommendedBooks = allBooks
        .filter(book => book.status === 0)
        .sort((a, b) => new Date(b.createTime) - new Date(a.createTime))
        .slice(0, 6);

    displayRecommendedBooks(recommendedBooks);
}

function displayRecommendedBooks(books) {
    const container = document.getElementById('recommendedBooks');
    if (!container) return;

    container.innerHTML = books.map(book => `
        <div class="col-lg-2 col-md-4 col-6 mb-4">
            <div class="book-card h-100" onclick="showBookDetail(${book.id})">
                <img src="${book.images[0]}" class="book-image" alt="${book.bookName}">
                <div class="book-info">
                    <h6 class="book-title">${book.bookName}</h6>
                    <p class="book-author">${book.author}</p>
                    <div class="book-price">${formatPrice(book.price)}</div>
                    <span class="book-condition ${getConditionClass(book.condition)}">
                        ${getConditionText(book.condition)}
                    </span>
                    <div class="book-contact mt-2">
                        <small>联系：${book.wechat}</small>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function searchFromHome() {
    const keyword = document.getElementById('homeSearch').value.trim();
    if (keyword) {
        showPage('search');
        document.getElementById('searchKeyword').value = keyword;
        searchBooks();
    }
}

// 搜索功能
function loadSearchData() {
    // 初始化搜索页面，显示所有可交易教材
    searchBooks();
}

function searchBooks() {
    const keyword = document.getElementById('searchKeyword').value.trim();
    const condition = document.getElementById('searchCondition').value;
    const minPrice = document.getElementById('searchMinPrice').value;
    const maxPrice = document.getElementById('searchMaxPrice').value;
    const hasNote = document.getElementById('searchHasNote').value;

    const filters = {
        condition: condition !== '' ? parseInt(condition) : undefined,
        minPrice: minPrice !== '' ? parseFloat(minPrice) : undefined,
        maxPrice: maxPrice !== '' ? parseFloat(maxPrice) : undefined,
        hasNote: hasNote !== '' ? parseInt(hasNote) : undefined
    };

    const results = database.searchBooks(keyword, filters);
    displaySearchResults(results);
}

function displaySearchResults(books) {
    const container = document.getElementById('searchResults');
    if (!container) return;

    if (books.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <div class="text-muted">
                    <i class="fas fa-search fa-3x mb-3"></i>
                    <h5>没有找到相关教材</h5>
                    <p>试试其他关键词或调整筛选条件</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = books.map(book => `
        <div class="col-lg-3 col-md-4 col-6 mb-4">
            <div class="book-card h-100" onclick="showBookDetail(${book.id})">
                <img src="${book.images[0]}" class="book-image" alt="${book.bookName}">
                <div class="book-info">
                    <h6 class="book-title">${book.bookName}</h6>
                    <p class="book-author">${book.author}</p>
                    <div class="book-price">${formatPrice(book.price)}</div>
                    <div class="book-meta">
                        <span class="book-condition ${getConditionClass(book.condition)}">
                            ${getConditionText(book.condition)}
                        </span>
                        ${book.hasNote ? '<span class="badge bg-info ms-2">有笔记</span>' : ''}
                    </div>
                    <div class="book-course">
                        <small class="text-muted">${book.courseName}</small>
                    </div>
                    <div class="book-contact mt-2">
                        <small>联系：${book.wechat}</small>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function clearSearch() {
    document.getElementById('searchKeyword').value = '';
    document.getElementById('searchCondition').value = '';
    document.getElementById('searchMinPrice').value = '';
    document.getElementById('searchMaxPrice').value = '';
    document.getElementById('searchHasNote').value = '';
    searchBooks();
}

// 教材详情功能
function showBookDetail(bookId) {
    const book = database.getBookById(bookId);
    if (!book) {
        showNotification('教材信息不存在', 'warning');
        return;
    }

    // 填充教材详情
    document.getElementById('bookDetailTitle').textContent = book.bookName;
    document.getElementById('bookDetailAuthor').textContent = book.author;
    document.getElementById('bookDetailISBN').textContent = book.isbn;
    document.getElementById('bookDetailCourse').textContent = book.courseName;
    document.getElementById('bookDetailPrice').textContent = formatPrice(book.price);
    document.getElementById('bookDetailCondition').textContent = getConditionText(book.condition);
    document.getElementById('bookDetailHasNote').textContent = book.hasNote ? '有' : '无';
    document.getElementById('bookDetailWechat').textContent = book.wechat;
    document.getElementById('bookDetailPhone').textContent = book.phone;
    document.getElementById('bookDetailSeller').textContent = book.seller.username;
    document.getElementById('bookDetailCreateTime').textContent = book.createTime;

    // 设置状态样式
    const conditionElement = document.getElementById('bookDetailCondition');
    conditionElement.className = `badge ${getConditionClass(book.condition)}`;

    // 显示图片轮播
    const carouselInner = document.getElementById('bookImagesCarousel');
    carouselInner.innerHTML = book.images.map((image, index) => `
        <div class="carousel-item ${index === 0 ? 'active' : ''}">
            <img src="${image}" class="d-block w-100" alt="${book.bookName}">
        </div>
    `).join('');

    // 设置按钮状态
    const contactSellerBtn = document.getElementById('contactSellerBtn');
    const currentUser = appState.getCurrentUser();
    
    if (currentUser) {
        if (book.userId === currentUser.id) {
            // 自己的教材
            contactSellerBtn.style.display = 'none';
        } else {
            // 其他人的教材
            contactSellerBtn.style.display = 'block';
            contactSellerBtn.onclick = () => startChat(book.id, book.userId);
        }
    } else {
        // 未登录
        contactSellerBtn.style.display = 'block';
        contactSellerBtn.onclick = () => {
            showNotification('请先登录后再联系卖家', 'warning');
            showPage('login');
        };
    }

    // 显示模态框
    const modal = new bootstrap.Modal(document.getElementById('bookDetailModal'));
    modal.show();
}

// 教材发布功能
function showPublishForm() {
    const currentUser = appState.getCurrentUser();
    if (!currentUser) {
        showNotification('请先登录后再发布教材', 'warning');
        showPage('login');
        return;
    }

    showPage('publish');
}

function handleImageUpload(event) {
    const files = event.target.files;
    const previewContainer = document.getElementById('imagePreview');
    previewContainer.innerHTML = '';

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const previewDiv = document.createElement('div');
            previewDiv.className = 'image-preview-item';
            previewDiv.innerHTML = `
                <img src="${e.target.result}" alt="预览图片">
                <button type="button" class="btn-remove-image" onclick="removeImage(this)">
                    <i class="fas fa-times"></i>
                </button>
            `;
            previewContainer.appendChild(previewDiv);
        };
        
        reader.readAsDataURL(file);
    }
}

function removeImage(button) {
    button.parentElement.remove();
}

function handlePublishBook(event) {
    event.preventDefault();
    
    const currentUser = appState.getCurrentUser();
    if (!currentUser) {
        showNotification('请先登录后再发布教材', 'warning');
        showPage('login');
        return;
    }

    const formData = new FormData(event.target);
    const bookData = {
        userId: currentUser.id,
        bookName: formData.get('bookName'),
        author: formData.get('author'),
        isbn: formData.get('isbn'),
        courseName: formData.get('courseName'),
        condition: parseInt(formData.get('condition')),
        price: parseFloat(formData.get('price')),
        hasNote: parseInt(formData.get('hasNote')),
        wechat: formData.get('wechat'),
        phone: formData.get('phone'),
        images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop'] // 模拟图片
    };

    // 验证数据
    if (!bookData.bookName || !bookData.author || !bookData.isbn || !bookData.courseName) {
        showNotification('请填写完整的教材信息', 'warning');
        return;
    }

    if (bookData.price <= 0) {
        showNotification('价格必须大于0', 'warning');
        return;
    }

    try {
        const newBook = database.createBook(bookData);
        showNotification('教材发布成功！', 'success');
        event.target.reset();
        document.getElementById('imagePreview').innerHTML = '';
        showPage('home');
    } catch (error) {
        showNotification('发布失败，请重试', 'danger');
        console.error('发布教材错误:', error);
    }
}

// 我的教材功能
function loadMyBooks() {
    const currentUser = appState.getCurrentUser();
    if (!currentUser) {
        showNotification('请先登录', 'warning');
        showPage('login');
        return;
    }

    const myBooks = database.getBooksByUserId(currentUser.id);
    displayMyBooks(myBooks);
}

function displayMyBooks(books) {
    const container = document.getElementById('myBooksList');
    if (!container) return;

    if (books.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <div class="text-muted">
                    <i class="fas fa-book fa-3x mb-3"></i>
                    <h5>您还没有发布任何教材</h5>
                    <p>点击发布按钮开始分享您的教材</p>
                    <button class="btn btn-primary" onclick="showPublishForm()">
                        <i class="fas fa-plus"></i> 发布教材
                    </button>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = books.map(book => `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="book-card h-100">
                <img src="${book.images[0]}" class="book-image" alt="${book.bookName}">
                <div class="book-info">
                    <h6 class="book-title">${book.bookName}</h6>
                    <p class="book-author">${book.author}</p>
                    <div class="book-price">${formatPrice(book.price)}</div>
                    <div class="book-meta">
                        <span class="book-condition ${getConditionClass(book.condition)}">
                            ${getConditionText(book.condition)}
                        </span>
                        <span class="book-status ${getStatusClass(book.status)}">
                            ${getStatusText(book.status)}
                        </span>
                    </div>
                    <div class="book-course">
                        <small class="text-muted">${book.courseName}</small>
                    </div>
                    <div class="book-actions mt-3">
                        <button class="btn btn-sm btn-outline-primary me-2" onclick="editBook(${book.id})">
                            <i class="fas fa-edit"></i> 编辑
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteBook(${book.id})">
                            <i class="fas fa-trash"></i> 删除
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function editBook(bookId) {
    showNotification('编辑功能开发中...', 'info');
}

function deleteBook(bookId) {
    if (confirm('确定要删除这本教材吗？')) {
        showNotification('删除功能开发中...', 'info');
    }
}

// 聊天功能
function startChat(bookId, sellerId) {
    const currentUser = appState.getCurrentUser();
    if (!currentUser) {
        showNotification('请先登录后再联系卖家', 'warning');
        showPage('login');
        return;
    }

    if (currentUser.id === sellerId) {
        showNotification('这是您自己的教材', 'info');
        return;
    }

    // 创建或获取聊天会话
    const session = database.createOrGetChatSession(currentUser.id, sellerId, bookId);
    if (session) {
        appState.currentChatSession = session;
        showPage('chatDetail');
        loadChatMessages(session.id);
    }
}

function loadChatSessions() {
    const currentUser = appState.getCurrentUser();
    if (!currentUser) {
        showNotification('请先登录', 'warning');
        showPage('login');
        return;
    }

    const sessions = database.getChatSessions(currentUser.id);
    displayChatSessions(sessions);
}

function displayChatSessions(sessions) {
    const container = document.getElementById('chatSessions');
    if (!container) return;

    if (sessions.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <div class="text-muted">
                    <i class="fas fa-comments fa-3x mb-3"></i>
                    <h5>暂无聊天记录</h5>
                    <p>当您联系卖家时，聊天记录会显示在这里</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = sessions.map(session => `
        <div class="col-12 mb-3">
            <div class="chat-session-item" onclick="openChatSession(${session.id})">
                <div class="d-flex align-items-center">
                    <img src="${session.otherParty.wechatAvatar}" class="rounded-circle me-3" width="50" height="50" alt="${session.otherParty.username}">
                    <div class="flex-grow-1">
                        <h6 class="mb-1">${session.otherParty.username}</h6>
                        <p class="text-muted mb-1">${session.book.bookName}</p>
                        <small class="text-muted">${session.lastMessage}</small>
                    </div>
                    <div class="text-end">
                        <small class="text-muted">${new Date(session.updateTime).toLocaleDateString()}</small>
                        ${session.unreadCount > 0 ? 
                            `<span class="badge bg-danger">${session.unreadCount}</span>` : 
                            ''
                        }
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function openChatSession(sessionId) {
    const session = database.getChatSessionById(sessionId);
    if (session) {
        appState.currentChatSession = session;
        showPage('chatDetail');
        loadChatMessages(sessionId);
        
        // 标记消息为已读
        const currentUser = appState.getCurrentUser();
        if (currentUser) {
            database.markMessagesAsRead(sessionId, currentUser.id);
        }
    }
}

function loadChatMessages(sessionId) {
    const messages = database.getChatMessages(sessionId);
    displayChatMessages(messages);
}

function displayChatMessages(messages) {
    const container = document.getElementById('chatMessages');
    if (!container) return;

    const currentUser = appState.getCurrentUser();
    if (!currentUser) return;

    container.innerHTML = messages.map(message => `
        <div class="chat-message ${message.senderId === currentUser.id ? 'sent' : 'received'}">
            <div class="message-bubble">
                <p class="mb-1">${message.content}</p>
                <small class="text-muted">${new Date(message.createTime).toLocaleTimeString()}</small>
            </div>
        </div>
    `).join('');

    // 滚动到底部
    container.scrollTop = container.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById('messageInput');
    const content = input.value.trim();
    
    if (!content) return;

    const currentUser = appState.getCurrentUser();
    if (!currentUser || !appState.currentChatSession) return;

    const session = appState.currentChatSession;
    const receiverId = currentUser.id === session.buyerId ? session.sellerId : session.buyerId;

    database.sendMessage(session.id, currentUser.id, receiverId, content);
    input.value = '';
    
    // 重新加载消息
    loadChatMessages(session.id);
}

function goBackToChatList() {
    showPage('chat');
}

// 页面切换功能（更新）
function showPage(pageName) {
    // 隐藏所有页面
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.style.display = 'none');

    // 显示目标页面
    const targetPage = document.getElementById(pageName + 'Page');
    if (targetPage) {
        targetPage.style.display = 'block';
        appState.currentPage = pageName;

        // 根据页面加载相应数据
        switch (pageName) {
            case 'home':
                loadHomeData();
                break;
            case 'search':
                loadSearchData();
                break;
            case 'myBooks':
                loadMyBooks();
                break;
            case 'chat':
                loadChatSessions();
                break;
            case 'chatDetail':
                // 聊天详情页面在打开时已经加载了数据
                break;
            case 'profile':
                loadProfile();
                break;
            case 'publish':
                // 发布页面不需要额外数据加载
                break;
            case 'login':
                // 登录页面不需要额外数据加载
                break;
        }
    }
}

// 更新全局变量
window.showPage = showPage;
window.showBookDetail = showBookDetail;
window.searchBooks = searchBooks;
window.searchFromHome = searchFromHome;
window.showAuthTab = showAuthTab;
window.logout = logout;
window.clearSearch = clearSearch;
window.showPublishForm = showPublishForm;
window.handleImageUpload = handleImageUpload;
window.removeImage = removeImage;
window.editBook = editBook;
window.deleteBook = deleteBook;
window.startChat = startChat;
window.openChatSession = openChatSession;
window.sendMessage = sendMessage;
window.goBackToChatList = goBackToChatList;