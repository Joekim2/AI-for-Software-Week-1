// Sample course data with 6 courses
const sampleCourses = [
    {
        id: 1,
        title: "JavaScript Fundamentals",
        shortDescription: "Learn the basics of JavaScript programming",
        fullDescription: "This comprehensive course covers all the fundamental concepts of JavaScript, including variables, data types, functions, and control structures. Perfect for beginners who want to start their web development journey.",
        level: "Beginner",
        estimatedTime: "8 hours",
        lessons: [
            "Introduction to JavaScript",
            "Variables and Data Types",
            "Operators and Expressions",
            "Control Structures",
            "Functions",
            "Arrays and Objects",
            "DOM Manipulation",
            "Event Handling"
        ]
    },
    {
        id: 2,
        title: "CSS Mastery",
        shortDescription: "Master modern CSS techniques and layouts",
        fullDescription: "Dive deep into modern CSS including Flexbox, Grid, animations, and responsive design. Learn how to create beautiful, maintainable stylesheets and understand CSS best practices.",
        level: "Intermediate",
        estimatedTime: "10 hours",
        lessons: [
            "CSS Box Model",
            "Flexbox Layout",
            "CSS Grid",
            "Responsive Design",
            "CSS Variables",
            "Transforms and Transitions",
            "Animations",
            "CSS Architecture"
        ]
    },
    {
        id: 3,
        title: "Advanced React Patterns",
        shortDescription: "Advanced techniques for React development",
        fullDescription: "Take your React skills to the next level with advanced patterns, performance optimization, state management, and testing strategies. For developers who already know React basics.",
        level: "Advanced",
        estimatedTime: "12 hours",
        lessons: [
            "React Hooks Deep Dive",
            "Context API Patterns",
            "Performance Optimization",
            "Error Boundaries",
            "Higher-Order Components",
            "Render Props",
            "Testing React Apps",
            "State Management"
        ]
    },
    {
        id: 4,
        title: "Web Accessibility",
        shortDescription: "Build accessible web applications for everyone",
        fullDescription: "Learn how to create web applications that are accessible to all users, including those with disabilities. Cover WCAG guidelines, ARIA attributes, and testing methodologies.",
        level: "Intermediate",
        estimatedTime: "6 hours",
        lessons: [
            "Introduction to Web Accessibility",
            "Semantic HTML",
            "ARIA Attributes",
            "Keyboard Navigation",
            "Screen Readers",
            "Color and Contrast",
            "Testing Accessibility",
            "Accessibility Laws"
        ]
    },
    {
        id: 5,
        title: "Node.js Backend Development",
        shortDescription: "Build scalable server-side applications with Node.js",
        fullDescription: "Master Node.js from fundamentals to advanced topics. Learn to build RESTful APIs, work with databases, handle authentication, and deploy your applications to production.",
        level: "Intermediate",
        estimatedTime: "14 hours",
        lessons: [
            "Node.js Fundamentals",
            "Modules and NPM",
            "Express.js Framework",
            "RESTful API Design",
            "Database Integration",
            "Authentication & Authorization",
            "Error Handling",
            "Deployment & DevOps"
        ]
    },
    {
        id: 6,
        title: "UI/UX Design Principles",
        shortDescription: "Create beautiful and user-friendly interfaces",
        fullDescription: "Learn the principles of great UI/UX design. Understand user psychology, create wireframes and prototypes, conduct user testing, and design interfaces that users love.",
        level: "Beginner",
        estimatedTime: "7 hours",
        lessons: [
            "Introduction to UI/UX",
            "User Research Methods",
            "Wireframing & Prototyping",
            "Visual Design Principles",
            "Interaction Design",
            "Usability Testing",
            "Design Systems",
            "Tools & Software"
        ]
    }
];

// App State
const state = {
    currentView: 'courses', // 'courses' or 'courseDetail'
    currentCourse: null,
    userProgress: {},
    currentUser: null,
    filteredCourses: []
};

// LocalStorage Keys
const STORAGE_KEYS = {
    USER_PROGRESS: 'learnhub_user_progress',
    CURRENT_USER: 'learnhub_current_user',
    USERS: 'learnhub_users'
};

// DOM Elements
const elements = {
    coursesView: document.getElementById('coursesView'),
    courseDetailView: document.getElementById('courseDetailView'),
    coursesList: document.getElementById('coursesList'),
    courseDetailTitle: document.getElementById('courseDetailTitle'),
    courseDetailDescription: document.getElementById('courseDetailDescription'),
    courseLevel: document.getElementById('courseLevel'),
    courseTime: document.getElementById('courseTime'),
    lessonsList: document.getElementById('lessonsList'),
    progressText: document.getElementById('progressText'),
    progressFill: document.getElementById('progressFill'),
    completeCourseBtn: document.getElementById('completeCourseBtn'),
    backBtn: document.getElementById('backBtn'),
    loginBtn: document.getElementById('loginBtn'),
    loginModal: document.getElementById('loginModal'),
    loginForm: document.getElementById('loginForm'),
    searchInput: document.getElementById('searchInput'),
    celebration: document.getElementById('celebration')
};

// Initialize the application
function init() {
    loadUserProgress();
    setupEventListeners();
    renderCourses();
    
    // Check if user is logged in (for future enhancement)
    const savedUser = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (savedUser) {
        state.currentUser = JSON.parse(savedUser);
        updateLoginButton();
    }
}

// Load user progress from localStorage
function loadUserProgress() {
    const savedProgress = localStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
    if (savedProgress) {
        state.userProgress = JSON.parse(savedProgress);
    } else {
        // Initialize empty progress for all courses
        sampleCourses.forEach(course => {
            state.userProgress[course.id] = {
                completed: false,
                completedLessons: Array(course.lessons.length).fill(false)
            };
        });
        saveUserProgress();
    }
}

// Save user progress to localStorage
function saveUserProgress() {
    localStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(state.userProgress));
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    elements.backBtn.addEventListener('click', showCoursesView);
    elements.loginBtn.addEventListener('click', showLoginModal);
    
    // Forms
    elements.loginForm.addEventListener('submit', handleLogin);
    elements.searchInput.addEventListener('input', handleSearch);
    
    // Course completion
    elements.completeCourseBtn.addEventListener('click', toggleCourseCompletion);
    
    // Close modal when clicking outside
    elements.loginModal.addEventListener('click', (e) => {
        if (e.target === elements.loginModal) {
            hideLoginModal();
        }
    });
}

// Render courses list
function renderCourses() {
    const coursesToRender = state.filteredCourses.length > 0 ? state.filteredCourses : sampleCourses;
    
    elements.coursesList.innerHTML = coursesToRender.map(course => {
        const progress = state.userProgress[course.id];
        const completedLessonsCount = progress ? progress.completedLessons.filter(Boolean).length : 0;
        const totalLessons = course.lessons.length;
        const progressPercent = totalLessons > 0 ? (completedLessonsCount / totalLessons) * 100 : 0;
        const isCompleted = progress ? progress.completed : false;
        
        return `
            <div class="course-card ${isCompleted ? 'completed' : ''}" 
                 data-course-id="${course.id}"
                 tabindex="0"
                 role="button"
                 aria-label="View ${course.title} course">
                <div class="course-card-header">
                    <div>
                        <h3>${course.title}</h3>
                        <p>${course.shortDescription}</p>
                    </div>
                    ${isCompleted ? '<span class="badge badge-success">Completed</span>' : ''}
                </div>
                <div class="course-meta">
                    <span class="badge">${course.level}</span>
                    <span class="badge badge-secondary">${course.estimatedTime}</span>
                </div>
                <div class="progress-container">
                    <div class="progress-text">
                        ${completedLessonsCount}/${totalLessons} lessons completed
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progressPercent}%"></div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Add click listeners to course cards
    document.querySelectorAll('.course-card').forEach(card => {
        card.addEventListener('click', () => showCourseDetail(parseInt(card.dataset.courseId)));
        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showCourseDetail(parseInt(card.dataset.courseId));
            }
        });
    });
}

// Show course detail view
function showCourseDetail(courseId) {
    const course = sampleCourses.find(c => c.id === courseId);
    if (!course) return;
    
    state.currentCourse = course;
    const progress = state.userProgress[course.id];
    
    // Update course info
    elements.courseDetailTitle.textContent = course.title;
    elements.courseDetailDescription.textContent = course.fullDescription;
    elements.courseLevel.textContent = course.level;
    elements.courseTime.textContent = course.estimatedTime;
    
    // Update progress
    updateCourseProgress();
    
    // Render lessons
    renderLessons();
    
    // Update complete button
    updateCompleteButton();
    
    // Switch views with animation
    elements.coursesView.style.opacity = '0';
    setTimeout(() => {
        elements.coursesView.classList.add('hidden');
        elements.courseDetailView.classList.remove('hidden');
        elements.courseDetailView.style.opacity = '0';
        setTimeout(() => {
            elements.courseDetailView.style.opacity = '1';
        }, 50);
    }, 300);
    
    state.currentView = 'courseDetail';
}

// Render lessons list
function renderLessons() {
    const course = state.currentCourse;
    const progress = state.userProgress[course.id];
    
    elements.lessonsList.innerHTML = course.lessons.map((lesson, index) => {
        const isCompleted = progress.completedLessons[index];
        
        return `
            <div class="lesson-item ${isCompleted ? 'completed' : ''}">
                <input type="checkbox" 
                       class="lesson-checkbox" 
                       data-lesson-index="${index}"
                       ${isCompleted ? 'checked' : ''}
                       aria-label="${isCompleted ? 'Mark as incomplete' : 'Mark as complete'} ${lesson}">
                <span class="lesson-title">${lesson}</span>
            </div>
        `;
    }).join('');
    
    // Add event listeners to checkboxes
    document.querySelectorAll('.lesson-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', handleLessonToggle);
    });
}

// Handle lesson completion toggle
function handleLessonToggle(e) {
    const lessonIndex = parseInt(e.target.dataset.lessonIndex);
    const courseId = state.currentCourse.id;
    const progress = state.userProgress[courseId];
    
    progress.completedLessons[lessonIndex] = e.target.checked;
    
    // Check if all lessons are completed
    const allCompleted = progress.completedLessons.every(Boolean);
    progress.completed = allCompleted;
    
    saveUserProgress();
    updateCourseProgress();
    updateCompleteButton();
    
    // Add animation feedback
    elements.progressFill.classList.add('progress-update');
    setTimeout(() => {
        elements.progressFill.classList.remove('progress-update');
    }, 500);
    
    // Celebration animation when course is completed
    if (allCompleted && e.target.checked) {
        triggerCelebration();
    }
}

// Update course progress display
function updateCourseProgress() {
    const course = state.currentCourse;
    const progress = state.userProgress[course.id];
    const completedLessonsCount = progress.completedLessons.filter(Boolean).length;
    const totalLessons = course.lessons.length;
    const progressPercent = (completedLessonsCount / totalLessons) * 100;
    
    elements.progressText.textContent = `${Math.round(progressPercent)}% Complete`;
    elements.progressFill.style.width = `${progressPercent}%`;
}

// Update complete course button
function updateCompleteButton() {
    const course = state.currentCourse;
    const progress = state.userProgress[course.id];
    
    if (progress.completed) {
        elements.completeCourseBtn.textContent = 'Course Completed ✓';
        elements.completeCourseBtn.classList.add('btn-success');
        elements.completeCourseBtn.classList.remove('btn-primary');
    } else {
        elements.completeCourseBtn.textContent = 'Mark as Completed';
        elements.completeCourseBtn.classList.add('btn-primary');
        elements.completeCourseBtn.classList.remove('btn-success');
    }
}

// Toggle course completion
function toggleCourseCompletion() {
    const course = state.currentCourse;
    const progress = state.userProgress[course.id];
    
    if (!progress.completed) {
        // Mark all lessons as completed
        progress.completedLessons = Array(course.lessons.length).fill(true);
        progress.completed = true;
        triggerCelebration();
    } else {
        // Ask for confirmation before un-completing
        if (confirm('Are you sure you want to mark this course as incomplete? This will uncheck all lessons.')) {
            progress.completedLessons = Array(course.lessons.length).fill(false);
            progress.completed = false;
        } else {
            return;
        }
    }
    
    saveUserProgress();
    updateCourseProgress();
    renderLessons();
    updateCompleteButton();
    
    // Refresh courses list if we're going back
    renderCourses();
}

// Show courses view (navigation back from detail)
function showCoursesView() {
    elements.courseDetailView.style.opacity = '0';
    setTimeout(() => {
        elements.courseDetailView.classList.add('hidden');
        elements.coursesView.classList.remove('hidden');
        elements.coursesView.style.opacity = '0';
        setTimeout(() => {
            elements.coursesView.style.opacity = '1';
        }, 50);
    }, 300);
    
    state.currentView = 'courses';
    state.currentCourse = null;
    
    // Refresh courses to show updated progress
    renderCourses();
}

// Handle search
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        state.filteredCourses = [];
    } else {
        state.filteredCourses = sampleCourses.filter(course =>
            course.title.toLowerCase().includes(searchTerm) ||
            course.shortDescription.toLowerCase().includes(searchTerm) ||
            course.level.toLowerCase().includes(searchTerm)
        );
    }
    
    renderCourses();
}

// Login functionality (minimal implementation)
function showLoginModal() {
    elements.loginModal.classList.remove('hidden');
}

function hideLoginModal() {
    elements.loginModal.classList.add('hidden');
    elements.loginForm.reset();
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (email && password) {
        // Simple demo login - in real app, this would be proper authentication
        state.currentUser = { email, name: email.split('@')[0] };
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(state.currentUser));
        
        updateLoginButton();
        hideLoginModal();
        
        alert(`Welcome back, ${state.currentUser.name}! (This is a demo - no real authentication)`);
    }
}

function updateLoginButton() {
    if (state.currentUser) {
        elements.loginBtn.textContent = `Logout (${state.currentUser.name})`;
        elements.loginBtn.onclick = handleLogout;
    } else {
        elements.loginBtn.textContent = 'Login';
        elements.loginBtn.onclick = showLoginModal;
    }
}

function handleLogout() {
    state.currentUser = null;
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    updateLoginButton();
    alert('Logged out successfully!');
}

// Celebration animation for course completion
function triggerCelebration() {
    elements.celebration.classList.remove('hidden');
    elements.celebration.innerHTML = '';
    
    // Create confetti elements
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.background = getRandomColor();
        elements.celebration.appendChild(confetti);
    }
    
    // Hide celebration after animation
    setTimeout(() => {
        elements.celebration.classList.add('hidden');
    }, 3000);
}

function getRandomColor() {
    const colors = [
        '#4361ee', '#7209b7', '#3a0ca3', '#4cc9f0', 
        '#f72585', '#4895ef', '#560bad', '#b5179e'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);