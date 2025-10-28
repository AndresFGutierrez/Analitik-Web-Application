import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { BarChart3 } from 'lucide-react';

interface LogoProps {
  variant?: 'full' | 'icon' | 'text';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

// Edit this URL to change the logo throughout the application
const LOGO_URL = "https://images.unsplash.com/photo-1628760584600-6c31148991e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhbmFseXRpY3MlMjBsb2dvJTIwYmx1ZSUyMHRlY2h8ZW58MXx8fHwxNzU5NTI0NjcyfDA&ixlib=rb-4.1.0&q=80&w=1080";

export function Logo({ variant = 'full', size = 'md', className = '' }: LogoProps) {
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return {
          container: 'h-8',
          image: 'h-8 w-8',
          text: 'text-lg',
          icon: 'h-6 w-6'
        };
      case 'lg':
        return {
          container: 'h-12',
          image: 'h-12 w-12',
          text: 'text-3xl',
          icon: 'h-10 w-10'
        };
      default: // md
        return {
          container: 'h-10',
          image: 'h-10 w-10',
          text: 'text-2xl',
          icon: 'h-8 w-8'
        };
    }
  };

  const sizeClasses = getSizeClasses();

  if (variant === 'icon') {
    return (
      <div className={`flex items-center justify-center ${sizeClasses.container} ${className}`}>
        <ImageWithFallback
          src={LOGO_URL}
          alt="Analitik Logo"
          className={`${sizeClasses.image} object-cover rounded-lg`}
        />
      </div>
    );
  }

  if (variant === 'text') {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <BarChart3 className={`${sizeClasses.icon} text-blue-600`} />
        <span className={`font-bold text-blue-600 ${sizeClasses.text}`}>Analitik</span>
      </div>
    );
  }

  // variant === 'full'
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <ImageWithFallback
        src={LOGO_URL}
        alt="Analitik Logo"
        className={`${sizeClasses.image} object-cover rounded-lg`}
      />
      <span className={`font-bold text-blue-600 ${sizeClasses.text}`}>Analitik</span>
    </div>
  );
}