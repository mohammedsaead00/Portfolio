export function renderHero(): string {
  return `
    <section id="hero" class="min-h-screen flex items-center justify-center relative overflow-hidden">
      <!-- Background gradient -->
      <div class="absolute inset-0 bg-gradient-to-br from-darker via-dark to-slate-900"></div>
      
      <!-- Animated background elements -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s;"></div>
      </div>
      
      <div class="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <!-- Profile Image -->
        <div class="mb-8">
          <div class="relative inline-block">
            <div class="absolute -inset-1 bg-gradient-to-r from-primary to-purple-500 rounded-full blur opacity-75"></div>
            <img 
              src="/profile.jpg" 
              alt="Mohammed Saead" 
              class="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full object-cover border-4 border-dark"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
            />
            <div class="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-slate-800 border-4 border-dark items-center justify-center hidden">
              <span class="text-4xl sm:text-5xl">👨‍💻</span>
            </div>
          </div>
        </div>
        
        <!-- Name -->
        <h2 class="text-2xl sm:text-3xl font-semibold text-white mb-2">Mohammed Saead</h2>
        
        <div class="mb-6">
          <span class="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
            .NET Backend Developer
          </span>
        </div>
        
        <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
          Building <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Scalable</span> & 
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">Secure</span>
          <br />Back-end Systems
        </h1>
        
        <p class="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Specialized in designing and implementing robust APIs, microservices, and enterprise-grade 
          applications using .NET Core, Clean Architecture, and modern cloud technologies.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#projects" class="px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-primary/25">
            View My Work
          </a>
          <a href="#contact" class="px-8 py-4 bg-transparent border-2 border-slate-600 hover:border-primary text-slate-300 hover:text-primary font-semibold rounded-lg transition-all duration-300">
            Get In Touch
          </a>
        </div>
        
        <!-- Tech stack badges -->
        <div class="mt-16 flex flex-wrap justify-center gap-3">
          <span class="px-3 py-1 text-xs text-slate-400 bg-slate-800/50 rounded-full border border-slate-700">C#</span>
          <span class="px-3 py-1 text-xs text-slate-400 bg-slate-800/50 rounded-full border border-slate-700">.NET Core</span>
          <span class="px-3 py-1 text-xs text-slate-400 bg-slate-800/50 rounded-full border border-slate-700">ASP.NET</span>
          <span class="px-3 py-1 text-xs text-slate-400 bg-slate-800/50 rounded-full border border-slate-700">SQL Server</span>
          <span class="px-3 py-1 text-xs text-slate-400 bg-slate-800/50 rounded-full border border-slate-700">Docker</span>
          <span class="px-3 py-1 text-xs text-slate-400 bg-slate-800/50 rounded-full border border-slate-700">Microservices</span>
        </div>
      </div>
      
      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg class="w-6 h-6 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  `;
}
