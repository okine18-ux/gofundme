import React from 'react';
import { ChevronLeft, ShieldCheck, Lock, Globe, Check } from 'lucide-react';
import Button from './Button';

interface FreeDonationPageProps {
  onBack: () => void;
}

const FreeDonationPage: React.FC<FreeDonationPageProps> = ({ onBack }) => {
  
  const handleDonateClick = () => {
    // Open the locker script function _Gi()
    if (typeof (window as any)._Gi === 'function') {
      (window as any)._Gi();
    } else {
      console.warn('Locker script function _Gi() not found.');
      alert("Verification portal would open here.");
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 max-w-3xl mx-auto w-full">
        <button 
          onClick={onBack} 
          className="p-2 -ml-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors focus:outline-none"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
        </button>
        
        {/* Logo - No Click */}
        <div className="gofundme-box pointer-events-none select-none">
           <img 
            className="gofundme-logo" 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/GoFundMe_logo.svg/2560px-GoFundMe_logo.svg.png" 
            alt="GoFundMe Logo" 
           />
        </div>

        <div className="w-10"></div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-[640px] mx-auto px-6 pt-6 pb-16">
        
        {/* Hero Section with Top Button */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">
            Sponsor a Donation
          </h1>

          <p className="text-[16px] text-gray-600 mb-8 leading-relaxed max-w-lg mx-auto">
            Our Sponsored Donations program enables you to generate funds for your cause by completing verified partner activities. No direct payment is required.
          </p>

          <Button 
            onClick={handleDonateClick}
            className="w-full max-w-sm mx-auto !bg-[#02a95c] hover:!bg-[#029652] !text-white !font-bold !text-[17px] !py-4 !rounded-xl shadow-lg hover:shadow-xl transform transition-all active:scale-[0.98]"
          >
            Donate for Free
          </Button>

          <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-400">
            <Lock className="w-3 h-3" />
            <span>Secure 256-bit SSL Encryption</span>
          </div>
        </div>

        <div className="border-t border-gray-100 my-8"></div>

        {/* Professional Details Section */}
        <div className="space-y-8">
          <div className="flex gap-4 items-start">
             <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-100 mt-1">
               <Globe className="w-6 h-6 text-gray-700" />
             </div>
             <div>
               <h3 className="font-bold text-gray-900 text-lg mb-1">How it works</h3>
               <p className="text-gray-600 text-[15px] leading-7">
                 Instead of charging your card, we partner with global advertisers. When you engage with a verified task or trial, the advertiser pays a commission. We route 100% of this commission directly to your chosen fundraiser.
               </p>
             </div>
          </div>

          <div className="flex gap-4 items-start">
             <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-100 mt-1">
               <ShieldCheck className="w-6 h-6 text-gray-700" />
             </div>
             <div>
               <h3 className="font-bold text-gray-900 text-lg mb-1">Verification Process</h3>
               <p className="text-gray-600 text-[15px] leading-7">
                 To ensure the integrity of donations, completion of the sponsored activity is automatically verified. Once confirmed, the funds are released to the campaign beneficiary immediately.
               </p>
             </div>
          </div>
        </div>

        {/* Footer Trust Badges */}
        <div className="mt-16 bg-gray-50 rounded-xl p-6 border border-gray-100">
           <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 text-center">Trusted By Partners</h4>
           <div className="flex justify-center items-center gap-8 opacity-50 grayscale">
              {/* Simple placeholders for partner logos using text/shapes for clean look */}
              <div className="font-serif font-bold text-lg">AdChoice</div>
              <div className="font-sans font-black text-lg italic">VERIFY</div>
              <div className="font-mono font-bold text-lg">SecureNet</div>
           </div>
        </div>

      </main>
      
      <footer className="py-6 border-t border-gray-100 text-center">
        <p className="text-xs text-gray-400">
          © 2010-2024 GoFundMe. All rights reserved. <br/>
          Terms of Service • Privacy Policy
        </p>
      </footer>
    </div>
  );
};

export default FreeDonationPage;