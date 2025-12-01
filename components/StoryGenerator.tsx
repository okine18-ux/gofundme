import React, { useState } from 'react';
import { Wand2, Sparkles, Copy, Check } from 'lucide-react';
import Button from './Button';
import { generateFundraiserStory } from '../services/geminiService';
import { FundraiserIdea } from '../types';

const StoryGenerator: React.FC = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<FundraiserIdea>({
    title: '',
    beneficiary: '',
    goal: '',
    details: ''
  });
  const [generatedStory, setGeneratedStory] = useState('');
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const story = await generateFundraiserStory(formData);
    setGeneratedStory(story);
    setIsLoading(false);
    setStep(2);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedStory);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">
          
          {/* Left Side: Illustration/Context */}
          <div className="bg-[#02a95c] p-10 md:w-1/3 flex flex-col justify-between text-white relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
                </svg>
             </div>
             
             <div className="relative z-10">
               <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                 <Wand2 className="w-6 h-6 text-white" />
               </div>
               <h3 className="text-2xl font-bold mb-2">AI Story Assistant</h3>
               <p className="text-green-50 opacity-90 text-sm leading-relaxed">
                 Struggling to find the right words? Let our AI draft a touching and effective story for your fundraiser in seconds.
               </p>
             </div>

             <div className="relative z-10 mt-8">
               <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider opacity-75">
                 <Sparkles className="w-4 h-4" />
                 Powered by Gemini
               </div>
             </div>
          </div>

          {/* Right Side: Form or Result */}
          <div className="p-8 md:w-2/3">
            {step === 1 ? (
              <form onSubmit={handleGenerate} className="space-y-4">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Tell us about your cause</h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Title</label>
                    <input 
                      required
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="e.g., Help Sarah Beat Cancer"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#02a95c] focus:border-transparent outline-none transition-shadow"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Beneficiary</label>
                    <input 
                      required
                      name="beneficiary"
                      value={formData.beneficiary}
                      onChange={handleInputChange}
                      placeholder="e.g., My sister Sarah"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#02a95c] focus:border-transparent outline-none transition-shadow"
                    />
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Goal Amount</label>
                   <input 
                      required
                      name="goal"
                      value={formData.goal}
                      onChange={handleInputChange}
                      placeholder="e.g., $10,000"
                      className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#02a95c] focus:border-transparent outline-none transition-shadow"
                    />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Key Details</label>
                  <textarea 
                    required
                    name="details"
                    value={formData.details}
                    onChange={handleInputChange}
                    placeholder="Briefly explain what happened, why funds are needed, and how they will be used..."
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#02a95c] focus:border-transparent outline-none transition-shadow resize-none"
                  />
                </div>

                <div className="pt-2">
                  <Button type="submit" fullWidth disabled={isLoading}>
                    {isLoading ? (
                      <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating Story...
                      </span>
                    ) : 'Draft My Story'}
                  </Button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-xl font-bold text-gray-900">Your Story Draft</h4>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setStep(1)}
                      className="text-sm text-gray-500 hover:text-gray-900 underline"
                    >
                      Edit Inputs
                    </button>
                  </div>
                </div>
                
                <div className="flex-grow bg-gray-50 p-4 rounded-lg border border-gray-200 text-gray-700 text-sm leading-relaxed overflow-y-auto max-h-[300px] whitespace-pre-wrap mb-6">
                  {generatedStory}
                </div>

                <div className="flex gap-3">
                   <Button 
                    onClick={copyToClipboard}
                    variant={copied ? "primary" : "secondary"}
                    className="flex-1 flex items-center justify-center gap-2"
                   >
                     {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                     {copied ? "Copied!" : "Copy Text"}
                   </Button>
                   <Button onClick={() => window.location.reload()} variant="outline">
                     New
                   </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoryGenerator;