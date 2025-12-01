import React from 'react';
import Button from './Button';
import CategoryBubble from './CategoryBubble';
import { Category } from '../types';

// Cleaned list to 4 specific categories with images matching the reference aesthetic
const categories: Category[] = [
  {
    id: '1',
    name: 'Your cause',
    // Father hugging child - Warm, personal, emotional
    image: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&q=80&w=600&h=600',
    color: '#02a95c',
    position: '', 
    animationDelay: '0s',
    percentage: 35
  },
  {
    id: '3',
    name: 'Emergency',
    // Hands holding/comforting - Care, support, medical context
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=600&h=600', 
    color: '#02a95c',
    position: '',
    animationDelay: '1s',
    percentage: 60
  },
  {
    id: '4',
    name: 'Education',
    // Students/Teamwork - Bright, group setting, learning
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600&h=600',
    color: '#02a95c',
    position: '',
    animationDelay: '0.5s',
    percentage: 45
  },
  {
    id: '6',
    name: 'Business',
    // Friendly business owner portrait - Entrepreneurship, local business
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600&h=600',
    color: '#02a95c',
    position: '',
    animationDelay: '1.5s',
    percentage: 25
  }
];

interface HeroProps {
  onStartClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartClick }) => {
  return (
    <section className="relative overflow-hidden bg-white md:bg-gradient-to-b md:from-white md:to-gray-50/50 py-12 lg:py-24 min-h-[650px] flex items-center justify-center">
      
      {/* Background Decor - Subtle Dotted Pattern & Circle Path */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      </div>
      
      {/* Large Orbit Path Line (Subtle) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] border border-gray-100 rounded-[50%] -rotate-6 pointer-events-none hidden lg:block"></div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6">
        
        {/* Responsive Grid Layout */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-0">
          
          {/* LEFT COLUMN - Visuals (Desktop) */}
          <div className="hidden lg:flex flex-col gap-28 w-[25%] items-end pt-8 pr-4">
            <div className="animate-float-slow transition-transform hover:scale-105 duration-300 relative left-4">
               <CategoryBubble category={categories[0]} /> {/* Your Cause */}
            </div>
            <div className="animate-float-medium transition-transform hover:scale-105 duration-300 relative right-8">
               <CategoryBubble category={categories[1]} /> {/* Emergency */}
            </div>
          </div>

          {/* CENTER COLUMN - Main Text */}
          <div className="w-full lg:w-[48%] text-center flex flex-col items-center z-20 px-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-100 text-[#02a95c] font-bold text-xs uppercase tracking-wider mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#02a95c]"></span>
              #1 Fundraising Platform
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-[76px] font-extrabold text-gray-900 tracking-tight leading-[1.05] mb-8 drop-shadow-sm">
              Successful fundraisers <br className="hidden lg:block"/> start here
            </h1>
            
            <Button 
              onClick={onStartClick}
              size="lg" 
              className="!bg-[#2e5038] hover:!bg-[#24402d] !text-white !font-bold !px-12 !py-4 text-[17px] !rounded-xl shadow-xl shadow-green-900/10 transition-all transform hover:-translate-y-1 w-full sm:w-auto"
            >
              Start a GoFundMe
            </Button>
          </div>

          {/* RIGHT COLUMN - Visuals (Desktop) */}
          <div className="hidden lg:flex flex-col gap-28 w-[25%] items-start pt-8 pl-4">
             <div className="animate-float-medium transition-transform hover:scale-105 duration-300 relative right-4">
               <CategoryBubble category={categories[2]} /> {/* Education */}
            </div>
            <div className="animate-float-slow transition-transform hover:scale-105 duration-300 relative left-8">
               <CategoryBubble category={categories[3]} /> {/* Business */}
            </div>
          </div>

          {/* MOBILE - Visuals Grid (Below Button) */}
          <div className="lg:hidden w-full max-w-md mx-auto mt-6">
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 place-items-center">
               {categories.map((cat, idx) => (
                 <div key={cat.id} className={`${idx % 2 === 0 ? 'mt-0' : 'mt-8'}`}>
                    <CategoryBubble category={cat} isMobile />
                 </div>
               ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;