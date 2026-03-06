export function renderContact(): string {
  return `
    <section id="contact" class="py-24 bg-darker relative">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <span class="text-primary font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
          <h2 class="text-3xl sm:text-4xl font-bold mt-2 text-white">
            Let's Work <span class="text-primary">Together</span>
          </h2>
          <p class="mt-4 text-slate-400 max-w-2xl mx-auto">
            Have a project in mind or looking for a backend developer? 
            I'd love to hear from you. Let's build something amazing.
          </p>
        </div>
        
        <div class="grid lg:grid-cols-2 gap-12">
          <!-- Contact Form -->
          <div class="bg-dark rounded-2xl p-8 border border-slate-800">
            <h3 class="text-xl font-semibold text-white mb-6">Send a Message</h3>
            <form id="contactForm" class="space-y-6">
              <div class="grid sm:grid-cols-2 gap-6">
                <div>
                  <label for="name" class="block text-sm font-medium text-slate-400 mb-2">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required
                    class="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label for="email" class="block text-sm font-medium text-slate-400 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required
                    class="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div>
                <label for="subject" class="block text-sm font-medium text-slate-400 mb-2">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  required
                  class="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Project inquiry"
                />
              </div>
              
              <div>
                <label for="message" class="block text-sm font-medium text-slate-400 mb-2">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  required
                  class="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                class="w-full px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                </svg>
              </button>
            </form>
          </div>
          
          <!-- Contact Info -->
          <div class="flex flex-col justify-between">
            <div class="space-y-8">
              <div>
                <h3 class="text-xl font-semibold text-white mb-6">Contact Information</h3>
                <p class="text-slate-400 leading-relaxed">
                  I'm currently open to new opportunities and interesting projects. 
                  Whether you have a question or just want to say hi, I'll do my best to get back to you!
                </p>
              </div>
              
              <!-- Social Links -->
              <div class="space-y-4">
                <a href="https://www.linkedin.com/in/mohammed-saead-56a3092a9" target="_blank" rel="noopener noreferrer"
                   class="flex items-center gap-4 p-4 bg-dark rounded-xl border border-slate-800 hover:border-primary/30 hover:bg-dark/80 transition-all duration-300 group">
                  <div class="w-12 h-12 rounded-lg bg-[#0077b5]/10 flex items-center justify-center group-hover:bg-[#0077b5]/20 transition-colors">
                    <svg class="w-6 h-6 text-[#0077b5]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <div>
                    <div class="text-white font-medium">LinkedIn</div>
                    <div class="text-sm text-slate-500">Connect professionally</div>
                  </div>
                  <svg class="w-5 h-5 text-slate-600 ml-auto group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </a>
                
                <a href="https://github.com/mohammedsaead00" target="_blank" rel="noopener noreferrer"
                   class="flex items-center gap-4 p-4 bg-dark rounded-xl border border-slate-800 hover:border-primary/30 hover:bg-dark/80 transition-all duration-300 group">
                  <div class="w-12 h-12 rounded-lg bg-slate-700/20 flex items-center justify-center group-hover:bg-slate-700/30 transition-colors">
                    <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </div>
                  <div>
                    <div class="text-white font-medium">GitHub</div>
                    <div class="text-sm text-slate-500">View my code</div>
                  </div>
                  <svg class="w-5 h-5 text-slate-600 ml-auto group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </a>
                
                <a href="mohammedsaead643@gmail.com"
                   class="flex items-center gap-4 p-4 bg-dark rounded-xl border border-slate-800 hover:border-primary/30 hover:bg-dark/80 transition-all duration-300 group">
                  <div class="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <div>
                    <div class="text-white font-medium">Email</div>
                    <div class="text-sm text-slate-500">mohammedsaead643@gmail.com</div>
                  </div>
                  <svg class="w-5 h-5 text-slate-600 ml-auto group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </a>
              </div>
            </div>
            
            <!-- Availability Badge -->
            <div class="mt-8 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
              <div class="flex items-center gap-3">
                <div class="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                <span class="text-green-400 font-medium">Available for new opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
