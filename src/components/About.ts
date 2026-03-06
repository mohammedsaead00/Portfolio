export function renderAbout(): string {
  return `
    <section id="about" class="py-24 bg-dark relative">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <!-- Content -->
          <div>
            <span class="text-primary font-semibold text-sm uppercase tracking-wider">About Me</span>
            <h2 class="text-3xl sm:text-4xl font-bold mt-2 mb-6 text-white">
              Passionate About Building 
              <span class="text-primary">High-Performance</span> Systems
            </h2>
            
            <div class="space-y-4 text-slate-400 leading-relaxed">
              <p>
                I'm a passionate Backend Developer and a student at the Faculty of Science, Alexandria University, 
                majoring in Software Industry and Multimedia. While my academic journey exposed me to various technologies, 
                I found my true passion in backend development, specifically with <strong class="text-slate-200">.NET</strong>.
              </p>
              <p>
                I've worked on several projects using <strong class="text-slate-200">C#</strong> and 
                <strong class="text-slate-200">.NET Core</strong>, and I genuinely enjoyed the process of building 
                robust APIs and server-side applications. Every project taught me something new and deepened my 
                appreciation for clean, scalable code.
              </p>
              <p>
                I'm always eager to expand my knowledge, explore new technologies, and keep up with the evolving world 
                of software development. Currently, I'm also exploring how <strong class="text-slate-200">AI</strong> 
                can enhance backend systems and integrate with modern applications.
              </p>
            </div>
            
            <!-- Stats -->
            <div class="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-800">
              <div>
                <div class="text-2xl sm:text-3xl font-bold text-white">Student</div>
                <div class="text-sm text-slate-500 mt-1">Alexandria University</div>
              </div>
              <div>
                <div class="text-2xl sm:text-3xl font-bold text-white">.NET</div>
                <div class="text-sm text-slate-500 mt-1">Specialization</div>
              </div>
              <div>
                <div class="text-2xl sm:text-3xl font-bold text-white">AI</div>
                <div class="text-sm text-slate-500 mt-1">Exploring</div>
              </div>
            </div>
          </div>
          
          <!-- Code snippet visual -->
          <div class="relative">
            <div class="absolute -inset-4 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-2xl"></div>
            <div class="relative bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-2xl">
              <div class="flex items-center gap-2 px-4 py-3 bg-slate-800/50 border-b border-slate-700">
                <div class="w-3 h-3 rounded-full bg-red-500"></div>
                <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div class="w-3 h-3 rounded-full bg-green-500"></div>
                <span class="ml-2 text-xs text-slate-500">Program.cs</span>
              </div>
              <pre class="p-4 text-sm overflow-x-auto"><code class="language-csharp"><span class="text-purple-400">var</span> <span class="text-blue-400">builder</span> = <span class="text-slate-300">WebApplication</span>.<span class="text-yellow-400">CreateBuilder</span>(args);

<span class="text-slate-500">// Add services</span>
builder.Services.<span class="text-yellow-400">AddControllers</span>();
builder.Services.<span class="text-yellow-400">AddDbContext</span>&lt;<span class="text-teal-400">AppDbContext</span>&gt;(options =>
    options.<span class="text-yellow-400">UseSqlServer</span>(connectionString));

<span class="text-slate-500">// Clean Architecture</span>
builder.Services.<span class="text-yellow-400">AddApplication</span>();
builder.Services.<span class="text-yellow-400">AddInfrastructure</span>();

<span class="text-purple-400">var</span> <span class="text-blue-400">app</span> = builder.<span class="text-yellow-400">Build</span>();
app.<span class="text-yellow-400">MapControllers</span>();
app.<span class="text-yellow-400">Run</span>();</code></pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
