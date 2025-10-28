import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { Logo } from './Logo';
import { 
  Home, 
  BarChart3, 
  FolderOpen, 
  Bot, 
  Bell, 
  Settings, 
  LogOut, 
  ChevronRight,
  Menu
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  user: { name: string; email: string };
  onLogout: () => void;
}

const menuItems = [
  { id: 'home', label: 'Inicio', icon: Home },
  { 
    id: 'dashboard', 
    label: 'Panel de Control', 
    icon: BarChart3,
    submenu: [
      { id: 'dashboard-financieros', label: 'Financieros' },
      { id: 'dashboard-inventarios', label: 'Inventarios' },
      { id: 'dashboard-operaciones', label: 'Operaciones' },
      { id: 'dashboard-ventas', label: 'Ventas' }
    ]
  },
  { id: 'data-loading', label: 'Panel de Carga de Datos', icon: FolderOpen },
  { id: 'ai-recommendations', label: 'Recomendaciones IA', icon: Bot },
  { id: 'notifications', label: 'Notificaciones', icon: Bell, badge: 3 }
];

export function Sidebar({ currentPage, onNavigate, user, onLogout }: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>(['dashboard']);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsMobileOpen(false);
  };

  const SidebarContent = () => (
    <div className="h-full flex flex-col bg-white dark:bg-[#1E293B] border-r border-slate-200 dark:border-[#374151] transition-colors duration-200">
      {/* Header */}
      <div className="p-6 border-b border-slate-200 dark:border-[#374151]">
        <Logo variant="full" size="md" className="mb-4" />
        <div className="flex items-center space-x-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-blue-100 dark:bg-[#2563EB] text-blue-600 dark:text-white">
              {user.name.split(' ').map(n => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-slate-900 dark:text-[#F1F5F9] truncate">{user.name}</p>
            <p className="text-sm text-slate-500 dark:text-[#E5E7EB] truncate">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 min-h-0 overflow-y-auto p-4 space-y-2">
        {menuItems.map((item) => (
          <div key={item.id}>
            <Button
              variant={currentPage === item.id || currentPage.startsWith(item.id + '-') ? "default" : "ghost"}
              className={`w-full justify-start h-12 transition-all duration-200 hover:scale-105 active:scale-95 ${
                currentPage === item.id || currentPage.startsWith(item.id + '-')
                  ? 'bg-blue-600 dark:bg-[#2563EB] text-white hover:bg-blue-700 dark:hover:bg-[#1D4ED8] shadow-md' 
                  : 'text-slate-700 dark:text-[#E5E7EB] hover:bg-slate-100 dark:hover:bg-[#334155]'
              }`}
              onClick={() => {
                if (item.submenu) {
                  toggleExpanded(item.id);
                } else {
                  handleNavigate(item.id);
                }
              }}
            >
              <item.icon className="w-5 h-5 mr-3 transition-transform duration-200 group-hover:scale-110" />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs animate-pulse">
                  {item.badge}
                </Badge>
              )}
              {item.submenu && (
                <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${expandedItems.includes(item.id) ? 'rotate-90' : ''}`} />
              )}
            </Button>
            
            {item.submenu && expandedItems.includes(item.id) && (
              <div className="ml-6 mt-2 space-y-1">
                {item.submenu.map((subItem) => (
                  <Button
                    key={subItem.id}
                    variant={currentPage === subItem.id ? "default" : "ghost"}
                    className={`w-full justify-start h-10 text-sm transition-all duration-150 hover:translate-x-1 active:scale-95 ${
                      currentPage === subItem.id
                        ? 'bg-blue-100 dark:bg-[#334155] text-blue-700 dark:text-[#60A5FA] hover:bg-blue-200 dark:hover:bg-[#475569]' 
                        : 'text-slate-600 dark:text-[#E5E7EB] hover:bg-slate-50 dark:hover:bg-[#334155]'
                    }`}
                    onClick={() => handleNavigate(subItem.id)}
                  >
                    → {subItem.label}
                  </Button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200 dark:border-[#374151] space-y-2">
        <Button 
          variant="ghost" 
          className="w-full justify-start h-10 text-slate-600 dark:text-[#E5E7EB] hover:bg-slate-100 dark:hover:bg-[#334155] transition-all duration-150 hover:scale-105 active:scale-95"
          onClick={() => handleNavigate('settings')}
        >
          <Settings className="w-5 h-5 mr-3 transition-transform duration-200 hover:rotate-90" />
          Configuración
        </Button>
        <Button 
          variant="ghost" 
          className="w-full justify-start h-10 text-slate-600 dark:text-[#E5E7EB] hover:bg-slate-100 dark:hover:bg-[#334155] transition-all duration-150 hover:scale-105 active:scale-95"
          onClick={onLogout}
        >
          <LogOut className="w-5 h-5 mr-3" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 h-full">
        <SidebarContent />
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
        <SheetTrigger asChild>
          <Button 
            variant="ghost" 
            size="sm"
            className="lg:hidden fixed top-4 left-4 z-50 bg-white dark:bg-[#273043] border border-slate-200 dark:border-[#374151] shadow-md transition-colors duration-200"
          >
            <Menu className="w-5 h-5 text-slate-700 dark:text-[#E5E7EB]" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64">
          <SidebarContent />
        </SheetContent>
      </Sheet>
    </>
  );
}