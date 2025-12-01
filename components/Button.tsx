import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";
  
  const variants = {
    primary: "bg-[#02a95c] hover:bg-[#029652] text-white focus:ring-[#02a95c] rounded-xl shadow-md hover:shadow-lg",
    secondary: "bg-yellow-400 hover:bg-yellow-500 text-black focus:ring-yellow-400 rounded-xl shadow-sm hover:shadow-md",
    outline: "border border-gray-200 hover:border-gray-300 text-gray-700 bg-white hover:bg-gray-50 rounded-xl shadow-sm",
    ghost: "bg-transparent hover:bg-gray-50 text-gray-600 hover:text-gray-900 rounded-lg",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;