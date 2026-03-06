interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  demoLabel: string;
  highlights: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: "Norden - Clothing E-Commerce",
    description: "A full-featured e-commerce platform for clothing brands. Built with ASP.NET Core MVC following Clean Architecture principles. Includes product catalog with filtering, shopping cart, checkout process, user authentication, and order management system.",
    techStack: [".NET 8", "ASP.NET Core MVC", "EF Core", "SQL Server", "Identity", "Bootstrap", "jQuery"],
    githubUrl: "https://github.com/mohammedsaead00/Norden",
    demoUrl: "https://github.com/mohammedsaead00/Norden",
    demoLabel: "View Code",
    highlights: [
      "Complete e-commerce functionality with product catalog and cart",
      "ASP.NET Core Identity for authentication and authorization",
      "Entity Framework Core with SQL Server for data persistence",
      "Clean Architecture with separation of concerns"
    ]
  },
  {
    id: 2,
    title: "Future Life - Life Planning Tool",
    description: "A life planning application deployed on Somee with a complete RESTful API backend. Features Google authentication integration and full deployment pipeline. The system analyzes financial and relationship scenarios to help users make informed decisions about their future.",
    techStack: [".NET 8", "ASP.NET Core Web API", "EF Core", "SQL Server", "Google OAuth", "Somee Hosting"],
    githubUrl: "https://github.com/mohammedsaead00/Future-Life",
    demoUrl: "http://www.futurelife.somee.com",
    demoLabel: "Live Demo",
    highlights: [
      "Built and deployed complete RESTful API on Somee hosting platform",
      "Integrated Google Sign-In (OAuth 2.0) for authentication",
      "Full backend deployment with database connectivity",
      "Multi-scenario analysis for financial and relationship planning"
    ]
  },
  {
    id: 3,
    title: "Coming Soon",
    description: "An exciting new project is currently in development. Stay tuned for updates on this upcoming work that will showcase advanced .NET backend capabilities and modern architectural patterns.",
    techStack: [".NET", "Coming Soon"],
    githubUrl: "#",
    demoUrl: "#",
    demoLabel: "Soon",
    highlights: [
      "Project currently in development",
      "Will feature modern .NET technologies",
      "Advanced architectural patterns",
      "Stay tuned for updates"
    ]
  }
];

export function renderProjects(): string {
  return `
    <section id="projects" class="py-24 bg-dark relative">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Portfolio</span>
          <h2 class="text-3xl sm:text-4xl font-bold mt-2 text-white">
            Featured <span class="text-primary">Projects</span>
          </h2>
          <p class="mt-4 text-slate-400 max-w-2xl mx-auto">
            A selection of projects showcasing my expertise in .NET backend development, 
            architectural patterns, and enterprise-grade solutions.
          </p>
        </div>
        
        <div class="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          ${projects.map(project => `
            <article class="group bg-darker rounded-2xl overflow-hidden border border-slate-800 hover:border-primary/30 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/5 flex flex-col">
              <!-- Project Header -->
              <div class="p-6 flex-1">
                <div class="flex items-start justify-between mb-4">
                  <div class="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                    </svg>
                  </div>
                  <span class="text-xs text-slate-500 font-mono">0${project.id}</span>
                </div>
                
                <h3 class="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  ${project.title}
                </h3>
                
                <p class="text-slate-400 text-sm leading-relaxed mb-4">
                  ${project.description}
                </p>
                
                <!-- Highlights -->
                <ul class="space-y-2 mb-6">
                  ${project.highlights.map(highlight => `
                    <li class="flex items-start gap-2 text-sm text-slate-500">
                      <svg class="w-4 h-4 text-primary mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span>${highlight}</span>
                    </li>
                  `).join('')}
                </ul>
              </div>
              
              <!-- Tech Stack -->
              <div class="px-6 py-4 bg-slate-900/50 border-t border-slate-800">
                <div class="flex flex-wrap gap-2 mb-4">
                  ${project.techStack.map(tech => `
                    <span class="px-2.5 py-1 text-xs bg-slate-800 text-slate-400 rounded-md border border-slate-700">
                      ${tech}
                    </span>
                  `).join('')}
                </div>
                
                <!-- Action Buttons -->
                <div class="flex gap-3">
                  <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" 
                     class="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    GitHub
                  </a>
                  <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer"
                     class="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-medium rounded-lg transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                    </svg>
                    ${project.demoLabel}
                  </a>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
