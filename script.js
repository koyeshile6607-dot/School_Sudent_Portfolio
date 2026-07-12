 const plannerTasks = document.getElementById('task-list');
const plannerForm = document.getElementById('task-form');
const taskTitleInput = document.getElementById('task-title');
const taskDateInput = document.getElementById('task-date');
let tasks = [
  { id: 1, title: 'Complete design mockup', due: 'Tomorrow', completed: false },
  { id: 2, title: 'Review lecture notes', due: 'This week', completed: false },
  { id: 3, title: 'Submit coding assignment', due: 'Friday', completed: true }
];

function toggleMenu() {
  const navList = document.querySelector('.nav-list');
  navList?.classList.toggle('open');
}

function renderTasks() {
  if (!plannerTasks) return;
  plannerTasks.innerHTML = '';

  if (tasks.length === 0) {
    plannerTasks.innerHTML = '<li class="task-item"><span>No tasks yet. Add one to get started!</span></li>';
    return;
  }

  tasks.forEach((task) => {
    const item = document.createElement('li');
    item.className = `task-item ${task.completed ? 'finished' : ''}`;

    item.innerHTML = `
      <div>
        <strong>${task.title}</strong>
        <div class="form-note">Due: ${task.due}</div>
      </div>
      <div class="task-actions">
        <button class="complete-btn" type="button">${task.completed ? 'Undo' : 'Complete'}</button>
        <button class="delete-btn" type="button">Delete</button>
      </div>
    `;

    item.querySelector('.complete-btn')?.addEventListener('click', () => {
      task.completed = !task.completed;
      renderTasks();
    });

    item.querySelector('.delete-btn')?.addEventListener('click', () => {
      tasks = tasks.filter((entry) => entry.id !== task.id);
      renderTasks();
    });

    plannerTasks.appendChild(item);
  });
}

function handleTaskSubmit(event) {
  event.preventDefault();
  const title = taskTitleInput?.value.trim();
  const due = taskDateInput?.value || 'No deadline';

  if (!title) {
    taskTitleInput?.focus();
    return;
  }

  const newTask = {
    id: Date.now(),
    title,
    due,
    completed: false
  };

  tasks.unshift(newTask);
  renderTasks();
  plannerForm?.reset();
}

function validateContactForm(event) {
  const form = event.target;
  const nameField = form.querySelector('#name');
  const emailField = form.querySelector('#email');
  const phoneField = form.querySelector('#phone');
  const messageField = form.querySelector('#message');
  const feedback = document.getElementById('form-feedback');

  let message = '';
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^\d{7,15}$/;

  if (!nameField.value.trim() || !emailField.value.trim() || !phoneField.value.trim() || !messageField.value.trim()) {
    message = 'Please complete every field before submitting.';
  } else if (!emailPattern.test(emailField.value.trim())) {
    message = 'Please enter a valid email address.';
  } else if (!phonePattern.test(phoneField.value.trim())) {
    message = 'Phone number must contain only digits and be 7 to 15 characters long.';
  }

  if (message) {
    event.preventDefault();
    if (feedback) {
      feedback.textContent = message;
      feedback.className = 'feedback error';
    }
    return;
  }

  if (feedback) {
    feedback.textContent = 'Thank you! Your message has been sent successfully.';
    feedback.className = 'feedback success';
  }
  event.preventDefault();
  form.reset();
}

function highlightActiveLink() {
  const path = window.location.pathname.split('/').pop();
  const link = document.querySelector(`.nav-list a[href="${path || 'index.html'}"]`);
  link?.classList.add('active');
}

window.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.querySelector('.nav-toggle');
  toggleButton?.addEventListener('click', toggleMenu);

  if (plannerForm) {
    plannerForm.addEventListener('submit', handleTaskSubmit);
    renderTasks();
  }

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', validateContactForm);
  }
  highlightActiveLink();
});
