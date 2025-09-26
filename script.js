// Professional Resume Builder - Enhanced JavaScript
// Big 4 Company Standard Implementation

class ResumeBuilder {
    constructor() {
        this.resumeData = {
            personalInfo: {
                name: '',
                email: '',
                phone: '',
                location: '',
                linkedin: '',
                website: ''
            },
            summary: '',
            education: [],
            experience: [],
            skills: [],
            projects: [],
            certifications: []
        };
        
        this.validators = new FormValidators();
        this.storage = new LocalStorageManager();
        this.pdfGenerator = new PDFGenerator();
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.loadSavedData();
        this.setupAutoSave();
        this.initializeTooltips();
    }
    
    bindEvents() {
        // Personal Information Events
        this.bindPersonalInfoEvents();
        
        // Dynamic Section Events
        this.bindDynamicSectionEvents();
        
        // Action Button Events
        this.bindActionButtonEvents();
        
        // Theme Toggle
        this.bindThemeToggle();
        
        // Form Validation
        this.bindFormValidation();
    }
    
    bindPersonalInfoEvents() {
        const personalFields = ['name', 'email', 'phone', 'location', 'linkedin', 'website', 'summary'];
        
        personalFields.forEach(field => {
            const element = document.getElementById(field);
            if (element) {
                element.addEventListener('input', (e) => {
                    this.updatePersonalInfo(field, e.target.value);
                    this.updatePreview();
                    this.validateField(element);
                });
                
                element.addEventListener('blur', (e) => {
                    this.validateField(element);
                });
            }
        });
    }
    
    bindDynamicSectionEvents() {
        // Education Events
        document.addEventListener('click', (e) => {
            if (e.target.matches('#add-education')) {
                this.addEducationEntry();
            }
            if (e.target.matches('.remove-education')) {
                this.removeEducationEntry(e.target.closest('.entry-item'));
            }
        });
        
        document.addEventListener('input', (e) => {
            if (e.target.matches('.education-field')) {
                this.updateEducation();
                this.updatePreview();
            }
        });
        
        // Experience Events
        document.addEventListener('click', (e) => {
            if (e.target.matches('#add-experience')) {
                this.addExperienceEntry();
            }
            if (e.target.matches('.remove-experience')) {
                this.removeExperienceEntry(e.target.closest('.entry-item'));
            }
        });
        
        document.addEventListener('input', (e) => {
            if (e.target.matches('.experience-field')) {
                this.updateExperience();
                this.updatePreview();
            }
        });
        
        // Skills Events
        document.addEventListener('click', (e) => {
            if (e.target.matches('#add-skill')) {
                this.addSkill();
            }
            if (e.target.matches('.remove-skill')) {
                this.removeSkill(e.target.dataset.skill);
            }
        });
        
        // Projects Events
        document.addEventListener('click', (e) => {
            if (e.target.matches('#add-project')) {
                this.addProjectEntry();
            }
            if (e.target.matches('.remove-project')) {
                this.removeProjectEntry(e.target.closest('.entry-item'));
            }
        });
        
        document.addEventListener('input', (e) => {
            if (e.target.matches('.project-field')) {
                this.updateProjects();
                this.updatePreview();
            }
        });
    }
    
    bindActionButtonEvents() {
        document.getElementById('print-resume')?.addEventListener('click', () => {
            this.printResume();
        });
        
        document.getElementById('download-pdf')?.addEventListener('click', () => {
            this.downloadPDF();
        });
        
        document.getElementById('save-resume')?.addEventListener('click', () => {
            this.saveResume();
        });
        
        document.getElementById('load-resume')?.addEventListener('click', () => {
            this.loadResume();
        });
        
        document.getElementById('clear-form')?.addEventListener('click', () => {
            this.clearForm();
        });
    }
    
    bindThemeToggle() {
        document.getElementById('toggle-theme')?.addEventListener('click', () => {
            this.toggleTheme();
        });
    }
    
    bindFormValidation() {
        const form = document.getElementById('resume-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.validateForm();
            });
        }
    }
    
    // Personal Information Methods
    updatePersonalInfo(field, value) {
        if (field === 'summary') {
            this.resumeData.summary = value;
        } else {
            this.resumeData.personalInfo[field] = value;
        }
    }
    
    // Education Methods
    addEducationEntry() {
        const container = document.getElementById('education-container');
        const entryId = `education-${Date.now()}`;
        
        const entryHTML = `
            <div class="entry-item fade-in" data-entry-id="${entryId}">
                <div class="entry-header">
                    <span class="entry-title">Education Entry</span>
                    <button type="button" class="remove-entry remove-education" title="Remove Entry">×</button>
                </div>
                <div class="form-group">
                    <label class="form-label">Institution Name</label>
                    <input type="text" class="form-control education-field" data-field="institution" placeholder="Enter institution name">
                </div>
                <div class="form-group">
                    <label class="form-label">Degree</label>
                    <input type="text" class="form-control education-field" data-field="degree" placeholder="Enter degree">
                </div>
                <div class="form-group">
                    <label class="form-label">Field of Study</label>
                    <input type="text" class="form-control education-field" data-field="field" placeholder="Enter field of study">
                </div>
                <div class="row">
                    <div class="col-md-6">
                        <div class="form-group">
                            <label class="form-label">Start Year</label>
                            <input type="number" class="form-control education-field" data-field="startYear" placeholder="2020" min="1950" max="2030">
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                            <label class="form-label">End Year</label>
                            <input type="number" class="form-control education-field" data-field="endYear" placeholder="2024" min="1950" max="2030">
                        </div>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">GPA (Optional)</label>
                    <input type="text" class="form-control education-field" data-field="gpa" placeholder="3.8/4.0">
                </div>
            </div>
        `;
        
        container.insertAdjacentHTML('beforeend', entryHTML);
        this.updateEducation();
    }
    
    removeEducationEntry(entryElement) {
        if (entryElement) {
            entryElement.remove();
            this.updateEducation();
            this.updatePreview();
        }
    }
    
    updateEducation() {
        const entries = document.querySelectorAll('#education-container .entry-item');
        this.resumeData.education = [];
        
        entries.forEach(entry => {
            const educationItem = {};
            const fields = entry.querySelectorAll('.education-field');
            
            fields.forEach(field => {
                const fieldName = field.dataset.field;
                const value = field.value.trim();
                if (value) {
                    educationItem[fieldName] = value;
                }
            });
            
            if (Object.keys(educationItem).length > 0) {
                this.resumeData.education.push(educationItem);
            }
        });
    }
    
    // Experience Methods
    addExperienceEntry() {
        const container = document.getElementById('experience-container');
        const entryId = `experience-${Date.now()}`;
        
        const entryHTML = `
            <div class="entry-item fade-in" data-entry-id="${entryId}">
                <div class="entry-header">
                    <span class="entry-title">Experience Entry</span>
                    <button type="button" class="remove-entry remove-experience" title="Remove Entry">×</button>
                </div>
                <div class="form-group">
                    <label class="form-label">Company Name</label>
                    <input type="text" class="form-control experience-field" data-field="company" placeholder="Enter company name">
                </div>
                <div class="form-group">
                    <label class="form-label">Job Title</label>
                    <input type="text" class="form-control experience-field" data-field="title" placeholder="Enter job title">
                </div>
                <div class="row">
                    <div class="col-md-6">
                        <div class="form-group">
                            <label class="form-label">Start Date</label>
                            <input type="month" class="form-control experience-field" data-field="startDate">
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-group">
                            <label class="form-label">End Date</label>
                            <input type="month" class="form-control experience-field" data-field="endDate">
                            <small class="text-muted">Leave empty if current position</small>
                        </div>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Description</label>
                    <textarea class="form-control experience-field" data-field="description" rows="4" placeholder="Describe your responsibilities and achievements"></textarea>
                </div>
            </div>
        `;
        
        container.insertAdjacentHTML('beforeend', entryHTML);
        this.updateExperience();
    }
    
    removeExperienceEntry(entryElement) {
        if (entryElement) {
            entryElement.remove();
            this.updateExperience();
            this.updatePreview();
        }
    }
    
    updateExperience() {
        const entries = document.querySelectorAll('#experience-container .entry-item');
        this.resumeData.experience = [];
        
        entries.forEach(entry => {
            const experienceItem = {};
            const fields = entry.querySelectorAll('.experience-field');
            
            fields.forEach(field => {
                const fieldName = field.dataset.field;
                const value = field.value.trim();
                if (value) {
                    experienceItem[fieldName] = value;
                }
            });
            
            if (Object.keys(experienceItem).length > 0) {
                this.resumeData.experience.push(experienceItem);
            }
        });
    }
    
    // Skills Methods
    addSkill() {
        const skillInput = document.getElementById('skill-input');
        const skill = skillInput.value.trim();
        
        if (skill && !this.resumeData.skills.includes(skill)) {
            this.resumeData.skills.push(skill);
            skillInput.value = '';
            this.updateSkillsDisplay();
            this.updatePreview();
        }
    }
    
    removeSkill(skill) {
        this.resumeData.skills = this.resumeData.skills.filter(s => s !== skill);
        this.updateSkillsDisplay();
        this.updatePreview();
    }
    
    updateSkillsDisplay() {
        const container = document.getElementById('skills-display');
        container.innerHTML = '';
        
        this.resumeData.skills.forEach(skill => {
            const skillTag = document.createElement('span');
            skillTag.className = 'skill-tag';
            skillTag.innerHTML = `
                ${skill}
                <button type="button" class="remove-skill" data-skill="${skill}" style="margin-left: 8px; background: none; border: none; color: white; cursor: pointer;">×</button>
            `;
            container.appendChild(skillTag);
        });
    }
    
    // Projects Methods
    addProjectEntry() {
        const container = document.getElementById('projects-container');
        const entryId = `project-${Date.now()}`;
        
        const entryHTML = `
            <div class="entry-item fade-in" data-entry-id="${entryId}">
                <div class="entry-header">
                    <span class="entry-title">Project Entry</span>
                    <button type="button" class="remove-entry remove-project" title="Remove Entry">×</button>
                </div>
                <div class="form-group">
                    <label class="form-label">Project Name</label>
                    <input type="text" class="form-control project-field" data-field="name" placeholder="Enter project name">
                </div>
                <div class="form-group">
                    <label class="form-label">Description</label>
                    <textarea class="form-control project-field" data-field="description" rows="3" placeholder="Describe the project"></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Technologies Used</label>
                    <input type="text" class="form-control project-field" data-field="technologies" placeholder="JavaScript, React, Node.js">
                </div>
                <div class="form-group">
                    <label class="form-label">Project URL (Optional)</label>
                    <input type="url" class="form-control project-field" data-field="url" placeholder="https://project-url.com">
                </div>
            </div>
        `;
        
        container.insertAdjacentHTML('beforeend', entryHTML);
        this.updateProjects();
    }
    
    removeProjectEntry(entryElement) {
        if (entryElement) {
            entryElement.remove();
            this.updateProjects();
            this.updatePreview();
        }
    }
    
    updateProjects() {
        const entries = document.querySelectorAll('#projects-container .entry-item');
        this.resumeData.projects = [];
        
        entries.forEach(entry => {
            const projectItem = {};
            const fields = entry.querySelectorAll('.project-field');
            
            fields.forEach(field => {
                const fieldName = field.dataset.field;
                const value = field.value.trim();
                if (value) {
                    projectItem[fieldName] = value;
                }
            });
            
            if (Object.keys(projectItem).length > 0) {
                this.resumeData.projects.push(projectItem);
            }
        });
    }
    
    // Preview Update Method
    updatePreview() {
        this.updatePersonalInfoPreview();
        this.updateSummaryPreview();
        this.updateEducationPreview();
        this.updateExperiencePreview();
        this.updateSkillsPreview();
        this.updateProjectsPreview();
    }
    
    updatePersonalInfoPreview() {
        const { personalInfo } = this.resumeData;
        
        document.getElementById('preview-name').textContent = personalInfo.name || 'Your Name';
        document.getElementById('preview-email').textContent = personalInfo.email || 'your.email@example.com';
        document.getElementById('preview-phone').textContent = personalInfo.phone || '';
        document.getElementById('preview-location').textContent = personalInfo.location || '';
        document.getElementById('preview-linkedin').textContent = personalInfo.linkedin || '';
        document.getElementById('preview-website').textContent = personalInfo.website || '';
    }
    
    updateSummaryPreview() {
        const summaryElement = document.getElementById('preview-summary');
        summaryElement.textContent = this.resumeData.summary || 'Your professional summary will appear here.';
    }
    
    updateEducationPreview() {
        const container = document.getElementById('preview-education');
        container.innerHTML = '';
        
        this.resumeData.education.forEach(edu => {
            const item = document.createElement('div');
            item.className = 'resume-item';
            
            const title = `${edu.degree || ''} ${edu.field ? 'in ' + edu.field : ''}`.trim();
            const years = edu.startYear && edu.endYear ? `${edu.startYear} - ${edu.endYear}` : '';
            
            item.innerHTML = `
                <div class="resume-item-title">${edu.institution || 'Institution'}</div>
                <div class="resume-item-subtitle">${title}</div>
                ${years ? `<div class="resume-item-subtitle">${years}</div>` : ''}
                ${edu.gpa ? `<div class="resume-item-subtitle">GPA: ${edu.gpa}</div>` : ''}
            `;
            
            container.appendChild(item);
        });
    }
    
    updateExperiencePreview() {
        const container = document.getElementById('preview-experience');
        container.innerHTML = '';
        
        this.resumeData.experience.forEach(exp => {
            const item = document.createElement('div');
            item.className = 'resume-item';
            
            const dateRange = this.formatDateRange(exp.startDate, exp.endDate);
            
            item.innerHTML = `
                <div class="resume-item-title">${exp.title || 'Job Title'}</div>
                <div class="resume-item-subtitle">${exp.company || 'Company Name'}</div>
                ${dateRange ? `<div class="resume-item-subtitle">${dateRange}</div>` : ''}
                ${exp.description ? `<div style="margin-top: 8px;">${exp.description}</div>` : ''}
            `;
            
            container.appendChild(item);
        });
    }
    
    updateSkillsPreview() {
        const container = document.getElementById('preview-skills');
        container.innerHTML = '';
        
        if (this.resumeData.skills.length > 0) {
            const skillsContainer = document.createElement('div');
            skillsContainer.className = 'skills-container';
            
            this.resumeData.skills.forEach(skill => {
                const skillTag = document.createElement('span');
                skillTag.className = 'skill-tag';
                skillTag.textContent = skill;
                skillsContainer.appendChild(skillTag);
            });
            
            container.appendChild(skillsContainer);
        }
    }
    
    updateProjectsPreview() {
        const container = document.getElementById('preview-projects');
        container.innerHTML = '';
        
        this.resumeData.projects.forEach(project => {
            const item = document.createElement('div');
            item.className = 'resume-item';
            
            item.innerHTML = `
                <div class="resume-item-title">${project.name || 'Project Name'}</div>
                ${project.description ? `<div style="margin: 8px 0;">${project.description}</div>` : ''}
                ${project.technologies ? `<div class="resume-item-subtitle">Technologies: ${project.technologies}</div>` : ''}
                ${project.url ? `<div class="resume-item-subtitle"><a href="${project.url}" target="_blank">${project.url}</a></div>` : ''}
            `;
            
            container.appendChild(item);
        });
    }
    
    // Utility Methods
    formatDateRange(startDate, endDate) {
        if (!startDate) return '';
        
        const start = new Date(startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
        const end = endDate ? new Date(endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' }) : 'Present';
        
        return `${start} - ${end}`;
    }
    
    // Form Validation
    validateField(field) {
        const value = field.value.trim();
        const fieldType = field.type || field.tagName.toLowerCase();
        
        field.classList.remove('valid', 'invalid');
        
        let isValid = true;
        let message = '';
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            message = 'This field is required';
        }
        
        // Email validation
        if (fieldType === 'email' && value && !this.validators.isValidEmail(value)) {
            isValid = false;
            message = 'Please enter a valid email address';
        }
        
        // Phone validation
        if (field.id === 'phone' && value && !this.validators.isValidPhone(value)) {
            isValid = false;
            message = 'Please enter a valid phone number';
        }
        
        // URL validation
        if (fieldType === 'url' && value && !this.validators.isValidURL(value)) {
            isValid = false;
            message = 'Please enter a valid URL';
        }
        
        field.classList.add(isValid ? 'valid' : 'invalid');
        
        // Show/hide validation message
        let messageElement = field.parentNode.querySelector('.validation-message');
        if (!messageElement && message) {
            messageElement = document.createElement('div');
            messageElement.className = `validation-message ${isValid ? 'success' : 'error'}`;
            field.parentNode.appendChild(messageElement);
        }
        
        if (messageElement) {
            messageElement.textContent = message;
            messageElement.className = `validation-message ${isValid ? 'success' : 'error'}`;
            messageElement.style.display = message ? 'block' : 'none';
        }
        
        return isValid;
    }
    
    validateForm() {
        const requiredFields = document.querySelectorAll('[required]');
        let isFormValid = true;
        
        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isFormValid = false;
            }
        });
        
        return isFormValid;
    }
    
    // Storage Methods
    setupAutoSave() {
        let saveTimeout;
        
        document.addEventListener('input', () => {
            clearTimeout(saveTimeout);
            saveTimeout = setTimeout(() => {
                this.storage.save('resumeData', this.resumeData);
            }, 1000);
        });
    }
    
    loadSavedData() {
        const savedData = this.storage.load('resumeData');
        if (savedData) {
            this.resumeData = { ...this.resumeData, ...savedData };
            this.populateForm();
            this.updatePreview();
        }
    }
    
    populateForm() {
        // Populate personal info
        Object.keys(this.resumeData.personalInfo).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                element.value = this.resumeData.personalInfo[key];
            }
        });
        
        // Populate summary
        const summaryElement = document.getElementById('summary');
        if (summaryElement) {
            summaryElement.value = this.resumeData.summary;
        }
        
        // Populate skills
        this.updateSkillsDisplay();
    }
    
    // Action Methods
    printResume() {
        if (this.validateForm()) {
            window.print();
        } else {
            this.showMessage('Please fill in all required fields before printing.', 'error');
        }
    }
    
    downloadPDF() {
        if (this.validateForm()) {
            this.pdfGenerator.generate(this.resumeData);
        } else {
            this.showMessage('Please fill in all required fields before downloading.', 'error');
        }
    }
    
    saveResume() {
        const dataStr = JSON.stringify(this.resumeData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = 'resume-data.json';
        link.click();
        
        URL.revokeObjectURL(url);
        this.showMessage('Resume data saved successfully!', 'success');
    }
    
    loadResume() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    try {
                        const data = JSON.parse(e.target.result);
                        this.resumeData = { ...this.resumeData, ...data };
                        this.populateForm();
                        this.updatePreview();
                        this.showMessage('Resume data loaded successfully!', 'success');
                    } catch (error) {
                        this.showMessage('Error loading resume data. Please check the file format.', 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
        
        input.click();
    }
    
    clearForm() {
        if (confirm('Are you sure you want to clear all form data? This action cannot be undone.')) {
            this.resumeData = {
                personalInfo: { name: '', email: '', phone: '', location: '', linkedin: '', website: '' },
                summary: '',
                education: [],
                experience: [],
                skills: [],
                projects: [],
                certifications: []
            };
            
            document.getElementById('resume-form').reset();
            document.querySelectorAll('.entry-item').forEach(item => item.remove());
            this.updateSkillsDisplay();
            this.updatePreview();
            this.storage.clear('resumeData');
            this.showMessage('Form cleared successfully!', 'success');
        }
    }
    
    toggleTheme() {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        
        const button = document.getElementById('toggle-theme');
        button.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
    
    initializeTooltips() {
        const tooltips = document.querySelectorAll('[data-tooltip]');
        tooltips.forEach(tooltip => {
            tooltip.classList.add('tooltip');
        });
    }
    
    showMessage(message, type = 'info') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `${type}-message fade-in`;
        messageDiv.textContent = message;
        
        const container = document.querySelector('.form-section');
        container.insertBefore(messageDiv, container.firstChild);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

// Form Validators Class
class FormValidators {
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    isValidPhone(phone) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
    }
    
    isValidURL(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }
}

// Local Storage Manager Class
class LocalStorageManager {
    save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    }
    
    load(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Error loading from localStorage:', error);
            return null;
        }
    }
    
    clear(key) {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Error clearing localStorage:', error);
        }
    }
}

// PDF Generator Class
class PDFGenerator {
    generate(resumeData) {
        // Using jsPDF library
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        let yPosition = 20;
        const lineHeight = 10;
        const pageHeight = doc.internal.pageSize.height;
        
        // Header
        doc.setFontSize(20);
        doc.setFont(undefined, 'bold');
        doc.text(resumeData.personalInfo.name || 'Your Name', 20, yPosition);
        yPosition += lineHeight + 5;
        
        // Contact Information
        doc.setFontSize(12);
        doc.setFont(undefined, 'normal');
        const contactInfo = [
            resumeData.personalInfo.email,
            resumeData.personalInfo.phone,
            resumeData.personalInfo.location,
            resumeData.personalInfo.linkedin,
            resumeData.personalInfo.website
        ].filter(info => info).join(' | ');
        
        if (contactInfo) {
            doc.text(contactInfo, 20, yPosition);
            yPosition += lineHeight + 10;
        }
        
        // Summary
        if (resumeData.summary) {
            doc.setFont(undefined, 'bold');
            doc.text('PROFESSIONAL SUMMARY', 20, yPosition);
            yPosition += lineHeight;
            
            doc.setFont(undefined, 'normal');
            const summaryLines = doc.splitTextToSize(resumeData.summary, 170);
            doc.text(summaryLines, 20, yPosition);
            yPosition += summaryLines.length * lineHeight + 10;
        }
        
        // Experience
        if (resumeData.experience.length > 0) {
            yPosition = this.checkPageBreak(doc, yPosition, pageHeight);
            doc.setFont(undefined, 'bold');
            doc.text('EXPERIENCE', 20, yPosition);
            yPosition += lineHeight;
            
            resumeData.experience.forEach(exp => {
                yPosition = this.checkPageBreak(doc, yPosition, pageHeight);
                
                doc.setFont(undefined, 'bold');
                doc.text(exp.title || 'Job Title', 20, yPosition);
                yPosition += lineHeight;
                
                doc.setFont(undefined, 'normal');
                doc.text(exp.company || 'Company', 20, yPosition);
                
                const dateRange = this.formatDateRange(exp.startDate, exp.endDate);
                if (dateRange) {
                    doc.text(dateRange, 150, yPosition);
                }
                yPosition += lineHeight;
                
                if (exp.description) {
                    const descLines = doc.splitTextToSize(exp.description, 170);
                    doc.text(descLines, 20, yPosition);
                    yPosition += descLines.length * lineHeight + 5;
                }
                yPosition += 5;
            });
        }
        
        // Education
        if (resumeData.education.length > 0) {
            yPosition = this.checkPageBreak(doc, yPosition, pageHeight);
            doc.setFont(undefined, 'bold');
            doc.text('EDUCATION', 20, yPosition);
            yPosition += lineHeight;
            
            resumeData.education.forEach(edu => {
                yPosition = this.checkPageBreak(doc, yPosition, pageHeight);
                
                doc.setFont(undefined, 'bold');
                doc.text(edu.institution || 'Institution', 20, yPosition);
                yPosition += lineHeight;
                
                doc.setFont(undefined, 'normal');
                const degree = `${edu.degree || ''} ${edu.field ? 'in ' + edu.field : ''}`.trim();
                if (degree) {
                    doc.text(degree, 20, yPosition);
                    yPosition += lineHeight;
                }
                
                const years = edu.startYear && edu.endYear ? `${edu.startYear} - ${edu.endYear}` : '';
                if (years) {
                    doc.text(years, 20, yPosition);
                    yPosition += lineHeight;
                }
                
                yPosition += 5;
            });
        }
        
        // Skills
        if (resumeData.skills.length > 0) {
            yPosition = this.checkPageBreak(doc, yPosition, pageHeight);
            doc.setFont(undefined, 'bold');
            doc.text('SKILLS', 20, yPosition);
            yPosition += lineHeight;
            
            doc.setFont(undefined, 'normal');
            const skillsText = resumeData.skills.join(', ');
            const skillsLines = doc.splitTextToSize(skillsText, 170);
            doc.text(skillsLines, 20, yPosition);
            yPosition += skillsLines.length * lineHeight + 10;
        }
        
        // Projects
        if (resumeData.projects.length > 0) {
            yPosition = this.checkPageBreak(doc, yPosition, pageHeight);
            doc.setFont(undefined, 'bold');
            doc.text('PROJECTS', 20, yPosition);
            yPosition += lineHeight;
            
            resumeData.projects.forEach(project => {
                yPosition = this.checkPageBreak(doc, yPosition, pageHeight);
                
                doc.setFont(undefined, 'bold');
                doc.text(project.name || 'Project Name', 20, yPosition);
                yPosition += lineHeight;
                
                if (project.description) {
                    doc.setFont(undefined, 'normal');
                    const descLines = doc.splitTextToSize(project.description, 170);
                    doc.text(descLines, 20, yPosition);
                    yPosition += descLines.length * lineHeight;
                }
                
                if (project.technologies) {
                    doc.text(`Technologies: ${project.technologies}`, 20, yPosition);
                    yPosition += lineHeight;
                }
                
                yPosition += 5;
            });
        }
        
        doc.save('resume.pdf');
    }
    
    checkPageBreak(doc, yPosition, pageHeight) {
        if (yPosition > pageHeight - 30) {
            doc.addPage();
            return 20;
        }
        return yPosition;
    }
    
    formatDateRange(startDate, endDate) {
        if (!startDate) return '';
        
        const start = new Date(startDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
        const end = endDate ? new Date(endDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short' }) : 'Present';
        
        return `${start} - ${end}`;
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Load theme preference
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme === 'true') {
        document.body.classList.add('dark-mode');
        const button = document.getElementById('toggle-theme');
        if (button) button.textContent = '☀️ Light Mode';
    }
    
    // Initialize the resume builder
    window.resumeBuilder = new ResumeBuilder();
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
                case 's':
                    e.preventDefault();
                    window.resumeBuilder.saveResume();
                    break;
                case 'p':
                    e.preventDefault();
                    window.resumeBuilder.printResume();
                    break;
            }
        }
    });
});
