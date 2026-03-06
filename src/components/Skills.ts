interface Skill {
  name: string;
  icon: string;
  category: string;
}

const skills: Skill[] = [
  // Core .NET
  { name: 'C#', icon: '⚡', category: 'Core' },
  { name: '.NET Core', icon: '🔷', category: 'Core' },
  { name: '.NET 8/9', icon: '🔷', category: 'Core' },
  { name: 'ASP.NET Core', icon: '🌐', category: 'Core' },
  
  // Web API & Services
  { name: 'RESTful APIs', icon: '🔌', category: 'API' },
  { name: 'Web API', icon: '🔌', category: 'API' },

  
  // Data Access
  { name: 'Entity Framework Core', icon: '🗄️', category: 'Data' },
  
  { name: 'SQL Server', icon: '📊', category: 'Data' },

 
  // Architecture & Patterns
  { name: 'Clean Architecture', icon: '🏗️', category: 'Architecture' },
  { name: 'Domain-Driven Design', icon: '📐', category: 'Architecture' },
  { name: 'CQRS', icon: '🔄', category: 'Architecture' },
  { name: 'Event Sourcing', icon: '📝', category: 'Architecture' },
  { name: 'Repository Pattern', icon: '📦', category: 'Architecture' },
  { name: 'Unit of Work', icon: '🔗', category: 'Architecture' },
  { name: 'Dependency Injection', icon: '💉', category: 'Architecture' },
  { name: 'SOLID Principles', icon: '📋', category: 'Architecture' },
  
  // Microservices
  { name: 'Microservices', icon: '🏛️', category: 'Microservices' },
  { name: 'Docker', icon: '🐳', category: 'Microservices' },

  
  // Testing & Quality
  { name: 'xUnit', icon: '✅', category: 'Testing' },
  { name: 'NUnit', icon: '✔️', category: 'Testing' },
  { name: 'Moq', icon: '🎭', category: 'Testing' },
  { name: 'FluentAssertions', icon: '💬', category: 'Testing' },
  { name: 'Integration Testing', icon: '🔗', category: 'Testing' },
  
  // Tools & DevOps
  { name: 'Git', icon: '🌿', category: 'Tools' },
  { name: 'Azure DevOps', icon: '🔷', category: 'Tools' },
  { name: 'GitHub Actions', icon: '🐙', category: 'Tools' },
 
  { name: 'Swagger/OpenAPI', icon: '📘', category: 'Tools' },
  
];

const categories = ['Core', 'API', 'Data', 'Architecture', 'Microservices', 'Testing', 'Tools'];

export function renderSkills(): string {
  const skillsByCategory = categories.map(cat => ({
    category: cat,
    items: skills.filter(s => s.category === cat)
  }));

  return `
    <section id="skills" class="py-24 bg-darker relative">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Technical Skills</span>
          <h2 class="text-3xl sm:text-4xl font-bold mt-2 text-white">
            Technologies & <span class="text-primary">Expertise</span>
          </h2>
          <p class="mt-4 text-slate-400 max-w-2xl mx-auto">
            A comprehensive toolkit built around the .NET ecosystem, focusing on scalable architectures, 
            clean code practices, and modern backend development patterns.
          </p>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${skillsByCategory.map(({ category, items }) => `
            <div class="bg-dark/50 backdrop-blur-sm rounded-xl p-6 border border-slate-800 hover:border-primary/30 transition-all duration-300 group">
              <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <span class="text-primary font-bold text-lg">${category[0]}</span>
                </div>
                <h3 class="text-lg font-semibold text-white">${category}</h3>
              </div>
              <div class="flex flex-wrap gap-2">
                ${items.map(skill => `
                  <span class="px-3 py-1.5 bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 text-sm rounded-lg border border-slate-700/50 hover:border-primary/30 transition-all duration-200 flex items-center gap-1.5">
                    <span>${skill.icon}</span>
                    ${skill.name}
                  </span>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
