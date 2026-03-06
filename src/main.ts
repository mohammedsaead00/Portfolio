import './style.css';
import { renderNavigation, initNavigation } from './components/Navigation';
import { renderHero } from './components/Hero';
import { renderAbout } from './components/About';
import { renderSkills } from './components/Skills';
import { renderProjects } from './components/Projects';
import { renderContact } from './components/Contact';
import { renderFooter } from './components/Footer';

// Render the application
function renderApp(): void {
  const app = document.querySelector<HTMLDivElement>('#app');
  
  if (!app) {
    console.error('App container not found');
    return;
  }

  app.innerHTML = `
    ${renderNavigation()}
    <main>
      ${renderHero()}
      ${renderAbout()}
      ${renderSkills()}
      ${renderProjects()}
      ${renderContact()}
    </main>
    ${renderFooter()}
  `;

  // Initialize navigation functionality
  initNavigation();

  // Initialize contact form
  initContactForm();
}

// Initialize contact form handling
function initContactForm(): void {
  const form = document.getElementById('contactForm') as HTMLFormElement | null;
  
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message')
    };

    // Log form data (in production, send to your backend or service)
    console.log('Form submitted:', data);
    
    // Show success message
    alert('Thank you for your message! I will get back to you soon.');
    form.reset();
  });
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', renderApp);
