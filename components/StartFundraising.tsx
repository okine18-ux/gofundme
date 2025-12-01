import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronDown, Search, MapPin, Check } from 'lucide-react';

const categories = [
  "Animals", "Business", "Community", "Competitions", "Creative", 
  "Education", "Emergencies", "Environment", "Events", "Faith", 
  "Family", "Funerals & Memorials", "Medical", "Monthly Bills", 
  "Newlyweds", "Other", "Sports", "Travel"
];

const tier1And2Countries = [
  "United States", "United Kingdom", "Canada", "Australia", "Germany", 
  "France", "Italy", "Spain", "Netherlands", "Sweden", "Norway", 
  "Denmark", "Finland", "Switzerland", "New Zealand", "Belgium", 
  "Austria", "Ireland", "Luxembourg", "Japan", "South Korea", 
  "Singapore", "United Arab Emirates"
].sort();

interface StartFundraisingProps {
  onBack: () => void;
  onNext: () => void;
}

const StartFundraising: React.FC<StartFundraisingProps> = ({ onBack, onNext }) => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [country, setCountry] = useState('United States');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCountries = tier1And2Countries.filter(c => 
    c.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 max-w-3xl mx-auto">
        <button 
          onClick={onBack} 
          className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors focus:outline-none"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
        </button>
        
        {/* Logo - No Click Action */}
        <div className="gofundme-box pointer-events-none select-none">
           <img 
            className="gofundme-logo !w-[140px] md:!w-[200px]" 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/GoFundMe_logo.svg/2560px-GoFundMe_logo.svg.png" 
            alt="GoFundMe Logo" 
           />
        </div>

        <button className="text-[14px] font-medium hover:underline text-gray-700">
          Sign in
        </button>
      </header>

      {/* Main Content */}
      <main className="max-w-[580px] mx-auto px-6 pt-8 pb-24">
        
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-[28px] md:text-3xl font-bold text-gray-900 leading-tight mb-3">
            Let’s begin your fundraising journey
          </h1>
          <p className="text-gray-500 font-light text-lg">
            We’re here to guide you every step of the way.
          </p>
        </div>

        {/* Location Section */}
        <div className="mb-10">
          <label className="block text-[15px] font-bold text-gray-900 mb-2">
            Where will the funds go?
          </label>
          <p className="text-[14px] text-gray-500 mb-4 leading-relaxed">
            Please choose the location where you plan to withdraw your funds. This ensures compliance with local banking regulations.
          </p>

          <div className="relative" ref={dropdownRef}>
            <div 
              onClick={() => {
                setIsDropdownOpen(!isDropdownOpen);
                if (!isDropdownOpen) setSearchQuery('');
              }}
              className={`
                w-full border rounded-xl px-4 h-[60px] flex justify-between items-center cursor-pointer transition-all
                ${isDropdownOpen ? 'border-gray-900 ring-1 ring-gray-900' : 'border-gray-400 hover:border-gray-800'}
              `}
            >
               <div className="flex flex-col items-start overflow-hidden">
                 <span className="text-xs text-gray-500 mb-0.5 font-medium uppercase tracking-wider">Country of residence</span>
                 <span className="text-gray-900 font-medium text-[16px] truncate">{country}</span>
               </div>
               <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </div>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-2xl max-h-[300px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                {/* Search Bar */}
                <div className="p-3 border-b border-gray-100 bg-gray-50">
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input 
                      autoFocus
                      type="text"
                      placeholder="Search country..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#02a95c] focus:ring-1 focus:ring-[#02a95c]"
                    />
                  </div>
                </div>
                
                {/* List */}
                <div className="overflow-y-auto flex-1 p-1">
                  {filteredCountries.length > 0 ? (
                    filteredCountries.map((c) => (
                      <button
                        key={c}
                        onClick={() => {
                          setCountry(c);
                          setIsDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg text-[15px] text-gray-700 font-medium flex items-center justify-between group"
                      >
                        {c}
                        {country === c && <Check className="w-4 h-4 text-[#02a95c]" />}
                      </button>
                    ))
                  ) : (
                    <div className="p-4 text-center text-gray-500 text-sm">
                      No countries found.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Categories Section */}
        <div className="mb-8">
           <label className="block text-[15px] font-bold text-gray-900 mb-4">
            What best describes your fundraiser?
          </label>
          
          <div className="flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`
                  px-4 py-2 rounded-full border text-[14px] transition-all duration-200
                  ${selectedCategory === cat 
                    ? 'border-[#02a95c] bg-[#effcf5] text-[#02a95c] ring-1 ring-[#02a95c] font-semibold shadow-sm' 
                    : 'border-gray-300 text-gray-600 hover:border-gray-400 hover:bg-gray-50 font-medium'}
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        {/* Next Button */}
        <div className="mt-12">
           <button 
            disabled={!selectedCategory}
            onClick={onNext}
            className={`
              w-full font-bold text-lg py-4 rounded-xl transition-all shadow-md
              ${selectedCategory 
                ? 'bg-[#02a95c] hover:bg-[#029652] text-white transform hover:-translate-y-0.5' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
            `}
           >
             Start a GoFundMe for free
           </button>
        </div>

      </main>
    </div>
  );
}

export default StartFundraising;