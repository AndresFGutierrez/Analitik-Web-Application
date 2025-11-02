import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Skeleton } from './ui/skeleton';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Logo } from './Logo';
import { BarChart3, TrendingUp, Users, CheckCircle2 } from 'lucide-react';

interface AuthScreenProps {
  onLogin: (userData: { email: string; name?: string }) => void;
}

export function AuthScreen({ onLogin }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  // Simulate initial page load
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    // Llamada al endpoint del backend
    const response = await fetch(isLogin ? '/Login' : '/Register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
        fullName: formData.fullName
      })
    });

    const data = await response.json();

    if (data.success) {
      // Si el backend responde correctamente
      onLogin({
        email: formData.email,
        name: data.name || formData.fullName
      });
    } else {
      // Mostrar mensaje de error si el backend lo envía
      alert(data.error || 'Error al iniciar sesión');
    }
  } catch (error) {
    console.error('Error al conectar con el backend:', error);
    alert('Error al conectar con el servidor.');
  } finally {
    setIsLoading(false);
  }
};

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Visual Section - 40% */}
      <div className="hidden lg:flex lg:w-2/5 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent"></div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 400 400" fill="none">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white">
          

          {/* Main Illustration */}
          <div className="mb-8 relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1746115486720-2e9ebdbd0a69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwY2hhcnRzJTIwZ3JhcGhzJTIwbW9kZXJuJTIwYmx1ZXxlbnwxfHx8fDE3NTk0NTU5MTd8MA&ixlib=rb-4.1.0&q=80&w=400"
              alt="Data Analytics Visualization"
              className="w-80 h-80 object-cover rounded-2xl shadow-2xl border-4 border-white/20"
            />
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-white/20 backdrop-blur-sm rounded-xl p-3">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Feature Highlights */}
          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-2 text-blue-100">
              <CheckCircle2 className="w-4 h-4" />
              <span>Paneles Interactivos</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-blue-100">
              <CheckCircle2 className="w-4 h-4" />
              <span>Análisis Impulsados por IA</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-blue-100">
              <CheckCircle2 className="w-4 h-4" />
              <span>Analítica en Tiempo Real</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Form Section - 60% */}
      <div className="flex-1 lg:w-3/5 flex items-center justify-center p-6 lg:p-12">
        {isInitialLoading ? (
          <Card className="w-full max-w-lg p-8 shadow-xl border-0 bg-white dark:bg-[#273043]">
            <div className="text-center mb-8">
              <Skeleton className="h-16 w-48 mx-auto mb-4" />
              <Skeleton className="h-4 w-64 mx-auto mb-6" />
              <Skeleton className="h-8 w-48 mx-auto mb-2" />
              <Skeleton className="h-4 w-full max-w-xs mx-auto" />
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-12 w-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-12 w-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-12 w-full" />
              </div>
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-4 w-48 mx-auto" />
              <Skeleton className="h-px w-full" />
              <div className="grid grid-cols-2 gap-3">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            </div>
          </Card>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-lg"
          >
            <Card className="p-8 shadow-xl border-0 bg-white dark:bg-[#273043]">
            <motion.div 
              key={isLogin ? 'login' : 'signup'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="text-center mb-8"
            >
              {/* Logo - Always shown */}
              <div className="mb-6">
                <Logo variant="full" size="lg" className="justify-center mb-2" />
                <p className="text-slate-600 dark:text-[#E5E7EB] text-center">Plataforma Empresarial de Analítica de Datos</p>
              </div>
              
              <h2 className="text-2xl font-bold text-slate-900 dark:text-[#F1F5F9] mb-2">
                {isLogin ? 'Bienvenido de Nuevo' : 'Crea tu Cuenta Gratuita'}
              </h2>
              <p className="text-slate-600 dark:text-[#E5E7EB]">
                {isLogin ? 'Inicia sesión para acceder a tu panel de análisis' : 'Comienza con potentes análisis de datos'}
              </p>
            </motion.div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-2"
              >
                <Label htmlFor="fullName" className="text-slate-900 dark:text-[#F1F5F9]">Nombre Completo</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Ingresa tu Nombre Completo aquí"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  required={!isLogin}
                  className="h-12 bg-slate-50 dark:bg-[#334155] border-slate-200 dark:border-[#374151] text-slate-900 dark:text-[#F1F5F9] placeholder:text-slate-400 dark:placeholder:text-[#E5E7EB]/60 focus:border-blue-500 focus:ring-blue-500 transition-all duration-150 focus:scale-105"
                />
              </motion.div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-900 dark:text-[#F1F5F9]">Correo Electrónico</Label>
              <Input
                id="email"
                type="email"
                placeholder="Ingresa tu Correo Electrónico aquí"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                required
                className="h-12 bg-slate-50 dark:bg-[#334155] border-slate-200 dark:border-[#374151] text-slate-900 dark:text-[#F1F5F9] placeholder:text-slate-400 dark:placeholder:text-[#E5E7EB]/60 focus:border-blue-500 focus:ring-blue-500 transition-all duration-150 focus:scale-105"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-900 dark:text-[#F1F5F9]">Contraseña</Label>
              <Input
                id="password"
                type="password"
                placeholder="Ingresa tu Contraseña aquí"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                required
                className="h-12 bg-slate-50 dark:bg-[#334155] border-slate-200 dark:border-[#374151] text-slate-900 dark:text-[#F1F5F9] placeholder:text-slate-400 dark:placeholder:text-[#E5E7EB]/60 focus:border-blue-500 focus:ring-blue-500 transition-all duration-150 focus:scale-105"
              />
            </div>

            {isLogin && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="text-right"
              >
                <button type="button" className="text-sm text-blue-600 dark:text-[#60A5FA] hover:text-blue-700 dark:hover:text-[#60A5FA]/80 hover:underline transition-all duration-150">
                  ¿Olvidaste tu Contraseña?
                </button>
              </motion.div>
            )}
         
            <Button 
              type="submit" 
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-150 hover:scale-105 active:scale-95 hover:shadow-lg"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  {isLogin ? 'Iniciando Sesión...' : 'Creando Cuenta...'}
                </div>
              ) : (
                isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'
              )}
            </Button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm text-slate-600 dark:text-[#E5E7EB] hover:text-blue-600 dark:hover:text-[#60A5FA] transition-colors duration-150"
              >
                {isLogin ? "¿No tienes una cuenta? " : "¿Ya tienes una cuenta? "}
                <span className="text-blue-600 dark:text-[#60A5FA] font-medium hover:underline">
                  {isLogin ? 'Regístrate' : 'Inicia sesión'}
                </span>
              </button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-300 dark:border-[#374151]"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white dark:bg-[#273043] px-2 text-slate-500 dark:text-[#E5E7EB]">OR</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button 
                type="button" 
                variant="outline" 
                className="h-12 border-slate-300 dark:border-[#374151] bg-white dark:bg-[#334155] text-slate-900 dark:text-[#F1F5F9] hover:bg-slate-50 dark:hover:bg-[#374151] transition-all duration-150 hover:scale-105 active:scale-95 hover:shadow-md"
              >
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </Button>
              
              <Button 
                type="button" 
                variant="outline" 
                className="h-12 border-slate-300 dark:border-[#374151] bg-white dark:bg-[#334155] text-slate-900 dark:text-[#F1F5F9] hover:bg-slate-50 dark:hover:bg-[#374151] transition-all duration-150 hover:scale-105 active:scale-95 hover:shadow-md"
              >
                <svg className="w-5 h-5 mr-2 text-slate-900 dark:text-[#F1F5F9]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.374 0 0 5.373 0 12 0 17.302 3.438 21.8 8.207 23.387c.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </Button>
            </div>
          </form>
          </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}