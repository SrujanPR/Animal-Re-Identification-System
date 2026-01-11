import { ArrowDown, Shield, Camera, Database, ChevronRight, ScanLine } from 'lucide-react';
import heroImage from '../assets/landing_img.png';
import tigerImage from '../assets/tiger_cause.png';
 

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center">
                <ScanLine className="w-6 h-6 text-white" />
              </div>
              <span className="text-white">Wildlife Re-ID</span>
            </div>
            <div className="hidden md:flex items-center gap-10">
              <button onClick={() => scrollToSection('hero')} className="text-white hover:text-emerald-400 transition-colors">Home</button>
              <button onClick={() => scrollToSection('about')} className="text-white hover:text-emerald-400 transition-colors">About</button>
              <button onClick={() => scrollToSection('conservation')} className="text-white hover:text-emerald-400 transition-colors">Our Cause</button>
              <button onClick={onGetStarted} className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-full hover:from-emerald-600 hover:to-teal-700 transition-all">
                Try It Out
              </button>
            </div>
            <button className="md:hidden text-white">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image - Full Screen */}
        <div className="absolute inset-0">
          <img 
            src={heroImage}
            alt="Wildlife in forest"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        {/* Left Content - Over Darker Trees */}
        <div className="absolute top-24 left-0 z-10 pt-8 pl-12 max-w-2xl">
          <p className="text-white drop-shadow-2xl leading-relaxed" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.8)' }}>
            Advanced non-invasive wildlife tracking powered by hybrid AI feature extraction and instant similarity search.
          </p>
        </div>

        {/* Bottom Stats - Below Deer */}
        <div className="absolute bottom-16 left-0 right-0 z-10">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              {/* Stats */}
              <div className="flex justify-center gap-24 mb-10">
                <div className="text-center">
                  <div className="text-yellow-200 mb-1">Animals in Database</div>
                  <div className="text-yellow-400 font-bold" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>3714</div>
                </div>
                <div className="text-center">
                  <div className="text-yellow-200 mb-1">Accuracy of Model</div>
                  <div className="text-yellow-400 font-bold" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>97%</div>
                </div>
              </div>

              <div className="text-center">
                <button 
                  onClick={() => scrollToSection('about')}
                  className="inline-flex items-center gap-2 text-white hover:text-yellow-400 transition-colors animate-bounce drop-shadow-lg"
                >
                  <span>Scroll to Explore</span>
                  <ArrowDown className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent"></div>
      </section>
      
      {/* About Section */}
      <section id="about" className="relative min-h-screen flex items-center py-24 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-white mb-8">
                About the Project
              </h2>
              <p className="text-slate-400 max-w-3xl mx-auto">
                Our cutting-edge re-identification system combines advanced computer vision with deep learning 
                to accurately identify and track individual animals across different camera trap images.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {/* Feature 1 */}
              <div className="group p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl hover:border-emerald-500/50 transition-all duration-300">
                <div className="w-14 h-14 mb-6 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl flex items-center justify-center border border-emerald-500/30 group-hover:scale-110 transition-transform">
                  <Camera className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-white mb-4">Smart Recognition</h3>
                <p className="text-slate-400">
                  Advanced neural networks analyze unique features like stripe patterns, spots, and facial characteristics 
                  to identify individual animals with remarkable accuracy.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl hover:border-teal-500/50 transition-all duration-300">
                <div className="w-14 h-14 mb-6 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center border border-teal-500/30 group-hover:scale-110 transition-transform">
                  <Database className="w-7 h-7 text-teal-400" />
                </div>
                <h3 className="text-white mb-4">Comprehensive Database</h3>
                <p className="text-slate-400">
                  Our extensive gallery of verified animal identities enables rapid matching and tracking of 
                  populations across different locations and time periods.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-2xl hover:border-cyan-500/50 transition-all duration-300">
                <div className="w-14 h-14 mb-6 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl flex items-center justify-center border border-cyan-500/30 group-hover:scale-110 transition-transform">
                  <Shield className="w-7 h-7 text-cyan-400" />
                </div>
                <h3 className="text-white mb-4">Conservation Impact</h3>
                <p className="text-slate-400">
                  Enable researchers and conservationists to monitor endangered species, track migration patterns, 
                  and make data-driven decisions for wildlife protection.
                </p>
              </div>
            </div>

            {/* How It Works */}
            <div className="p-8 bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-sm border border-slate-800/50 rounded-2xl">
              <h3 className="text-white mb-8 text-center">How It Works</h3>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-emerald-500/20 rounded-full flex items-center justify-center border border-emerald-500/30">
                    <span className="text-emerald-400">1</span>
                  </div>
                  <h4 className="text-white mb-2">Upload Image</h4>
                  <p className="text-slate-500">Submit a photo of the animal you want to identify</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-teal-500/20 rounded-full flex items-center justify-center border border-teal-500/30">
                    <span className="text-teal-400">2</span>
                  </div>
                  <h4 className="text-white mb-2">AI Analysis</h4>
                  <p className="text-slate-500">Our system extracts unique biometric features</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-cyan-500/20 rounded-full flex items-center justify-center border border-cyan-500/30">
                    <span className="text-cyan-400">3</span>
                  </div>
                  <h4 className="text-white mb-2">Database Match</h4>
                  <p className="text-slate-500">Compare against thousands of known individuals</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-500/30">
                    <span className="text-blue-400">4</span>
                  </div>
                  <h4 className="text-white mb-2">Get Results</h4>
                  <p className="text-slate-500">Receive identity with confidence scores</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conservation Section */}
      <section id="conservation" className="relative min-h-screen flex items-center py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-white mb-8">Our Cause</h1>
              <p className="text-slate-400 max-w-3xl mx-auto mb-12">
                Wildlife conservation is critical for maintaining biodiversity and ecosystem health. 
                Our re-identification technology plays a vital role in monitoring endangered species, 
                understanding population dynamics, and implementing effective protection strategies.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              {/* Left Content */}
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center border border-emerald-500/30">
                    <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white mb-2">Population Monitoring</h4>
                    <p className="text-slate-500">Track individual animals over time to understand population trends and breeding success</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-teal-500/20 rounded-lg flex items-center justify-center border border-teal-500/30">
                    <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white mb-2">Anti-Poaching Efforts</h4>
                    <p className="text-slate-500">Identify and protect vulnerable individuals, detecting threats before it's too late</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center border border-cyan-500/30">
                    <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white mb-2">Habitat Protection</h4>
                    <p className="text-slate-500">Map animal movements to identify critical habitats that need conservation priority</p>
                  </div>
                </div>
              </div>

              {/* Right Image - Tiger Circle */}
              <div className="flex justify-center">
                <div className="relative w-96 h-96">
                  <div className="absolute -inset-4 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full blur-2xl"></div>
                  <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-slate-800/50 shadow-2xl">
                    <img 
                      src={tigerImage}
                      alt="Tiger conservation"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Centered Try It Out Button */}
            <div className="text-center">
              <button 
                onClick={onGetStarted}
                className="group inline-flex items-center gap-3 px-12 py-5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-full hover:from-emerald-600 hover:to-teal-700 transition-all hover:shadow-2xl hover:shadow-emerald-500/50 hover:scale-105"
              >
                <span>Try It Out</span>
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-slate-800/50 py-12 bg-slate-950">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center">
                <ScanLine className="w-6 h-6 text-white" />
              </div>
              <span className="text-white">Wildlife Re-ID</span>
            </div>
            <p className="text-slate-500">© 2025 Wildlife Re-identification System</p>
          </div>
        </div>
      </footer>
    </div>
  );
}