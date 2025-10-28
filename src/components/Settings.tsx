import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Skeleton } from './ui/skeleton';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  User, 
  Shield, 
  Bell, 
  Palette, 
  Globe, 
  Eye, 
  EyeOff, 
  Camera, 
  Save, 
  X,
  Mail,
  Smartphone,
  Monitor,
  Sun,
  Moon,
  Laptop,
  Check,
  AlertTriangle
} from 'lucide-react';

interface SettingsProps {
  user: { name: string; email: string };
  onUserUpdate: (user: { name: string; email: string }) => void;
  isDarkMode: boolean;
  onThemeToggle: (isDark: boolean) => void;
}

export function Settings({ user, onUserUpdate, isDarkMode, onThemeToggle }: SettingsProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 700);
    return () => clearTimeout(timer);
  }, []);

  // Profile state
  const [profileForm, setProfileForm] = useState({
    fullName: user.name,
    email: user.email,
    bio: 'Profesional de Análisis de Datos',
    location: 'Nueva York, EE.UU.',
    profileImage: 'https://images.unsplash.com/photo-1758599543154-76ec1c4257df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMGJ1c2luZXNzJTIwcGVyc29ufGVufDF8fHx8MTc1OTQzOTUyNXww&ixlib=rb-4.1.0&q=80&w=1080'
  });

  // Password state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });
  const [passwordError, setPasswordError] = useState('');

  // Notification preferences
  const [notifications, setNotifications] = useState({
    emailReports: true,
    emailAlerts: true,
    pushNotifications: true,
    inAppNotifications: true,
    marketingEmails: false,
    securityAlerts: true
  });

  // Display preferences
  const [displaySettings, setDisplaySettings] = useState({
    theme: isDarkMode ? 'dark' : 'light',
    language: 'english',
    timezone: 'EST',
    dateFormat: 'MM/DD/YYYY',
    numberFormat: 'US'
  });

  // Privacy settings
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'team',
    dataSharing: false,
    analytics: true,
    crashReports: true
  });

  const [hasChanges, setHasChanges] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleProfileChange = (field: string, value: string) => {
    setProfileForm(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordForm(prev => ({ ...prev, [field]: value }));
    setPasswordError('');
  };

  const handleNotificationChange = (setting: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [setting]: value }));
    setHasChanges(true);
  };

  const handleDisplayChange = (field: string, value: string) => {
    setDisplaySettings(prev => ({ ...prev, [field]: value }));
    if (field === 'theme') {
      onThemeToggle(value === 'dark');
    }
    setHasChanges(true);
  };

  const handlePrivacyChange = (setting: string, value: boolean | string) => {
    setPrivacySettings(prev => ({ ...prev, [setting]: value }));
    setHasChanges(true);
  };

  const validatePassword = () => {
    if (!passwordForm.currentPassword) {
      setPasswordError('Se requiere la contraseña actual');
      return false;
    }
    if (passwordForm.newPassword.length < 8) {
      setPasswordError('La nueva contraseña debe tener al menos 8 caracteres');
      return false;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('Las contraseñas no coinciden');
      return false;
    }
    return true;
  };

  const handlePasswordSubmit = () => {
    if (validatePassword()) {
      // Simulate password change
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }
  };

  const handleSaveProfile = () => {
    onUserUpdate({
      name: profileForm.fullName,
      email: profileForm.email
    });
    setHasChanges(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleReset = () => {
    setProfileForm({
      fullName: user.name,
      email: user.email,
      bio: 'Profesional de Análisis de Datos',
      location: 'Nueva York, EE.UU.',
      profileImage: 'https://images.unsplash.com/photo-1758599543154-76ec1c4257df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBoZWFkc2hvdCUyMGJ1c2luZXNzJTIwcGVyc29ufGVufDF8fHx8MTc1OTQzOTUyNXww&ixlib=rb-4.1.0&q=80&w=1080'
    });
    setHasChanges(false);
  };

  return (
    <div className="min-h-full bg-slate-50 dark:bg-[#111827] transition-colors duration-200">
      <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold break-words">Configuración</h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          Administra la configuración y preferencias de tu cuenta.
        </p>
      </div>

      {/* Success Message */}
      {saveSuccess && (
        <div className="flex items-center space-x-2 p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg">
          <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
          <span className="text-green-800 dark:text-green-400">¡Configuración guardada exitosamente!</span>
        </div>
      )}

      <Tabs defaultValue="profile" className="space-y-4 sm:space-y-6">
        <TabsList className="grid w-full grid-cols-4 gap-1 h-auto p-1">
          <TabsTrigger value="profile" className="flex items-center justify-center gap-1.5 px-2 sm:px-3">
            <User className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline truncate">Perfil</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center justify-center gap-1.5 px-2 sm:px-3">
            <Shield className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline truncate">Seguridad</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center justify-center gap-1.5 px-2 sm:px-3">
            <Bell className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline truncate">Notificaciones</span>
          </TabsTrigger>
          <TabsTrigger value="display" className="flex items-center justify-center gap-1.5 px-2 sm:px-3">
            <Palette className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline truncate">Visualización</span>
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>Información del Perfil</span>
              </CardTitle>
              <CardDescription>
                Actualiza tu información personal y foto de perfil.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Picture */}
              <div className="flex items-center space-x-4">
                <Avatar className="w-20 h-20">
                  <AvatarImage src={profileForm.profileImage} alt={profileForm.fullName} />
                  <AvatarFallback>{profileForm.fullName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="flex items-center space-x-2">
                    <Camera className="w-4 h-4" />
                    <span>Cambiar Foto</span>
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    JPG, PNG o GIF. Tamaño máximo 2MB.
                  </p>
                </div>
              </div>

              <Separator />

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Nombre Completo</Label>
                  <Input
                    id="fullName"
                    value={profileForm.fullName}
                    onChange={(e) => handleProfileChange('fullName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => handleProfileChange('email', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Biografía</Label>
                  <Input
                    id="bio"
                    value={profileForm.bio}
                    onChange={(e) => handleProfileChange('bio', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Ubicación</Label>
                  <Input
                    id="location"
                    value={profileForm.location}
                    onChange={(e) => handleProfileChange('location', e.target.value)}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              {hasChanges && (
                <div className="flex space-x-2 pt-4">
                  <Button onClick={handleSaveProfile} className="flex items-center space-x-2">
                    <Save className="w-4 h-4" />
                    <span>Guardar Cambios</span>
                  </Button>
                  <Button variant="outline" onClick={handleReset} className="flex items-center space-x-2">
                    <X className="w-4 h-4" />
                    <span>Cancelar</span>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>Contraseña y Seguridad</span>
              </CardTitle>
              <CardDescription>
                Administra tu contraseña y preferencias de seguridad.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Change Password */}
              <div className="space-y-4">
                <h3 className="font-medium">Cambiar Contraseña</h3>
                
                <div className="space-y-4 max-w-md">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Contraseña Actual</Label>
                    <div className="relative">
                      <Input
                        id="currentPassword"
                        type={showPasswords.current ? 'text' : 'password'}
                        value={passwordForm.currentPassword}
                        onChange={(e) => handlePasswordChange('currentPassword', e.target.value)}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
                        onClick={() => setShowPasswords(prev => ({ ...prev, current: !prev.current }))}
                      >
                        {showPasswords.current ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="newPassword">Nueva Contraseña</Label>
                    <div className="relative">
                      <Input
                        id="newPassword"
                        type={showPasswords.new ? 'text' : 'password'}
                        value={passwordForm.newPassword}
                        onChange={(e) => handlePasswordChange('newPassword', e.target.value)}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
                        onClick={() => setShowPasswords(prev => ({ ...prev, new: !prev.new }))}
                      >
                        {showPasswords.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirmar Nueva Contraseña</Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        type={showPasswords.confirm ? 'text' : 'password'}
                        value={passwordForm.confirmPassword}
                        onChange={(e) => handlePasswordChange('confirmPassword', e.target.value)}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
                        onClick={() => setShowPasswords(prev => ({ ...prev, confirm: !prev.confirm }))}
                      >
                        {showPasswords.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </Button>
                    </div>
                  </div>

                  {passwordError && (
                    <div className="flex items-center space-x-2 text-red-600">
                      <AlertTriangle className="w-4 h-4" />
                      <span className="text-sm">{passwordError}</span>
                    </div>
                  )}

                  <Button onClick={handlePasswordSubmit} className="w-full">
                    Actualizar Contraseña
                  </Button>
                </div>
              </div>

              <Separator />

              {/* Privacy Settings */}
              <div className="space-y-4">
                <h3 className="font-medium">Configuración de Privacidad</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Visibilidad del Perfil</Label>
                      <p className="text-sm text-muted-foreground">
                        Controla quién puede ver la información de tu perfil
                      </p>
                    </div>
                    <Select
                      value={privacySettings.profileVisibility}
                      onValueChange={(value) => handlePrivacyChange('profileVisibility', value)}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Público</SelectItem>
                        <SelectItem value="team">Solo Equipo</SelectItem>
                        <SelectItem value="private">Privado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Compartir Datos</Label>
                      <p className="text-sm text-muted-foreground">
                        Permitir compartir datos de uso anónimos
                      </p>
                    </div>
                    <Switch
                      checked={privacySettings.dataSharing}
                      onCheckedChange={(checked) => handlePrivacyChange('dataSharing', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Analíticas</Label>
                      <p className="text-sm text-muted-foreground">
                        Ayuda a mejorar nuestro servicio con analíticas de uso
                      </p>
                    </div>
                    <Switch
                      checked={privacySettings.analytics}
                      onCheckedChange={(checked) => handlePrivacyChange('analytics', checked)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="w-5 h-5" />
                <span>Preferencias de Notificaciones</span>
              </CardTitle>
              <CardDescription>
                Elige qué notificaciones deseas recibir y cómo.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Email Notifications */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="font-medium">Notificaciones por Correo</h3>
                </div>
                
                <div className="space-y-3 pl-7">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Reportes Semanales</Label>
                      <p className="text-sm text-muted-foreground">
                        Recibe reportes de análisis semanales por correo electrónico
                      </p>
                    </div>
                    <Switch
                      checked={notifications.emailReports}
                      onCheckedChange={(checked) => handleNotificationChange('emailReports', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Notificaciones de Alerta</Label>
                      <p className="text-sm text-muted-foreground">
                        Recibe notificaciones sobre alertas importantes del sistema
                      </p>
                    </div>
                    <Switch
                      checked={notifications.emailAlerts}
                      onCheckedChange={(checked) => handleNotificationChange('emailAlerts', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Correos de Marketing</Label>
                      <p className="text-sm text-muted-foreground">
                        Recibe actualizaciones sobre nuevas funciones y promociones
                      </p>
                    </div>
                    <Switch
                      checked={notifications.marketingEmails}
                      onCheckedChange={(checked) => handleNotificationChange('marketingEmails', checked)}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              {/* Push Notifications */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Smartphone className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <h3 className="font-medium">Notificaciones Push</h3>
                </div>
                
                <div className="space-y-3 pl-7">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Notificaciones del Navegador</Label>
                      <p className="text-sm text-muted-foreground">
                        Mostrar notificaciones en tu navegador
                      </p>
                    </div>
                    <Switch
                      checked={notifications.pushNotifications}
                      onCheckedChange={(checked) => handleNotificationChange('pushNotifications', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Notificaciones en la Aplicación</Label>
                      <p className="text-sm text-muted-foreground">
                        Mostrar notificaciones dentro de la aplicación
                      </p>
                    </div>
                    <Switch
                      checked={notifications.inAppNotifications}
                      onCheckedChange={(checked) => handleNotificationChange('inAppNotifications', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Alertas de Seguridad</Label>
                      <p className="text-sm text-muted-foreground">
                        Notificaciones críticas de seguridad (recomendado)
                      </p>
                    </div>
                    <Switch
                      checked={notifications.securityAlerts}
                      onCheckedChange={(checked) => handleNotificationChange('securityAlerts', checked)}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Display Tab */}
        <TabsContent value="display" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Palette className="w-5 h-5" />
                <span>Pantalla y Apariencia</span>
              </CardTitle>
              <CardDescription>
                Personaliza cómo se ve y se siente la aplicación.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Theme Selection */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Monitor className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  <h3 className="font-medium">Tema</h3>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pl-7">
                  <div
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      displaySettings.theme === 'light' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => handleDisplayChange('theme', 'light')}
                  >
                    <div className="flex items-center space-x-3">
                      <Sun className="w-5 h-5" />
                      <div>
                        <p className="font-medium">Claro</p>
                        <p className="text-sm text-muted-foreground">Limpio y brillante</p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      displaySettings.theme === 'dark' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => handleDisplayChange('theme', 'dark')}
                  >
                    <div className="flex items-center space-x-3">
                      <Moon className="w-5 h-5" />
                      <div>
                        <p className="font-medium">Oscuro</p>
                        <p className="text-sm text-muted-foreground">Cómodo para la vista</p>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      displaySettings.theme === 'system' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => handleDisplayChange('theme', 'system')}
                  >
                    <div className="flex items-center space-x-3">
                      <Laptop className="w-5 h-5" />
                      <div>
                        <p className="font-medium">Sistema</p>
                        <p className="text-sm text-muted-foreground">Coincidir con dispositivo</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Regional Settings */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="font-medium">Configuración Regional</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-7">
                  <div className="space-y-2">
                    <Label>Idioma</Label>
                    <Select
                      value={displaySettings.language}
                      onValueChange={(value) => handleDisplayChange('language', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="english">English</SelectItem>
                        <SelectItem value="spanish">Español</SelectItem>
                        <SelectItem value="french">Français</SelectItem>
                        <SelectItem value="german">Deutsch</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Zona Horaria</Label>
                    <Select
                      value={displaySettings.timezone}
                      onValueChange={(value) => handleDisplayChange('timezone', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="EST">EST (UTC-5)</SelectItem>
                        <SelectItem value="PST">PST (UTC-8)</SelectItem>
                        <SelectItem value="UTC">UTC (UTC+0)</SelectItem>
                        <SelectItem value="CET">CET (UTC+1)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Formato de Fecha</Label>
                    <Select
                      value={displaySettings.dateFormat}
                      onValueChange={(value) => handleDisplayChange('dateFormat', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                        <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                        <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Formato de Números</Label>
                    <Select
                      value={displaySettings.numberFormat}
                      onValueChange={(value) => handleDisplayChange('numberFormat', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="US">US (1,234.56)</SelectItem>
                        <SelectItem value="EU">EU (1.234,56)</SelectItem>
                        <SelectItem value="IN">IN (1,23,456.78)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      </div>
    </div>
  );
}