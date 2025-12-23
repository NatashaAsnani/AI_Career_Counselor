
const RECOMMENDATIONS = {
  "Programming / Software": {
    careers: [
      { title: "Software Engineer", reason: "Strong programming focus, high demand" },
      { title: "Frontend Developer", reason: "Matches web & UI skills" },
      { title: "Backend Developer", reason: "Server-side & APIs" }
    ],
    roadmap: {
      steps: ["Learn Fundamentals", "Build Projects", "Master Frameworks", "Get Certified", "Job Search"],
      timeline: [1, 3, 6, 9, 12], // months
      details: [
        "Learn JavaScript/Python basics, Data Structures",
        "Build 2-3 portfolio projects (Todo app, API, etc.)",
        "Master React/Node.js or Django/Spring Boot",
        "Get AWS/Google Cloud certification",
        "Prepare resume, apply to 50+ companies"
      ]
    }
  },

  "Design (UI/UX, Graphic)": {
    careers: [
      { title: "UI/UX Designer", reason: "Design + user research" },
      { title: "Product Designer", reason: "Combines design and business thinking" }
    ],
    roadmap: {
      steps: ["Learn Tools", "Study Theory", "Build Portfolio", "User Research", "Get Hired"],
      timeline: [1, 2, 4, 6, 8],
      details: [
        "Master Figma, Adobe XD, Sketch",
        "Study color theory, typography, design principles",
        "Create 3-5 case studies for portfolio",
        "Learn user testing & research methods",
        "Network on Dribbble, Behance, LinkedIn"
      ]
    }
  },

  "Web development": {
    careers: [
      { title: "Full-stack Developer", reason: "Both frontend and backend" },
      { title: "React Developer", reason: "Modern front-end demand" }
    ],
    roadmap: {
      steps: ["HTML/CSS/JS", "Frontend Framework", "Backend", "Database", "Deployment"],
      timeline: [1, 2, 4, 5, 6],
      details: [
        "Master HTML5, CSS3, JavaScript ES6+",
        "Learn React.js/Vue.js with state management",
        "Node.js/Express or Python/Django",
        "MySQL/MongoDB database design",
        "Deploy on Vercel, Netlify, AWS"
      ]
    }
  },

  "Data Science / AI": {
    careers: [
      { title: "Data Scientist", reason: "Analyze data for insights" },
      { title: "Machine Learning Engineer", reason: "Build AI systems" }
    ],
    roadmap: {
      steps: ["Python Basics", "Data Analysis", "ML Algorithms", "Deep Learning", "Projects"],
      timeline: [1, 2, 4, 6, 8],
      details: [
        "Learn Python, NumPy, Pandas",
        "Master data visualization (Matplotlib, Seaborn)",
        "Study ML algorithms (Regression, Classification)",
        "Learn TensorFlow/PyTorch for deep learning",
        "Build 2-3 Kaggle projects"
      ]
    }
  },

  "Medical": {
    careers: [
      { title: "Doctor (specialize)", reason: "Core medical career" },
      { title: "Medical Researcher", reason: "Combine research & healthcare" }
    ],
    roadmap: {
      steps: ["Pre-Med", "Medical School", "Residency", "Specialization", "Practice"],
      timeline: [24, 48, 72, 96, 120],
      details: [
        "Complete bachelor's in pre-medical studies",
        "4 years medical school (MD/MBBS)",
        "3-7 years residency program",
        "Choose specialization & fellowship",
        "Start practice or join hospital"
      ]
    }
  },

   "Engineering": {
    careers: [
      { title: "Civil/Mechanical/Electrical Engineer", reason: "Industry specific pathways" },
      { title: "Systems Engineer", reason: "Integrates hardware & software" }
    ],
    roadmap: {
      steps: ["Degree Completion", "Internship", "Certifications", "Specialization", "Job Placement"],
      timeline: [24, 30, 36, 42, 48],
      details: [
        "Complete 4-year engineering degree",
        "6-month industry internship",
        "Get professional certifications",
        "Choose specialization area",
        "Apply for engineering positions"
      ]
    }
  },

  "Marketing": {
    careers: [
      { title: "Digital Marketer", reason: "Online campaigns & analytics" },
      { title: "Content Strategist", reason: "Content + SEO" }
    ],
    roadmap: {
      steps: ["Learn Basics", "Tools Mastery", "Portfolio", "Certifications", "Job Search"],
      timeline: [1, 2, 3, 4, 6],
      details: [
        "Learn SEO, SEM, Social Media basics",
        "Master Google Analytics, Facebook Ads",
        "Create marketing campaign portfolio",
        "Get Google/HubSpot certifications",
        "Apply to marketing agencies"
      ]
    }
  },

  "Finance": {
    careers: [
      { title: "Financial Analyst", reason: "Numbers + business insight" },
      { title: "Investment Analyst", reason: "Markets & research" }
    ],
    roadmap: {
      steps: ["Education", "CFA Level 1", "Internship", "CFA Level 2", "Full-time"],
      timeline: [12, 18, 24, 30, 36],
      details: [
        "Complete finance/accounting degree",
        "Pass CFA Level 1 exam",
        "Complete finance internship",
        "Pass CFA Level 2 exam",
        "Apply for analyst positions"
      ]
    }
  },

  "Education": {
    careers: [
      { title: "Educational Content Creator", reason: "Teach & create courses" },
      { title: "Academic Researcher", reason: "Research & teaching" }
    ],
    roadmap: {
      steps: ["Content Creation", "Platform Setup", "Audience Building", "Monetization", "Growth"],
      timeline: [1, 2, 4, 6, 9],
      details: [
        "Create first educational videos/articles",
        "Setup YouTube/Udemy platform",
        "Build 1000+ subscriber audience",
        "Add paid courses/memberships",
        "Expand to multiple subjects"
      ]
    }
  },

  "General Counseling": {
    careers: [
      { title: "Career Counselor", reason: "Guide students & professionals" },
      { title: "Education Consultant", reason: "Advising on study plans" }
    ],
    roadmap: {
      steps: ["Training", "Certification", "Practice", "Networking", "Establishment"],
      timeline: [6, 12, 18, 24, 30],
      details: [
        "Complete counseling training course",
        "Get career counseling certification",
        "Practice with mock sessions",
        "Network with educational institutes",
        "Establish private practice"
      ]
    }
  }
};


window.RECOMMENDATIONS = RECOMMENDATIONS;

/* --------------- Utilities --------------- */
function saveUserToStorage(user) {
  const all = JSON.parse(localStorage.getItem("users") || "[]");
  all.push(user);
  localStorage.setItem("users", JSON.stringify(all));
}

function findUserByEmail(email) {
  const all = JSON.parse(localStorage.getItem("users") || "[]");
  return all.find(u => u.email === email);
}

function isAdminUser() {
  const session = getSession();
  if (!session) return false;
  
  // Check multiple ways
  const isAdmin = localStorage.getItem("isAdmin") === "true" || session.email === "admin@career.com";
  return isAdmin;
}

function setSession(user) {
  localStorage.setItem("session", JSON.stringify({
    email: user.email,
    name: user.name,
    isAdmin: user.email === "admin@gmail.com"
  }));
}


function clearSession() {
  localStorage.removeItem("session");
}

function getSession() {
  return JSON.parse(localStorage.getItem("session") || "null");
}

/* --------------- Validation Functions --------------- */
const COMMON_PASSWORDS = [
  "password", "123456", "12345678", "123456789", "12345",
  "qwerty", "abc123", "password1", "admin", "welcome"
];

function validateName(name) {
  if (!name || name.trim().length === 0) return "Name is required";
  if (name.trim().length < 2) return "Name must be at least 2 characters";
  if (!/^[a-zA-Z\s]+$/.test(name)) return "Name can only contain letters and spaces";
  return "";
}

function validateEmail(email) {
  if (!email || email.trim().length === 0) return "Email is required";
  
  email = email.trim().toLowerCase();
  
  if (/\s/.test(email)) return "Email cannot contain spaces";
  if (email.length > 254) return "Email is too long (max 254 characters)";
  
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) return "Please enter a valid email (example: user@domain.com)";
  
  const localPart = email.split('@')[0];
  if (!/^[a-zA-Z0-9._-]+$/.test(localPart)) return "Email can only contain letters, numbers, dots, hyphens, and underscores";
  
  return "";
}

function validatePassword(password, email = "") {
  if (!password) return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters";
  if (/\s/.test(password)) return "Password cannot contain spaces";
  if (!/[A-Z]/.test(password)) return "Password must contain at least one uppercase letter (A-Z)";
  if (!/[a-z]/.test(password)) return "Password must contain at least one lowercase letter (a-z)";
  if (!/[0-9]/.test(password)) return "Password must contain at least one number (0-9)";
  if (!/[@#$%_!]/.test(password)) return "Password must contain at least one special character (@, #, $, %, _, !)";
  if (/(.)\1{3,}/.test(password)) return "Password cannot have repeating characters (e.g., aaaa)";
  
  if (email) {
    const emailUser = email.split('@')[0];
    if (password.toLowerCase().includes(emailUser.toLowerCase())) return "Password should not contain your email username";
  }
  
  if (COMMON_PASSWORDS.includes(password.toLowerCase())) return "Password is too common. Choose a stronger one";
  
  return "";
}


function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) {
    return "Please confirm your password";
  }
  if (password !== confirmPassword) {
    return "Passwords do not match";
  }
  return "";
}

function isEmailTaken(email) {
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  return users.some(u => u.email.toLowerCase() === email.toLowerCase());
}

function createErrorDiv(inputElement, id) {
  const existing = inputElement.parentNode.querySelector(`.${id}`);
  if (existing) existing.remove();
  
  const errorDiv = document.createElement("div");
  errorDiv.className = `error-text text-danger ${id}`;
  errorDiv.id = id;
  inputElement.parentNode.appendChild(errorDiv);
  return errorDiv;
}

function updateFieldValidation(input, errorDiv, errorMessage) {
  if (errorMessage) {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    errorDiv.textContent = errorMessage;
    errorDiv.className = "error-text text-danger";
  } else {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    errorDiv.textContent = "";
    errorDiv.className = "error-text";
  }
}

function updatePasswordStrength(password) {
  const strengthDiv = document.querySelector(".password-strength");
  if (!strengthDiv) return;
  
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[@#$%_!]/.test(password)) strength++;
  
  strengthDiv.className = "password-strength";
  if (password.length === 0) {
    strengthDiv.style.width = "0%";
    strengthDiv.style.backgroundColor = "#e9ecef";
  } else if (strength <= 2) {
    strengthDiv.className = "password-strength strength-weak";
  } else if (strength <= 4) {
    strengthDiv.className = "password-strength strength-medium";
  } else {
    strengthDiv.className = "password-strength strength-strong";
  }
}

function showAlert(elementId, message, type = "danger") {
  const element = document.getElementById(elementId);
  if (element) {
    element.innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">${message}<button type="button" class="btn-close" data-bs-dismiss="alert"></button></div>`;
  }
}

function clearAlert(elementId) {
  const element = document.getElementById(elementId);
  if (element) element.innerHTML = "";
}

/* --------------- Main DOM Content Loaded --------------- */
document.addEventListener("DOMContentLoaded", function() {
  console.log("Main JS loaded!");

  // =============== SIMPLE PASSWORD TOGGLE ===============
  
  // Toggle for signup password
  const toggleBtn = document.getElementById("togglePassword");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function() {
      const password = document.getElementById("su-password");
      const icon = this.querySelector("i");
      if (password.type === "password") {
        password.type = "text";
        icon.className = "bi bi-eye-slash";
      } else {
        password.type = "password";
        icon.className = "bi bi-eye";
      }
    });
  }


  const toggleConfirmBtn = document.getElementById("toggleConfirmPassword");
  if (toggleConfirmBtn) {
    toggleConfirmBtn.addEventListener("click", function() {
      const password = document.getElementById("su-confirm-password");
      const icon = this.querySelector("i");
      if (password.type === "password") {
        password.type = "text";
        icon.className = "bi bi-eye-slash";
      } else {
        password.type = "password";
        icon.className = "bi bi-eye";
      }
    });
  }

  // Toggle for login
  const toggleLoginBtn = document.getElementById("toggleLoginPassword");
  if (toggleLoginBtn) {
    toggleLoginBtn.addEventListener("click", function() {
      const password = document.getElementById("li-password");
      const icon = this.querySelector("i");
      if (password.type === "password") {
        password.type = "text";
        icon.className = "bi bi-eye-slash";
      } else {
        password.type = "password";
        icon.className = "bi bi-eye";
      }
    });
  }
  
  // =============== SIGNUP PAGE ===============
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  console.log("Setting up signup validation...");
  
  const nameInput = document.getElementById("su-name");
  const emailInput = document.getElementById("su-email");
  const passwordInput = document.getElementById("su-password");
  const confirmPasswordInput = document.getElementById("su-confirm-password");
  
  // Create error message divs
  const nameError = createErrorDiv(nameInput, "name-error");
  const emailError = createErrorDiv(emailInput, "email-error");
  const passwordError = createErrorDiv(passwordInput, "password-error");
  const confirmPasswordError = createErrorDiv(confirmPasswordInput, "confirm-password-error");
  
  // Create password strength indicator
  const strengthDiv = document.createElement("div");
  strengthDiv.className = "password-strength";
  passwordInput.parentNode.appendChild(strengthDiv);
  
  // Real-time validation
  nameInput.addEventListener("input", function() {
    updateFieldValidation(this, nameError, validateName(this.value));
  });
  
  emailInput.addEventListener("input", function() {
    updateFieldValidation(this, emailError, validateEmail(this.value));
  });
  
  passwordInput.addEventListener("input", function() {
    updateFieldValidation(this, passwordError, validatePassword(this.value, emailInput.value));
    updatePasswordStrength(this.value);
    
    // Also validate confirm password when password changes
    if (confirmPasswordInput.value) {
      updateFieldValidation(confirmPasswordInput, confirmPasswordError, 
        validateConfirmPassword(this.value, confirmPasswordInput.value));
    }
  });
  
  confirmPasswordInput.addEventListener("input", function() {
    updateFieldValidation(this, confirmPasswordError, 
      validateConfirmPassword(passwordInput.value, this.value));
  });
  
  // Form submission
  signupForm.addEventListener("submit", function(e) {
    e.preventDefault();
    
    const name = nameInput.value.trim();
    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    // Validate all fields
    const nameErrorMsg = validateName(name);
    const emailErrorMsg = validateEmail(email);
    const passwordErrorMsg = validatePassword(password, email);
    const confirmPasswordErrorMsg = validateConfirmPassword(password, confirmPassword);
    
    // Update UI
    updateFieldValidation(nameInput, nameError, nameErrorMsg);
    updateFieldValidation(emailInput, emailError, emailErrorMsg);
    updateFieldValidation(passwordInput, passwordError, passwordErrorMsg);
    updateFieldValidation(confirmPasswordInput, confirmPasswordError, confirmPasswordErrorMsg);
    
    // Check if any errors
    if (nameErrorMsg || emailErrorMsg || passwordErrorMsg || confirmPasswordErrorMsg) {
      showAlert("alert-placeholder", "Please fix the errors above.", "danger");
      return;
    }
    
    // Check email exists
    if (isEmailTaken(email)) {
      emailInput.classList.add("is-invalid");
      emailError.textContent = "This email is already registered. Please login instead.";
      showAlert("alert-placeholder", "Email already exists!", "danger");
      return;
    }

    
    // Show loading
    document.getElementById("signupLoading").classList.remove("d-none");
    
    // Save user with additional fields
    saveUserToStorage({ 
      name, 
      email, 
      password,
      bio: "",
      isAdmin: email === "admin@career.com", // Add admin flag
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setSession({ name, email });
    
    // Redirect
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);
  });
}
  
  // =============== LOGIN PAGE ===============
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    console.log("Setting up login validation...");
    
    const emailInput = document.getElementById("li-email");
    const passwordInput = document.getElementById("li-password");
    
    // Create error message 
    const emailError = createErrorDiv(emailInput, "login-email-error");
    const passwordError = createErrorDiv(passwordInput, "login-password-error");
    
    // Real-time validation
    emailInput.addEventListener("input", function() {
      updateFieldValidation(this, emailError, validateEmail(this.value));
    });
    
    passwordInput.addEventListener("input", function() {
      if (!this.value.trim()) {
        this.classList.add("is-invalid");
        passwordError.textContent = "Password is required";
      } else {
        this.classList.remove("is-invalid");
        passwordError.textContent = "";
      }
    });
    
    // Form submission
    loginForm.addEventListener("submit", function(e) {
      e.preventDefault();
      
      const email = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value;
      
      clearAlert("login-alert");
      
      // Validate
      const emailErrorMsg = validateEmail(email);
      let hasError = false;
      
      if (emailErrorMsg) {
        updateFieldValidation(emailInput, emailError, emailErrorMsg);
        hasError = true;
      }
      
      if (!password) {
        passwordInput.classList.add("is-invalid");
        passwordError.textContent = "Password is required";
        hasError = true;
      }
      
      if (hasError) {
        showAlert("login-alert", "Please fix the errors above.", "danger");
        return;
      }
      
      // Show loading
      document.getElementById("loginLoading").classList.remove("d-none");
      
      // Check credentials
      setTimeout(() => {
        const user = findUserByEmail(email);
        
        if (!user || user.password !== password) {
          document.getElementById("loginLoading").classList.add("d-none");
          emailInput.classList.add("is-invalid");
          emailError.textContent = "";
          passwordInput.classList.add("is-invalid");
          passwordError.textContent = "Invalid email or password";
          showAlert("login-alert", "Invalid email or password. Please try again.", "danger");
          return;
        }
       
        // Login successful
        setSession(user);
        window.location.href = "dashboard.html";
      }, 1000);
    });
  }
  
  // =============== DASHBOARD PAGE ===============
  if (document.getElementById("welcome-text")) {
    const session = getSession();
    if (!session) {
      window.location.href = "login.html";
      return;
    }
    
    document.getElementById("welcome-text").innerText = `Hi, ${session.name}`;


  // CHECK IF ADMIN
  const isAdmin = session.isAdmin === true;

  
  if (isAdmin) {
  const adminBtn = document.getElementById("adminBtn");
  adminBtn.classList.remove("d-none");
  adminBtn.href = "admin.html";
}



    document.getElementById("logoutBtn").addEventListener("click", function() {
      clearSession();
      window.location.href = "login.html";
    });

    // Load history
    let history = [];
    if (session) {
      const userReportsKey = `reports_${session.email}`;
      history = JSON.parse(localStorage.getItem(userReportsKey) || "[]");
    }
    
    const list = document.getElementById("historyList");
    if (!history.length) {
      list.innerHTML = "<p class='text-muted'>No previous reports yet.</p>";
    } else {
      list.innerHTML = "";
      history.reverse().forEach((r, idx) => {
        const div = document.createElement("div");
        div.className = "reco-card";
        div.innerHTML = `<strong>${r.title}</strong><div class="small text-muted">${new Date(r.date).toLocaleString()}</div>
          <div class="mt-2"><em>${r.summary}</em></div>
          <div class="mt-2"><a href="#" data-index="${history.length-1-idx}" class="view-report fw-bold text-success">View Report</a></div>`;
        list.appendChild(div);
      });

        list.querySelectorAll(".view-report").forEach(a => {
        a.addEventListener("click", function(ev) {
          ev.preventDefault();
          const i = parseInt(this.getAttribute("data-index"), 10);
          
          // CRITICAL: Clear currentAssessment FIRST
          localStorage.removeItem("currentAssessment");
          
          // Store in TEMPORARY KEYS that won't conflict
          localStorage.setItem("vh_index", i);
          localStorage.setItem("vh_email", session.email);
          
          console.log("Going to view history with index:", i);
          window.location.href = "viewhistory.html";
        });
      });
    }
  }
  
  // =============== ASSESSMENT FORM ===============
  const assessForm = document.getElementById("assessmentForm");
  if (assessForm) {
    assessForm.addEventListener("submit", function(e) {
      e.preventDefault();
      
      const data = {
        name: document.getElementById("name").value.trim(),
        age: document.getElementById("age").value,
        education: document.getElementById("education_level").value,
        skills: document.getElementById("skills").value.trim(),
        interests: document.getElementById("interests").value.trim(),
        primary_field: document.getElementById("primary_field").value,
        country: document.getElementById("country").value,
        program_type: document.getElementById("program_type").value,
        study_mode: document.getElementById("study_mode").value,
        career_goals: document.getElementById("career_goals").value.trim(),
        timeline: document.getElementById("timeline").value,
        city: document.getElementById("city").value.trim(),
        date: new Date().toISOString()
      };

      let category = data.primary_field || detectCategoryFromText(data.interests + " " + data.skills);
      if (!category) category = "General Counseling";

      data.category = category;
      data.title = `${category} Recommendations (${data.name})`;
      data.summary = `Suggested careers for ${category}`;

      localStorage.setItem("currentAssessment", JSON.stringify(data));
      // Clear ALL view history data
      localStorage.removeItem("vh_index");
      localStorage.removeItem("vh_email");
      localStorage.removeItem("last_vh_index");
      localStorage.removeItem("last_vh_email");
      localStorage.removeItem("viewReportIndex");
      localStorage.removeItem("viewReportEmail");
      window.location.href = "results.html";
    });
  }
  
  // =============== RESULTS PAGE ===============
  if (document.getElementById("recoList")) {
    const report = JSON.parse(localStorage.getItem("currentAssessment") || "null");
    const viewIndex = localStorage.getItem("viewReportIndex");
    let useReport = report;
    let isSavedReport = false;
    
    if (viewIndex !== null) {
      const userReportsKey = localStorage.getItem("currentUserReportsKey") || "reports";
      const all = JSON.parse(localStorage.getItem(userReportsKey) || "[]");
      useReport = all[parseInt(viewIndex,10)];
      localStorage.removeItem("viewReportIndex");
      localStorage.removeItem("currentUserReportsKey");
    }
    
    if (!useReport) {
      document.getElementById("profileSummary").innerHTML = "<p class='text-muted'>No report to show.</p>";
    } else {
    
      // profile summary - LEFT SIDEBAR VERSION
      const ps = document.getElementById("profileSummary");
      // Even simpler single line
      ps.innerHTML = `
      <p><strong>Name:</strong> ${escapeHtml(useReport.name)}</p>
      <p><strong>Age:</strong> ${useReport.age || 'Not specified'}</p>
      <p><strong>Education:</strong> ${escapeHtml(useReport.education)}</p>
      <p><strong>Country:</strong> ${escapeHtml(useReport.country)}</p>
      <p><strong>Program:</strong> ${escapeHtml(useReport.program_type)}</p>
      <p><strong>Study Mode:</strong> ${escapeHtml(useReport.study_mode)}</p>
      <p><strong>Timeline:</strong> ${escapeHtml(useReport.timeline)}</p>
      ${useReport.city ? `<p><strong>City:</strong> ${escapeHtml(useReport.city)}</p>` : ''}
      <hr>
      <p><strong>Career Goals:</strong><br>${escapeHtml(useReport.career_goals)}</p>
      ${useReport.skills ? `<p><strong>Skills:</strong><br>${escapeHtml(useReport.skills)}</p>` : ''}
      ${useReport.interests ? `<p><strong>Interests:</strong><br>${escapeHtml(useReport.interests)}</p>` : ''}
      <hr>
      <p><strong>Field:</strong> <span class="badge bg-success p-2">${escapeHtml(useReport.category)}</span></p>`;

      const recs = RECOMMENDATIONS[useReport.category] || RECOMMENDATIONS["General Counseling"];
      const rl = document.getElementById("recoList");
      rl.innerHTML = "";
      recs.careers.forEach(c => {
        const d = document.createElement("div");
        d.className = "reco-card";
        d.innerHTML = `<strong>${c.title}</strong><div class="small">${c.reason}</div>`;
        rl.appendChild(d);
      });

            const rm = document.getElementById("roadmapList");
      rm.innerHTML = "";
      
      // CHECK AND DISPLAY ROADMAP PROPERLY
      if (recs.roadmap) {
        console.log("Roadmap data found:", recs.roadmap);
        
        // If roadmap is object with steps (new format)
        if (recs.roadmap.steps && Array.isArray(recs.roadmap.steps)) {
          console.log("Using new roadmap format with steps");
          recs.roadmap.steps.forEach((s, index) => {
            const p = document.createElement("div");
            p.className = "mb-2 p-2 bg-light rounded";
            p.innerHTML = `<strong>Step ${index + 1}:</strong> ${s}`;
            if (recs.roadmap.details && recs.roadmap.details[index]) {
              p.innerHTML += `<div class="small text-muted mt-1">${recs.roadmap.details[index]}</div>`;
            }
            if (recs.roadmap.timeline && recs.roadmap.timeline[index]) {
              p.innerHTML += `<div class="small text-primary mt-1"><i class="bi bi-clock"></i> Timeline: ${recs.roadmap.timeline[index]} months</div>`;
            }
            rm.appendChild(p);
          });
        } 
        // If roadmap is simple array (old format)
        else if (Array.isArray(recs.roadmap)) {
          console.log("Using old roadmap format (array)");
          recs.roadmap.forEach((s, index) => {
            const p = document.createElement("div");
            p.className = "mb-2 p-2 bg-light rounded";
            p.innerHTML = `<strong>Step ${index + 1}:</strong> ${s}`;
            rm.appendChild(p);
          });
        }
        // If roadmap is object but not in expected format
        else {
          console.log("Roadmap format not recognized:", recs.roadmap);
          rm.innerHTML = `<div class="alert alert-info">Roadmap details available for ${useReport.category} field.</div>`;
        }
      } else {
        console.log("No roadmap data found for category:", useReport.category);
        rm.innerHTML = `<div class="alert alert-warning">Roadmap details coming soon for ${useReport.category} field.</div>`;
      }
      
      // CREATE CHART IF AVAILABLE
      if (recs.roadmap && document.getElementById('roadmapChart')) {
        setTimeout(() => {
          createRoadmapChart(recs.roadmap);
          animateProgressBar(useReport.category);
        }, 100);
      }

     // SAVE BUTTON - SIMPLE WORKING VERSION
      // SAVE BUTTON - SIMPLE WORKING VERSION 
if (isSavedReport) {
    document.getElementById("saveReport").classList.add("d-none");
    document.querySelector("h4").textContent = "Saved Career Report";
} else {
    // Pehle existing event listener ko completely hataein
    const saveButton = document.getElementById("saveReport");
    
    // Button ko clone karein taki purane event listeners remove ho jayein
    const newButton = saveButton.cloneNode(true);
    saveButton.parentNode.replaceChild(newButton, saveButton);
    
    // Ab naye button par event listener lagayein
    document.getElementById("saveReport").addEventListener("click", function saveReportOnce() {
        const session = getSession();
        if (!session) {
            alert("Please login first!");
            return;
        }
        
        const userReportsKey = `reports_${session.email}`;
        const all = JSON.parse(localStorage.getItem(userReportsKey) || "[]");
        
        // Check karein ke yeh report already saved to nahi hai
        const isAlreadySaved = all.some(report => 
            report.name === useReport.name && 
            report.date === useReport.date
        );
        
        if (isAlreadySaved) {
            alert("This report is already saved in your history.");
        } else {
            all.push(useReport);
            localStorage.setItem(userReportsKey, JSON.stringify(all));
            alert(" Report saved to history successfully!");
        }
        
        // Hide button after saving
        this.classList.add("d-none");
        
        // Event listener ko remove karein
        this.removeEventListener("click", saveReportOnce);
        
    }, { once: true });
}
      }
    }


    // =============== PROFILE PAGE ===============
  if (document.getElementById("profileForm")) {
    console.log("Setting up profile page...");
    
    const session = getSession();
    if (!session) {
      window.location.href = "login.html";
      return;
    }

    // Check if admin
    const isAdmin = localStorage.getItem("isAdmin") === "true" || 
    session.email === "admin@career.com";

    if (isAdmin) {
      document.getElementById("adminBtn").classList.remove("d-none");
      document.getElementById("adminBtn").href = "admin.html";
    }
    
    // Load user data
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const currentUser = users.find(u => u.email === session.email);
    
    if (!currentUser) {
      window.location.href = "login.html";
      return;
    }
    
    document.getElementById("profile-name").value = currentUser.name || "";
    document.getElementById("profile-email").value = currentUser.email || "";
    document.getElementById("profile-bio").value = currentUser.bio || "";
    document.getElementById("profileNameDisplay").textContent = currentUser.name;
    document.getElementById("profileEmailDisplay").textContent = currentUser.email;
    
    // Display member since date
    const memberSince = currentUser.createdAt || new Date().toISOString();
    document.getElementById("memberSince").textContent = new Date(memberSince).toLocaleDateString();
    
    // Display total reports
    const userReportsKey = `reports_${session.email}`;
    const userReports = JSON.parse(localStorage.getItem(userReportsKey) || "[]");
    document.getElementById("totalReports").textContent = userReports.length;
    
    // Setup password toggles
    setupPasswordToggle("toggleCurrentPassword", "current-password");
    setupPasswordToggle("toggleNewPassword", "new-password");
    setupPasswordToggle("toggleConfirmNewPassword", "confirm-new-password");
    
    // Real-time password match validation
    document.getElementById("new-password").addEventListener("input", validatePasswordMatch);
    document.getElementById("confirm-new-password").addEventListener("input", validatePasswordMatch);
    
    // Cancel button
    document.getElementById("cancelBtn").addEventListener("click", function() {
      window.location.href = "dashboard.html";
    });
    
    // Form submission
    document.getElementById("profileForm").addEventListener("submit", function(e) {
      e.preventDefault();
      
      const name = document.getElementById("profile-name").value.trim();
      const bio = document.getElementById("profile-bio").value.trim();
      const currentPassword = document.getElementById("current-password").value;
      const newPassword = document.getElementById("new-password").value;
      const confirmNewPassword = document.getElementById("confirm-new-password").value;
      
      // Validate name
      if (!name) {
        showProfileAlert("Please enter your name", "danger");
        document.getElementById("profile-name").classList.add("is-invalid");
        return;
      }
      
      // If trying to change password
      if (newPassword) {
        // Validate current password
        if (!currentPassword) {
          showProfileAlert("Please enter current password to change password", "danger");
          return;
        }
        
        if (currentPassword !== currentUser.password) {
          showProfileAlert("Current password is incorrect", "danger");
          return;
        }
        
        // Validate new password
        if (newPassword.length < 8) {
          showProfileAlert("New password must be at least 8 characters", "danger");
          return;
        }
        
        if (newPassword !== confirmNewPassword) {
          showProfileAlert("New passwords do not match", "danger");
          return;
        }
        
        // Update password
        currentUser.password = newPassword;
      }
      
      // Update user data
      currentUser.name = name;
      currentUser.bio = bio;
      currentUser.updatedAt = new Date().toISOString();
      
      // Save to localStorage
      const userIndex = users.findIndex(u => u.email === session.email);
      if (userIndex !== -1) {
        users[userIndex] = currentUser;
        localStorage.setItem("users", JSON.stringify(users));
        
        // Update session
        localStorage.setItem("session", JSON.stringify({
          name: currentUser.name,
          email: currentUser.email
        }));
        
        // Show success message
        showProfileAlert("Profile updated successfully!", "success");
        
        // Update display
        document.getElementById("profileNameDisplay").textContent = currentUser.name;
        
        // Clear password fields
        document.getElementById("current-password").value = "";
        document.getElementById("new-password").value = "";
        document.getElementById("confirm-new-password").value = "";
        
        // Refresh after 2 seconds
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      }
    });
    
    // Delete account button
    document.getElementById("deleteAccountBtn").addEventListener("click", function() {
      const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
      modal.show();
    });
    
    // Confirm delete
    document.getElementById("confirmDeleteBtn").addEventListener("click", function() {
      const password = document.getElementById("confirmDeletePassword").value;
      
      if (!password) {
        alert("Please enter your password to delete account");
        return;
      }
      
      if (password !== currentUser.password) {
        alert("Incorrect password");
        return;
      }
      
      // Remove user from users array
      const updatedUsers = users.filter(u => u.email !== session.email);
      localStorage.setItem("users", JSON.stringify(updatedUsers));
      
      // Remove user's reports
      localStorage.removeItem(`reports_${session.email}`);
      
      // Clear session
      localStorage.removeItem("session");
      
      // Close modal
      const modal = bootstrap.Modal.getInstance(document.getElementById('deleteModal'));
      modal.hide();
      
      // Redirect to home
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1000);
    });
    
    // Helper function for profile alerts
    function showProfileAlert(message, type) {
      const alertDiv = document.getElementById("profileAlert");
      alertDiv.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
          ${message}
          <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
      `;
      alertDiv.classList.remove("d-none");
    }
    
    // Helper function for password match validation
    function validatePasswordMatch() {
      const newPass = document.getElementById("new-password").value;
      const confirmPass = document.getElementById("confirm-new-password").value;
      const errorDiv = document.getElementById("password-match-error");
      
      if (newPass && confirmPass && newPass !== confirmPass) {
        errorDiv.textContent = "Passwords do not match";
      } else {
        errorDiv.textContent = "";
      }
    }
    
    // Helper function for password toggle
    function setupPasswordToggle(toggleId, inputId) {
      const toggleBtn = document.getElementById(toggleId);
      if (toggleBtn) {
        toggleBtn.addEventListener("click", function() {
          const input = document.getElementById(inputId);
          const icon = this.querySelector("i");
          if (input.type === "password") {
            input.type = "text";
            icon.className = "bi bi-eye-slash";
          } else {
            input.type = "password";
            icon.className = "bi bi-eye";
          }
        });
      }
    }
    
    // Logout button
    document.getElementById("logoutBtn").addEventListener("click", function() {
      clearSession();
      window.location.href = "login.html";
    });
  }
});

/* --------------- Helper functions --------------- */
function detectCategoryFromText(text) {
  if (!text) return null;
  text = text.toLowerCase();
  const map = {
    "programming": "Programming / Software", "python": "Programming / Software", "javascript": "Programming / Software",
    "web": "Web development", "frontend": "Web development", "react": "Web development",
    "design": "Design (UI/UX, Graphic)", "ui/ux": "Design (UI/UX, Graphic)", "graphic": "Design (UI/UX, Graphic)",
    "business": "Business / Management", "management": "Business / Management",
    "doctor": "Medical", "medicine": "Medical", "nurse": "Medical",
    "engineer": "Engineering", "mechanical": "Engineering", "civil": "Engineering",
    "data": "Data Science / AI", "ai": "Data Science / AI", "ml": "Data Science / AI",
    "marketing": "Marketing", "finance": "Finance", "account": "Finance",
    "teacher": "Education", "education": "Education"
  };
  for (const key in map) {
    if (text.indexOf(key) !== -1) return map[key];
  }
  return null;
}

function escapeHtml(s) {
  if (!s) return "";
  return s.replace(/[&<>"']/g, function(m){ 
    return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[m]; 
  });
}



// =============== CHART FUNCTIONS ===============

function createRoadmapChart(roadmapData) {
  const ctx = document.getElementById('roadmapChart');
  if (!ctx || !window.Chart) {
    console.log("Chart.js not loaded or canvas not found");
    return;
  }
  
  
  let steps, timeline, details;
  
  if (Array.isArray(roadmapData)) {
    steps = roadmapData;
    timeline = roadmapData.map((_, i) => i + 1);
    details = roadmapData;
  } else if (roadmapData && roadmapData.steps) {
    steps = roadmapData.steps || [];
    timeline = roadmapData.timeline || steps.map((_, i) => i + 1);
    details = roadmapData.details || steps;
  } else {
    console.log("Invalid roadmap data format");
    return;
  }
  
  // Destroy existing chart if any
  if (ctx.chart) {
    ctx.chart.destroy();
  }
  
  ctx.chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: steps,
      datasets: [{
        label: 'Timeline (Months)',
        data: timeline,
        borderColor: '#007bff',
        backgroundColor: 'rgba(0, 123, 255, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#007bff',
        pointRadius: 6,
        pointHoverRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          callbacks: {
            label: function(context) {
              const index = context.dataIndex;
              return `${context.dataset.label}: ${context.raw} months - ${details[index]}`;
            }
          }
        },
        legend: {
          display: true,
          position: 'top',
          labels: {
            font: {
              size: 14
            }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Months',
            font: {
              size: 14,
              weight: 'bold'
            }
          },
          ticks: {
            font: {
              size: 12
            }
          }
        },
        x: {
          title: {
            display: true,
            text: 'Roadmap Steps',
            font: {
              size: 14,
              weight: 'bold'
            }
          },
          ticks: {
            font: {
              size: 12
            }
          }
        }
      }
    }
  });
}

function animateProgressBar(category) {
  const progressBar = document.getElementById('careerProgress');
  if (!progressBar) return;
  
  const progressMap = {
    "Programming / Software": 25,
    "Web development": 30,
    "Design (UI/UX, Graphic)": 20,
    "Data Science / AI": 35,
    "Medical": 15,
    "Engineering": 20,
    "Business / Management": 25,
    "Marketing": 30,
    "Finance": 25,
    "Education": 20,
    "General Counseling": 15
  };
  
  const progress = progressMap[category] || 20;
  
  // Reset width
  progressBar.style.width = '0%';
  progressBar.textContent = 'Starting...';
  
  setTimeout(() => {
    progressBar.style.width = progress + '%';
    progressBar.textContent = `${category} Path - ${progress}% Complete`;
  }, 500);
}

