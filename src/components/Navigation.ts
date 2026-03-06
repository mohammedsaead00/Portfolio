export function renderNavigation(): string {
  return `
    <nav id="navbar" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 opacity-0 -translate-y-full">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 bg-dark/80 backdrop-blur-lg rounded-b-2xl border-b border-slate-800/50 px-6">
          <!-- Logo -->
          <a href="#hero" class="text-xl font-bold text-white">
            <span class="text-primary">&lt;</span>Dev<span class="text-primary">/&gt;</span>
          </a>
          
          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center gap-8">
            <a href="#about" class="text-sm text-slate-400 hover:text-white transition-colors">About</a>
            <a href="#skills" class="text-sm text-slate-400 hover:text-white transition-colors">Skills</a>
            <a href="#projects" class="text-sm text-slate-400 hover:text-white transition-colors">Projects</a>
            <a href="#contact" class="px-4 py-2 bg-primary hover:bg-primary/90 text-white text-sm font-medium rounded-lg transition-colors">
              Contact
            </a>
          </div>
          
          <!-- Mobile Menu Button -->
          <button id="mobileMenuBtn" class="md:hidden p-2 text-slate-400 hover:text-white transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
        
        <!-- Mobile Menu -->
        <div id="mobileMenu" class="hidden md:hidden mt-2 bg-dark/95 backdrop-blur-lg rounded-xl border border-slate-800 p-4">
          <div class="flex flex-col gap-4">
            <a href="#about" class="text-slate-400 hover:text-white transition-colors py-2">About</a>
            <a href="#skills" class="text-slate-400 hover:text-white transition-colors py-2">Skills</a>
            <a href="#projects" class="text-slate-400 hover:text-white transition-colors py-2">Projects</a>
            <a href="#contact" class="text-primary font-medium py-2">Contact</a>
          </div>
        </div>
      </div>
    </nav>
  `;
}

export function initNavigation(): void {
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  // Show/hide navbar on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      navbar?.classList.remove('opacity-0', '-translate-y-full');
      navbar?.classList.add('opacity-100', 'translate-y-0');
    } else {
      navbar?.classList.add('opacity-0', '-translate-y-full');
      navbar?.classList.remove('opacity-100', 'translate-y-0');
    }
  });
  
  // Mobile menu toggle
  mobileMenuBtn?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('hidden');
  });
  
  // Close mobile menu on link click
  mobileMenu?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}
