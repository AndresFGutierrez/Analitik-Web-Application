import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from 'lucide-react';

interface Notification {
  id: string;
  type: 'alert' | 'info' | 'success' | 'warning';
  title: string;
  description: string;
  timestamp: Date;
  isRead: boolean;
}

export function NotificationsCenter() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 750);
    return () => clearTimeout(timer);
  }, []);

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'alert',
      title: 'Alerta de Stock Bajo',
      description: 'El inventario del producto "Premium Widget" se está agotando (solo quedan 12 unidades)',
      timestamp: new Date(Date.now() - 3600000),
      isRead: false
    },
    {
      id: '2',
      type: 'success',
      title: 'Meta de Ventas Alcanzada',
      description: '¡Felicidades! Has alcanzado $100,000 en ventas mensuales',
      timestamp: new Date(Date.now() - 7200000),
      isRead: false
    },
    {
      id: '3',
      type: 'info',
      title: 'Importación de Datos Completada',
      description: 'Tu última importación de datos desde sales_data_2024.xlsx ha sido procesada exitosamente',
      timestamp: new Date(Date.now() - 10800000),
      isRead: true
    },
    {
      id: '4',
      type: 'warning',
      title: 'Actividad Inusual Detectada',
      description: 'Aumento significativo en devoluciones detectado en la categoría de Electrónica (+45% desde la semana pasada)',
      timestamp: new Date(Date.now() - 14400000),
      isRead: false
    },
    {
      id: '5',
      type: 'success',
      title: 'Nueva Meta de Clientes',
      description: '¡Has incorporado exitosamente 1,000 nuevos clientes este trimestre!',
      timestamp: new Date(Date.now() - 86400000),
      isRead: true
    },
    {
      id: '6',
      type: 'info',
      title: 'Reporte Semanal Disponible',
      description: 'Tu reporte automático de rendimiento semanal está listo para revisión',
      timestamp: new Date(Date.now() - 172800000),
      isRead: true
    },
    {
      id: '7',
      type: 'alert',
      title: 'Advertencia de Conexión a Base de Datos',
      description: 'Se detectaron problemas intermitentes de conexión con la base de datos PostgreSQL',
      timestamp: new Date(Date.now() - 259200000),
      isRead: false
    },
    {
      id: '8',
      type: 'warning',
      title: 'Umbral de Rendimiento',
      description: 'La puntuación de satisfacción del cliente cayó por debajo de 4.5 estrellas',
      timestamp: new Date(Date.now() - 345600000),
      isRead: true
    }
  ]);

  const [selectedFilter, setSelectedFilter] = useState('all');

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'alert': return AlertCircle;
      case 'warning': return AlertTriangle;
      case 'success': return CheckCircle;
      case 'info': return Info;
      default: return Info;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'alert': return 'text-red-600 dark:text-[#EF4444] bg-red-50 dark:bg-[#EF4444]/20 border-red-200 dark:border-[#EF4444]/30';
      case 'warning': return 'text-yellow-600 dark:text-[#FACC15] bg-yellow-50 dark:bg-[#FACC15]/20 border-yellow-200 dark:border-[#FACC15]/30';
      case 'success': return 'text-green-600 dark:text-[#22C55E] bg-green-50 dark:bg-[#22C55E]/20 border-green-200 dark:border-[#22C55E]/30';
      case 'info': return 'text-blue-600 dark:text-[#60A5FA] bg-blue-50 dark:bg-[#60A5FA]/20 border-blue-200 dark:border-[#60A5FA]/30';
      default: return 'text-gray-600 dark:text-[#E5E7EB] bg-gray-50 dark:bg-[#374151]/20 border-gray-200 dark:border-[#374151]/30';
    }
  };

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case 'alert': return 'destructive';
      case 'warning': return 'secondary';
      case 'success': return 'default';
      case 'info': return 'outline';
      default: return 'outline';
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `Hace ${diffInMinutes} minutos`;
    } else if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return `Hace ${hours} hora${hours > 1 ? 's' : ''}`;
    } else {
      const days = Math.floor(diffInMinutes / 1440);
      return `Hace ${days} día${days > 1 ? 's' : ''}`;
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id ? { ...notification, isRead: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, isRead: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const getFilteredNotifications = () => {
    switch (selectedFilter) {
      case 'unread':
        return notifications.filter(n => !n.isRead);
      case 'alert':
        return notifications.filter(n => n.type === 'alert');
      case 'warning':
        return notifications.filter(n => n.type === 'warning');
      case 'success':
        return notifications.filter(n => n.type === 'success');
      case 'info':
        return notifications.filter(n => n.type === 'info');
      default:
        return notifications;
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const filteredNotifications = getFilteredNotifications();

  return (
    <div className="min-h-full bg-slate-50 dark:bg-[#111827] transition-colors duration-200">
      {/* Header */}
      <div className="bg-white dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#374151] px-4 py-4 sm:px-6 lg:px-8 transition-colors duration-200">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F1F5F9] truncate">Centro de Notificaciones</h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#E5E7EB] mt-1">
              Mantente actualizado con alertas importantes
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            {unreadCount > 0 && (
              <Badge variant="destructive" className="px-2 sm:px-3 py-1 whitespace-nowrap">
                {unreadCount} sin leer
              </Badge>
            )}
            <Button 
              variant="outline" 
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
              size="sm"
              className="transition-all duration-150 hover:scale-105 active:scale-95 whitespace-nowrap text-xs sm:text-sm"
            >
              <span className="hidden sm:inline">Marcar Todas como Leídas</span>
              <span className="sm:hidden">Marcar Leídas</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6 lg:p-8">
        {isLoading ? (
          <div className="space-y-6">
            <Skeleton className="h-10 w-full lg:w-[600px]" />
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Card key={i} className="bg-white dark:bg-[#273043] border-slate-200 dark:border-[#374151]">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Skeleton className="w-12 h-12 rounded-full flex-shrink-0" />
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center space-x-2">
                          <Skeleton className="h-5 w-48" />
                          <Skeleton className="h-5 w-16" />
                        </div>
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-32" />
                      </div>
                      <div className="flex space-x-2">
                        <Skeleton className="h-8 w-24" />
                        <Skeleton className="h-8 w-8" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Filter Tabs */}
            <Tabs value={selectedFilter} onValueChange={setSelectedFilter} className="mb-8">
              <div className="overflow-x-auto pb-2 -mx-6 px-6 lg:mx-0 lg:px-0">
                <TabsList className="inline-flex w-max min-w-full lg:w-auto">
                  <TabsTrigger value="all" className="text-xs sm:text-sm whitespace-nowrap">
                    <span className="hidden sm:inline">Todas ({notifications.length})</span>
                    <span className="sm:hidden">Todas</span>
                  </TabsTrigger>
                  <TabsTrigger value="unread" className="text-xs sm:text-sm whitespace-nowrap">
                    <span className="hidden sm:inline">Sin Leer ({unreadCount})</span>
                    <span className="sm:hidden">Sin Leer</span>
                  </TabsTrigger>
                  <TabsTrigger value="alert" className="text-xs sm:text-sm whitespace-nowrap">Alertas</TabsTrigger>
                  <TabsTrigger value="warning" className="text-xs sm:text-sm whitespace-nowrap">
                    <span className="hidden sm:inline">Advertencias</span>
                    <span className="sm:hidden">Adverten.</span>
                  </TabsTrigger>
                  <TabsTrigger value="success" className="text-xs sm:text-sm whitespace-nowrap">Éxitos</TabsTrigger>
                  <TabsTrigger value="info" className="text-xs sm:text-sm whitespace-nowrap">Info</TabsTrigger>
                </TabsList>
              </div>
            </Tabs>

            {/* Notifications List */}
            <div className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-white dark:bg-[#273043] border-slate-200 dark:border-[#374151]">
                <CardContent className="p-12 text-center">
                  <div className="text-6xl mb-4">📭</div>
                  <h3 className="text-lg font-medium text-slate-900 dark:text-[#F1F5F9] mb-2">No se encontraron notificaciones</h3>
                  <p className="text-slate-600 dark:text-[#E5E7EB]">
                    {selectedFilter === 'unread' 
                      ? "¡Estás al día! No hay notificaciones sin leer."
                      : `No hay notificaciones ${selectedFilter === 'all' ? '' : 'de ' + selectedFilter} para mostrar.`
                    }
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredNotifications.map((notification, index) => (
                <motion.div
                  key={notification.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.2, delay: index * 0.03 }}
                >
                  <Card 
                    className={`bg-white dark:bg-[#273043] border-slate-200 dark:border-[#374151] transition-all duration-200 hover:shadow-lg hover:scale-[1.01] ${
                      !notification.isRead ? 'border-l-4 border-l-blue-500 dark:border-l-[#60A5FA]' : ''
                    }`}
                  >
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${
                      getNotificationColor(notification.type)
                    }`}>
                      {React.createElement(getNotificationIcon(notification.type), { className: 'w-5 h-5 sm:w-6 sm:h-6' })}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center flex-wrap gap-2 mb-1">
                            <h3 className={`font-semibold text-sm sm:text-base break-words ${
                              !notification.isRead ? 'text-slate-900 dark:text-[#F1F5F9]' : 'text-slate-700 dark:text-[#E5E7EB]'
                            }`}>
                              {notification.title}
                            </h3>
                            <Badge 
                              variant={getBadgeVariant(notification.type)}
                              className="text-xs flex-shrink-0"
                            >
                              {notification.type === 'alert' ? 'alerta' : notification.type === 'warning' ? 'advertencia' : notification.type === 'success' ? 'éxito' : 'info'}
                            </Badge>
                            {!notification.isRead && (
                              <div className="w-2 h-2 bg-blue-500 dark:bg-[#60A5FA] rounded-full flex-shrink-0"></div>
                            )}
                          </div>
                          <p className={`text-sm sm:text-base mb-3 break-words ${
                            !notification.isRead ? 'text-slate-700 dark:text-[#E5E7EB]' : 'text-slate-600 dark:text-[#E5E7EB]'
                          }`}>
                            {notification.description}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-500 dark:text-[#E5E7EB]">
                            {formatTimestamp(notification.timestamp)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex sm:flex-col gap-2 flex-shrink-0 sm:ml-2">
                      {!notification.isRead && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => markAsRead(notification.id)}
                          className="text-blue-600 dark:text-[#60A5FA] hover:text-blue-700 dark:hover:text-[#38BDF8] hover:bg-blue-50 dark:hover:bg-[#60A5FA]/20 transition-all duration-150 hover:scale-105 text-xs sm:text-sm whitespace-nowrap"
                        >
                          <span className="hidden lg:inline">Marcar como Leída</span>
                          <span className="lg:hidden">Marcar</span>
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteNotification(notification.id)}
                        className="text-red-600 dark:text-[#EF4444] hover:text-red-700 dark:hover:text-[#F87171] hover:bg-red-50 dark:hover:bg-[#EF4444]/20 transition-all duration-150 hover:scale-105"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
          </div>

          {/* Load More (if needed) */}
          {filteredNotifications.length > 0 && (
            <div className="mt-8 text-center">
              <p className="text-sm text-slate-500 dark:text-[#E5E7EB]">
                Mostrando {filteredNotifications.length} de {filteredNotifications.length} notificaciones
              </p>
            </div>
          )}
        </>
        )}
      </div>
    </div>
  );
}