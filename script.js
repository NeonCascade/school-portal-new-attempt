// ==================== Shared Functions ====================
function initializeTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.body.classList.toggle('dark-theme', savedTheme === 'dark');
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.textContent = savedTheme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
  }
}

// ==================== Home Page ====================
function greeting() {
  const welcomeElement = document.getElementById('welcome-message');
  if (welcomeElement) {
    welcomeElement.textContent = "Welcome, Amina!";
    welcomeElement.style.animation = "fadeIn 1.5s ease";
  }
}

// ==================== Profile Page ====================
function setupProfilePage() {
  // Ensure elements exist before adding event listeners
  const contactInfoElement = document.getElementById('contact-info');
  const showEmailBtn = document.getElementById('show-email');
  const showPhoneBtn = document.getElementById('show-phone');
  const hideContactBtn = document.getElementById('hide-contact');
  const statusUpdateBtn = document.getElementById('update-status-btn');

  // Contact info toggles
  if (showEmailBtn && contactInfoElement) {
    showEmailBtn.addEventListener('click', function() {
      contactInfoElement.textContent = 'amina@school.edu';
      updateStatusMessage('Email displayed');
    });
  }

  if (showPhoneBtn && contactInfoElement) {
    showPhoneBtn.addEventListener('click', function() {
      contactInfoElement.textContent = '555-123-4567';
      updateStatusMessage('Phone displayed');
    });
  }

  if (hideContactBtn && contactInfoElement) {
    hideContactBtn.addEventListener('click', function() {
      contactInfoElement.textContent = '';
      updateStatusMessage('Contact hidden');
    });
  }

  // Status update
  if (statusUpdateBtn) {
    statusUpdateBtn.addEventListener('click', function() {
      const statusInput = document.getElementById('status-input');
      const studentStatus = document.getElementById('student-status');
      
      if (statusInput && studentStatus) {
        const newStatus = statusInput.value.trim();
        if (newStatus) {
          studentStatus.textContent = newStatus;
          updateStatusMessage('Status updated');
          localStorage.setItem('studentStatus', newStatus);
        }
      }
    });
  }

  // Load saved status
  const savedStatus = localStorage.getItem('studentStatus');
  const studentStatusElement = document.getElementById('student-status');
  if (savedStatus && studentStatusElement) {
    studentStatusElement.textContent = savedStatus;
  }
}

function updateStatusMessage(message) {
  const profileInfo = document.querySelector('.profile-info');
  if (!profileInfo) return;

  const statusElement = document.createElement('div');
  statusElement.className = 'status-message';
  statusElement.textContent = message;
  profileInfo.appendChild(statusElement);
  
  setTimeout(() => {
    statusElement.remove();
  }, 2000);
}

// ==================== Courses Page ====================
let courses = JSON.parse(localStorage.getItem('courses')) || [
  { id: 1, name: 'Math 101', grade: '10', description: 'Basic algebra and geometry principles' },
  { id: 2, name: 'History 201', grade: '11', description: 'World history from 1500 to present' },
  { id: 3, name: 'Biology 101', grade: '10', description: 'Introduction to cellular biology' },
  { id: 4, name: 'Literature 211', grade: '11', description: 'American literature survey' }
];

function setupCoursesPage() {
  renderCourses(courses);

  // Course details buttons (delegated event)
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('details-btn')) {
      const courseId = parseInt(e.target.dataset.id);
      const course = courses.find(c => c.id === courseId);
      if (course) {
        showCourseDetails(course);
      }
    }
  });

  // Add new course
  const addCourseForm = document.getElementById('add-course-form');
  if (addCourseForm) {
    addCourseForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const nameInput = document.getElementById('course-name');
      const gradeSelect = document.getElementById('course-grade');
      
      if (nameInput && gradeSelect) {
        const name = nameInput.value.trim();
        const grade = gradeSelect.value;
        
        if (name && grade) {
          const newCourse = {
            id: Date.now(),
            name,
            grade,
            description: 'New course description'
          };
          
          courses.push(newCourse);
          saveCourses();
          renderCourses(courses);
          this.reset();
          
          // Animation for new course
          const lastCourse = document.querySelector('.course:last-child');
          if (lastCourse) {
            lastCourse.style.animation = 'highlight 1.5s';
          }
        } else {
          alert('Please fill in all fields');
        }
      }
    });
  }

  // Filter buttons
  const filterAllBtn = document.getElementById('filter-all');
  const filterGrade10Btn = document.getElementById('filter-grade10');
  const filterGrade11Btn = document.getElementById('filter-grade11');

  if (filterAllBtn) {
    filterAllBtn.addEventListener('click', () => renderCourses(courses));
  }
  if (filterGrade10Btn) {
    filterGrade10Btn.addEventListener('click', () => {
      renderCourses(courses.filter(c => c.grade === '10'));
    });
  }
  if (filterGrade11Btn) {
    filterGrade11Btn.addEventListener('click', () => {
      renderCourses(courses.filter(c => c.grade === '11'));
    });
  }

  // Search functionality
  const searchInput = document.getElementById('search');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      const searchTerm = this.value.toLowerCase();
      renderCourses(courses.filter(c => 
        c.name.toLowerCase().includes(searchTerm) ||
        c.description.toLowerCase().includes(searchTerm)
      )); // I added an extra paranthesis here
    });
  }
}

function renderCourses(coursesToRender) {
  const container = document.getElementById('courses-container');
  if (!container) return;
  
  container.innerHTML = coursesToRender.map(course => `
    <div class="course" data-grade="${course.grade}">
      <h3>${course.name}</h3>
      <p class="course-grade">Grade ${course.grade}</p>
      <button class="details-btn" 
              data-id="${course.id}">
        Show Details
      </button>
    </div>
  `).join('');
}

function showCourseDetails(course) {
  const detailsHtml = `
    <div class="course-details">
      <h3>${course.name}</h3>
      <p><strong>Grade:</strong> ${course.grade}</p>
      <p><strong>Description:</strong> ${course.description}</p>
      <button class="close-details">Close</button>
    </div>
  `;
  
  const detailsOverlay = document.createElement('div');
  detailsOverlay.className = 'details-overlay';
  detailsOverlay.innerHTML = detailsHtml;
  document.body.appendChild(detailsOverlay);
  
  detailsOverlay.querySelector('.close-details').addEventListener('click', () => {
    detailsOverlay.remove();
  });
}

function saveCourses() {
  localStorage.setItem('courses', JSON.stringify(courses));
}

// ==================== Contact Page ====================
function setupContactPage() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;
  
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const message = document.getElementById('message')?.value.trim();
    
    if (name && email && message) {
      // Save contact (bonus)
      const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
      contacts.push({ name, email, message, date: new Date().toISOString() });
      localStorage.setItem('contacts', JSON.stringify(contacts));
      
      // Show success animation
      const submitBtn = document.querySelector('#contact-form button[type="submit"]');
      if (submitBtn) {
        submitBtn.textContent = '✓ Sent!';
        submitBtn.style.backgroundColor = '#4CAF50';
        
        setTimeout(() => {
          this.reset();
          submitBtn.textContent = 'Send Message';
          submitBtn.style.backgroundColor = '';
        }, 2000);
      }
    } else {
      alert('Please fill in all fields');
    }
  });
}

// ==================== Theme Toggle ====================
function setupThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      document.body.classList.toggle('dark-theme');
      const isDark = document.body.classList.contains('dark-theme');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      this.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    });
  }
}

// ==================== Initialize Page ====================
document.addEventListener('DOMContentLoaded', function() {
  initializeTheme();
  setupThemeToggle();
  
  // Page-specific initialization
  greeting();
  
  // Check which page we're on
  const path = window.location.pathname;
  const page = path.split('/').pop();
  
  if (page === 'profile.html' || document.querySelector('.profile-page')) {
    setupProfilePage();
  }
  else if (page === 'courses.html' || document.querySelector('.courses-page')) {
    setupCoursesPage();
  }
  else if (page === 'contact.html' || document.querySelector('.contact-page')) {
    setupContactPage();
  }
});