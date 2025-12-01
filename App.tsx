import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import StoryGenerator from './components/StoryGenerator';
import StartFundraising from './components/StartFundraising';
import FreeDonationPage from './components/FreeDonationPage';
import { Heart, ShieldCheck, Zap, Clock } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'start' | 'free-donation'>('home');

  if (currentView === 'start') {
    return (
      <StartFundraising 
        onBack={() => setCurrentView('home')} 
        onNext={() => setCurrentView('free-donation')} 
      />
    );
  }

  if (currentView === 'free-donation') {
    return <FreeDonationPage onBack={() => setCurrentView('start')} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header onStartClick={() => setCurrentView('start')} />
      
      <main>
        <Hero onStartClick={() => setCurrentView('start')} />
        
        {/* Text Stats Section matching screenshot */}
        <div className="bg-white pb-12 pt-4 px-6 md:px-0">
           <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 leading-tight">
                More than $50 million is raised every week on GoFundMe.*
              </h2>
              <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-light mb-8">
                Get started in just a few minutes — with helpful new tools, it’s easier than ever to pick the perfect title, write a compelling story, and share it with the world.
              </p>
           </div>
        </div>

        {/* Yellow Banner */}
        <div className="bg-[#fff9ea] py-6 border-t border-gray-100 mb-12">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-3">
             <div className="bg-white p-1.5 rounded-full border border-gray-200">
                <Clock className="w-5 h-5 text-gray-800" />
             </div>
             <span className="text-gray-800 font-medium text-lg">1 donation made every second</span>
          </div>
        </div>

        {/* Feature Grid */}
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-gray-900">The trusted place to fundraise</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 text-[#02a95c]">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Trust & Safety</h3>
              <p className="text-gray-600">
                We have your back with a global team dedicated to protecting you and your donors from fraud.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 text-[#02a95c]">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Speed & Ease</h3>
              <p className="text-gray-600">
                Start a fundraiser in minutes. Receive donations immediately and manage funds easily.
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 text-[#02a95c]">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-3">Social Reach</h3>
              <p className="text-gray-600">
                Harness the power of social media to spread your story and get more support.
              </p>
            </div>
          </div>
        </section>

        {/* AI Story Generator Tool */}
        <StoryGenerator />

        {/* Start CTA Section */}
        <section className="bg-[#02a95c] py-20 text-center text-white relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
           <div className="relative z-10 max-w-4xl mx-auto px-4">
             <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to get started?</h2>
             <p className="text-green-50 text-lg mb-8 max-w-2xl mx-auto">
               Join thousands of others who are making a difference today. It only takes a few minutes to set up.
             </p>
             <button 
               onClick={() => setCurrentView('start')}
               className="bg-yellow-400 text-black font-bold py-4 px-10 rounded-full hover:bg-yellow-300 transition-colors shadow-lg transform hover:-translate-y-1"
             >
               Start a GoFundMe
             </button>
           </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-white font-bold mb-4">Fundraise for</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Medical</a></li>
              <li><a href="#" className="hover:text-white">Emergency</a></li>
              <li><a href="#" className="hover:text-white">Memorial</a></li>
              <li><a href="#" className="hover:text-white">Education</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Learn more</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">How it works</a></li>
              <li><a href="#" className="hover:text-white">Why GoFundMe</a></li>
              <li><a href="#" className="hover:text-white">Common questions</a></li>
              <li><a href="#" className="hover:text-white">Success stories</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Help center</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">Press center</a></li>
              <li><a href="#" className="hover:text-white">Careers</a></li>
            </ul>
          </div>
           <div>
             <div className="flex items-center gap-1 mb-4">
              <span className="text-xl font-bold text-white tracking-tight">gofundme</span>
              <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-1.5"></div>
            </div>
            <p className="text-sm">
              &copy; 2010-2024 GoFundMe. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
