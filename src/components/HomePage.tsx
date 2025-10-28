import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Skeleton } from './ui/skeleton';
import { BarChart3, FolderOpen, Bot, TrendingUp, TrendingDown, Activity, DollarSign, Users, Percent } from 'lucide-react';

interface HomePageProps {
  user: { name: string; email: string };
  onNavigate: (page: string) => void;
}

export function HomePage({ user, onNavigate }: HomePageProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const quickActions = [
    {
      title: 'Explora tu Panel',
      description: 'Ver gráficos interactivos y análisis',
      icon: BarChart3,
      action: () => onNavigate('dashboard-sales'),
      color: 'bg-blue-50 hover:bg-blue-100 border-blue-200'
    },
    {
      title: 'Sube tus datos',
      description: 'Importa datos desde Excel o PostgreSQL',
      icon: FolderOpen,
      action: () => onNavigate('data-loading'),
      color: 'bg-green-50 hover:bg-green-100 border-green-200'
    },
    {
      title: 'Consulta la IA',
      description: 'Obtén información inteligente y recomendaciones',
      icon: Bot,
      action: () => onNavigate('ai-recommendations'),
      color: 'bg-purple-50 hover:bg-purple-100 border-purple-200'
    }
  ];

  const recentMetrics = [
    { label: 'Ventas Totales', value: '$124,590', change: '+12.5%', trend: 'up' },
    { label: 'Usuarios Activos', value: '2,847', change: '+5.2%', trend: 'up' },
    { label: 'Tasa de Conversión', value: '3.24%', change: '-0.8%', trend: 'down' },
    { label: 'Crecimiento de Ingresos', value: '18.6%', change: '+2.1%', trend: 'up' }
  ];

  return (
    <div className="min-h-full bg-slate-50 dark:bg-[#111827] transition-colors duration-200">
      {/* Header */}
      <div className="bg-white dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#374151] px-4 py-4 sm:px-6 lg:px-8 transition-colors duration-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F1F5F9] break-words">¡Bienvenido, {user.name.split(' ')[0]}!</h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#E5E7EB] mt-1">¿Qué te gustaría hacer hoy?</p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs sm:text-sm text-slate-500 flex-shrink-0">
            <span>Último acceso:</span>
            <span className="font-medium whitespace-nowrap">Hoy, 9:42 AM</span>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
        {/* Quick Actions */}
        <section>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-[#F1F5F9] mb-4 sm:mb-6">Acciones Rápidas</h2>
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="bg-white dark:bg-[#273043] border-slate-200 dark:border-[#374151]">
                  <CardHeader className="pb-3">
                    <div className="flex items-center space-x-3">
                      <Skeleton className="w-8 h-8 rounded-full" />
                      <div className="flex-1">
                        <Skeleton className="h-5 w-40 mb-2" />
                        <Skeleton className="h-4 w-48" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-9 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {quickActions.map((action, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card 
                    className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 bg-white dark:bg-[#273043] border-slate-200 dark:border-[#374151] hover:border-blue-300 dark:hover:border-[#60A5FA]"
                    onClick={action.action}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <action.icon className="w-7 h-7 sm:w-8 sm:h-8 text-blue-600 dark:text-[#60A5FA] flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <CardTitle className="text-base sm:text-lg text-slate-900 dark:text-[#F1F5F9] break-words">{action.title}</CardTitle>
                          <CardDescription className="text-xs sm:text-sm text-slate-600 dark:text-[#E5E7EB] break-words">{action.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full border-slate-300 dark:border-[#374151] text-slate-700 dark:text-[#E5E7EB] hover:bg-slate-50 dark:hover:bg-[#334155] transition-all duration-150 hover:scale-105"
                      >
                        Comenzar →
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Recent Activity Summary */}
        <section>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-[#F1F5F9] mb-4 sm:mb-6">Resumen de Actividad Reciente</h2>
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <Card key={i} className="bg-white dark:bg-[#273043] border-slate-200 dark:border-[#374151]">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <Skeleton className="h-4 w-24 mb-2" />
                        <Skeleton className="h-8 w-32" />
                      </div>
                      <Skeleton className="h-6 w-12" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
              {recentMetrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                >
                  <Card className="bg-white dark:bg-[#273043] border-slate-200 dark:border-[#374151] hover:shadow-lg hover:scale-105 transition-all duration-200">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-[#E5E7EB] mb-1 break-words leading-tight">{metric.label}</p>
                          <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F1F5F9] break-words">{metric.value}</p>
                        </div>
                        <div className={`text-xs sm:text-sm font-medium flex items-center gap-1 flex-shrink-0 ${
                          metric.trend === 'up' ? 'text-green-600 dark:text-[#22C55E]' : 'text-red-600 dark:text-[#EF4444]'
                        }`}>
                          {metric.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                          <span className="whitespace-nowrap">{metric.change}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Recent Updates */}
        <section>
          {isLoading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Array.from({ length: 2 }).map((_, i) => (
                <Card key={i} className="bg-white dark:bg-[#273043] border-slate-200 dark:border-[#374151]">
                  <CardHeader>
                    <Skeleton className="h-6 w-32 mb-2" />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {Array.from({ length: 3 }).map((_, j) => (
                      <div key={j} className="flex items-start space-x-3">
                        <Skeleton className="w-2 h-2 rounded-full mt-2" />
                        <div className="flex-1">
                          <Skeleton className="h-5 w-full mb-2" />
                          <Skeleton className="h-4 w-4/5" />
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 }}
              >
                <Card className="bg-white dark:bg-[#273043] border-slate-200 dark:border-[#374151] hover:shadow-lg transition-all duration-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-[#F1F5F9] text-base sm:text-lg">
                      <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-[#60A5FA] flex-shrink-0" />
                      <span>Últimos Análisis</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 dark:bg-[#60A5FA] rounded-full mt-2 animate-pulse flex-shrink-0"></div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-slate-900 dark:text-[#F1F5F9] text-sm sm:text-base break-words">Las ventas aumentaron un 15% esta semana</p>
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-[#E5E7EB] break-words">Tu campaña de marketing está funcionando bien</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 dark:bg-[#22C55E] rounded-full mt-2 animate-pulse flex-shrink-0"></div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-slate-900 dark:text-[#F1F5F9] text-sm sm:text-base break-words">Adquisición de nuevos clientes subió 22%</p>
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-[#E5E7EB] break-words">Gran progreso en los objetivos de expansión de clientes</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-yellow-500 dark:bg-[#FACC15] rounded-full mt-2 animate-pulse flex-shrink-0"></div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-slate-900 dark:text-[#F1F5F9] text-sm sm:text-base break-words">El inventario de productos necesita atención</p>
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-[#E5E7EB] break-words">3 productos tienen poco stock</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.6 }}
              >
                <Card className="bg-white dark:bg-[#273043] border-slate-200 dark:border-[#374151] hover:shadow-lg transition-all duration-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-[#F1F5F9] text-base sm:text-lg">
                      <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-[#60A5FA] flex-shrink-0" />
                      <span>Estadísticas Rápidas</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-slate-600 dark:text-[#E5E7EB] text-xs sm:text-sm break-words">Fuentes de Datos Conectadas</span>
                      <span className="font-semibold text-slate-900 dark:text-[#F1F5F9] flex-shrink-0">5</span>
                    </div>
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-slate-600 dark:text-[#E5E7EB] text-xs sm:text-sm break-words">Informes Generados</span>
                      <span className="font-semibold text-slate-900 dark:text-[#F1F5F9] flex-shrink-0">127</span>
                    </div>
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-slate-600 dark:text-[#E5E7EB] text-xs sm:text-sm break-words">Análisis IA Proporcionados</span>
                      <span className="font-semibold text-slate-900 dark:text-[#F1F5F9] flex-shrink-0">89</span>
                    </div>
                    <div className="flex justify-between items-center gap-2">
                      <span className="text-slate-600 dark:text-[#E5E7EB] text-xs sm:text-sm break-words">Actualización de Datos</span>
                      <span className="text-green-600 dark:text-[#22C55E] font-semibold flex-shrink-0 whitespace-nowrap">Tiempo Real</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
