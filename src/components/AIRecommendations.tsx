import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Skeleton } from './ui/skeleton';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { Bot, Send, TrendingUp, TrendingDown, AlertTriangle, Clock, Lightbulb, BarChart3, Users, ShoppingCart, MessageCircle, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface Conversation {
  id: string;
  title: string;
  lastMessage: string;
  timestamp: Date;
}

export function AIRecommendations() {
  const [isPageLoading, setIsPageLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPageLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: '¡Hola! Soy tu asistente de IA para Analitik. Puedo ayudarte a analizar tus datos, descubrir insights y responder preguntas sobre las métricas de tu negocio. ¿Qué te gustaría explorar hoy?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversations] = useState<Conversation[]>([
    {
      id: '1',
      title: 'Análisis de Rendimiento de Ventas',
      lastMessage: 'Tus ventas del Q3 aumentaron un 15%...',
      timestamp: new Date(Date.now() - 86400000)
    },
    {
      id: '2',
      title: 'Segmentación de Clientes',
      lastMessage: 'Basado en el comportamiento de compra...',
      timestamp: new Date(Date.now() - 172800000)
    },
    {
      id: '3',
      title: 'Recomendaciones de Productos',
      lastMessage: 'Los productos con mejor rendimiento muestran...',
      timestamp: new Date(Date.now() - 259200000)
    }
  ]);

  const quickSuggestions = [
    '¿Cuáles son mis productos con mejor rendimiento?',
    'Muéstrame las tendencias de ventas este mes',
    'Analiza los patrones de comportamiento de clientes',
    '¿Qué departamentos necesitan atención?',
    'Compara el rendimiento del Q3 vs Q4',
    'Identifica oportunidades de crecimiento'
  ];

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate AI response
    await new Promise(resolve => setTimeout(resolve, 1500));

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      type: 'ai',
      content: generateAIResponse(inputValue),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiResponse]);
    setIsLoading(false);
  };

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('mejor') && input.includes('producto')) {
      return `Basado en el análisis de tus datos de ventas, estos son tus 3 productos con mejor rendimiento:

🏆 **Producto C** - $9,800 en ventas (40% del ingreso total)
📈 Tendencia de crecimiento constante en los últimos 3 meses
💡 Recomendación: Considera expandir el inventario y marketing para este producto

🥈 **Producto E** - $4,800 en ventas (20% del ingreso total)
📊 Rendimiento sólido en el grupo demográfico de 25-34 años
💡 Recomendación: Apunta a demografías similares para crecimiento

🥉 **Producto D** - $3,908 en ventas (16% del ingreso total)
🔄 Patrones estacionales observados
💡 Recomendación: Optimiza el inventario según la demanda estacional

¿Te gustaría que profundice en las métricas de rendimiento de algún producto específico?`;
    }
    
    if (input.includes('venta') && input.includes('tendencia')) {
      return `Aquí está tu análisis de tendencias de ventas para este mes:

📈 **Rendimiento General**: +12.5% de crecimiento comparado con el mes pasado
💰 **Ingresos Totales**: $124,590 (superó el objetivo en 8%)
🎯 **Promedio Diario**: $4,019 por día

**Insights Clave:**
• Días más fuertes: Martes y Jueves (20% sobre el promedio)
• Horas pico: 2-4 PM (tasas de conversión más altas)
• Canal principal: Ventas en línea (68% de los ingresos totales)
• Tráfico móvil aumentó un 23%

**Recomendaciones:**
✅ Aumenta el presupuesto de marketing para campañas de Martes/Jueves
✅ Optimiza la experiencia móvil para mejor conversión
✅ Considera ventas flash durante las horas pico

¿Te gustaría que analice categorías de productos o segmentos de clientes específicos?`;
    }
    
    if (input.includes('cliente')) {
      return `El análisis de comportamiento de clientes revela patrones interesantes:

👥 **Segmentos de Clientes:**
• **Compradores Premium** (15%): Clientes de alto valor, pedido promedio de $500+
• **Clientes Regulares** (45%): Compradores mensuales, pedido promedio de $150  
• **Compradores Ocasionales** (40%): Compras trimestrales, pedido promedio de $75

📊 **Insights de Comportamiento:**
• 73% de los clientes prefieren comunicaciones por correo electrónico
• Usuarios móviles tienen 15% más de tasas de retorno
• Clientes que usan filtros gastan 23% más
• Duración promedio de sesión: 8.5 minutos

🎯 **Recomendaciones:**
• Crea programa VIP para Compradores Premium
• Implementa retargeting para Compradores Ocasionales
• Optimiza el proceso de pago móvil
• Agrega recomendaciones de productos basadas en el historial de navegación

¿Qué métrica específica de clientes te gustaría explorar más a fondo?`;
    }
    
    return `Entiendo que estás preguntando sobre "${userInput}". Basado en tus datos actuales, puedo proporcionar varios insights y recomendaciones. 

Aquí hay algunos puntos clave que he identificado:
• Tus datos muestran tendencias positivas en múltiples métricas
• Hay oportunidades de optimización en varias áreas
• Puedo proporcionar análisis más específicos si deseas enfocarte en aspectos particulares

Para darte los insights más relevantes, ¿podrías especificar:
• ¿Qué período de tiempo te interesa más?
• ¿Algún departamento o categoría de producto en particular?
• ¿Métricas específicas en las que quieras que me enfoque?

¡Siéntete libre de hacer preguntas de seguimiento o probar una de las sugerencias a continuación!`;
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-full bg-slate-50 dark:bg-[#111827] transition-colors duration-200">
      {/* Header */}
      <div className="bg-white dark:bg-[#1E293B] border-b border-slate-200 dark:border-[#374151] px-4 py-4 sm:px-6 lg:px-8 transition-colors duration-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F1F5F9] break-words">Asistente IA - Analitik</h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#E5E7EB] mt-1">Obtén insights inteligentes y recomendaciones</p>
        </div>
      </div>

      {isPageLoading ? (
        <div className="flex h-[calc(100vh-100px)]">
          {/* Conversation History Sidebar Skeleton - Desktop Only */}
          <div className="hidden lg:block w-80 bg-white dark:bg-[#1E293B] border-r border-slate-200 dark:border-[#374151] transition-colors duration-200">
            <div className="p-6">
              <Skeleton className="h-6 w-48 mb-4" />
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="bg-white dark:bg-[#273043] border-slate-200 dark:border-[#374151]">
                    <CardContent className="p-4">
                      <Skeleton className="h-5 w-full mb-2" />
                      <Skeleton className="h-4 w-4/5 mb-2" />
                      <Skeleton className="h-3 w-24" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Main Chat Area Skeleton */}
          <div className="flex-1 flex flex-col">
            {/* Messages Skeleton */}
            <div className="flex-1 p-6 overflow-hidden">
              <div className="space-y-6 max-w-4xl mx-auto">
                {/* AI Message Skeleton */}
                <div className="flex justify-start">
                  <div className="flex max-w-[80%]">
                    <div className="flex-shrink-0 mr-3">
                      <Skeleton className="w-10 h-10 rounded-full" />
                    </div>
                    <div className="bg-white dark:bg-[#273043] border border-slate-200 dark:border-[#374151] rounded-2xl px-4 py-3 space-y-2">
                      <Skeleton className="h-4 w-64" />
                      <Skeleton className="h-4 w-48" />
                      <Skeleton className="h-4 w-56" />
                      <Skeleton className="h-3 w-16 mt-2" />
                    </div>
                  </div>
                </div>

                {/* User Message Skeleton */}
                <div className="flex justify-end">
                  <div className="flex flex-row-reverse max-w-[80%]">
                    <div className="flex-shrink-0 ml-3">
                      <Skeleton className="w-10 h-10 rounded-full" />
                    </div>
                    <div className="bg-blue-100 dark:bg-blue-900/30 rounded-2xl px-4 py-3 space-y-2">
                      <Skeleton className="h-4 w-48" />
                      <Skeleton className="h-3 w-16 mt-2" />
                    </div>
                  </div>
                </div>

                {/* AI Response Skeleton */}
                <div className="flex justify-start">
                  <div className="flex max-w-[80%]">
                    <div className="flex-shrink-0 mr-3">
                      <Skeleton className="w-10 h-10 rounded-full" />
                    </div>
                    <div className="bg-white dark:bg-[#273043] border border-slate-200 dark:border-[#374151] rounded-2xl px-4 py-3 space-y-2">
                      <Skeleton className="h-4 w-72" />
                      <Skeleton className="h-4 w-64" />
                      <Skeleton className="h-4 w-56" />
                      <Skeleton className="h-4 w-48" />
                      <Skeleton className="h-3 w-16 mt-2" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Suggestions Skeleton */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-[#334155] border-t border-slate-200 dark:border-[#374151] transition-colors duration-200">
              <div className="max-w-4xl mx-auto">
                <Skeleton className="h-5 w-32 mb-3" />
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <Skeleton key={i} className="h-9 w-40 rounded-full" />
                  ))}
                </div>
              </div>
            </div>

            {/* Input Area Skeleton */}
            <div className="p-6 bg-white dark:bg-[#1E293B] border-t border-slate-200 dark:border-[#374151] transition-colors duration-200">
              <div className="max-w-4xl mx-auto">
                <div className="flex space-x-4">
                  <Skeleton className="flex-1 h-12 rounded-lg" />
                  <Skeleton className="h-12 w-12 rounded-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex h-[calc(100vh-100px)]">
          {/* Conversation History Sidebar */}
          <motion.div 
            className="hidden lg:block w-80 bg-white dark:bg-[#1E293B] border-r border-slate-200 dark:border-[#374151] transition-colors duration-200"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="p-6">
              <h3 className="font-semibold text-slate-900 dark:text-[#F1F5F9] mb-4">Conversaciones Anteriores</h3>
              <div className="space-y-3">
                {conversations.map((conversation, index) => (
                  <motion.div
                    key={conversation.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                  >
                    <Card className="cursor-pointer hover:shadow-md transition-shadow bg-white dark:bg-[#273043] border-slate-200 dark:border-[#374151]">
                      <CardContent className="p-4">
                        <h4 className="font-medium text-slate-900 dark:text-[#F1F5F9] mb-1">{conversation.title}</h4>
                        <p className="text-sm text-slate-600 dark:text-[#E5E7EB] mb-2 line-clamp-2">{conversation.lastMessage}</p>
                        <p className="text-xs text-slate-400 dark:text-[#E5E7EB]">
                          {conversation.timestamp.toLocaleDateString()}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Main Chat Area */}
          <motion.div 
            className="flex-1 flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            {/* Messages */}
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-6 max-w-4xl mx-auto">
                {messages.map((message, index) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex w-full max-w-[95%] sm:max-w-[85%] md:max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    {/* Avatar */}
                    <div className={`flex-shrink-0 ${message.type === 'user' ? 'ml-2 sm:ml-3' : 'mr-2 sm:mr-3'}`}>
                      <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-white ${
                        message.type === 'user' ? 'bg-blue-600 dark:bg-[#2563EB]' : 'bg-purple-600 dark:bg-[#60A5FA]'
                      }`}>
                        {message.type === 'user' ? <Users className="w-4 h-4 sm:w-5 sm:h-5" /> : <Bot className="w-4 h-4 sm:w-5 sm:h-5" />}
                      </div>
                    </div>
                    
                    {/* Message Content */}
                    <div className={`rounded-2xl px-3 sm:px-4 py-2 sm:py-3 transition-colors duration-200 min-w-0 flex-1 ${
                      message.type === 'user' 
                        ? 'bg-blue-600 dark:bg-[#2563EB] text-white' 
                        : 'bg-white dark:bg-[#273043] border border-slate-200 dark:border-[#374151] text-slate-900 dark:text-[#F1F5F9]'
                    }`}>
                      <div className="whitespace-pre-wrap break-words text-sm sm:text-base">{message.content}</div>
                      <div className={`text-xs mt-2 ${
                        message.type === 'user' ? 'text-blue-100 dark:text-blue-200' : 'text-slate-500 dark:text-[#E5E7EB]'
                      }`}>
                        {formatTime(message.timestamp)}
                      </div>
                    </div>
                  </div>
                  </motion.div>
                ))}
              
              {isLoading && (
                <motion.div 
                  className="flex justify-start"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex mr-3">
                    <div className="w-10 h-10 rounded-full bg-purple-600 dark:bg-[#60A5FA] flex items-center justify-center text-white">
                      <Bot className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="bg-white dark:bg-[#273043] border border-slate-200 dark:border-[#374151] rounded-2xl px-4 py-3 transition-colors duration-200">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-slate-400 dark:bg-[#E5E7EB] rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-slate-400 dark:bg-[#E5E7EB] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-slate-400 dark:bg-[#E5E7EB] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </ScrollArea>

          {/* Quick Suggestions */}
          {messages.length <= 1 && (
            <div className="px-4 sm:px-6 py-4 bg-slate-50 dark:bg-[#334155] border-t border-slate-200 dark:border-[#374151] transition-colors duration-200">
              <div className="max-w-4xl mx-auto">
                <h4 className="font-medium text-slate-900 dark:text-[#F1F5F9] mb-3 text-sm sm:text-base">Prueba preguntar sobre:</h4>
                <div className="flex flex-wrap gap-2">
                  {quickSuggestions.map((suggestion, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="cursor-pointer hover:bg-blue-50 dark:hover:bg-[#2563EB]/20 hover:border-blue-300 dark:hover:border-[#60A5FA] px-2 sm:px-3 py-1.5 sm:py-2 border-slate-300 dark:border-[#374151] text-slate-700 dark:text-[#E5E7EB] transition-colors duration-200 text-xs sm:text-sm"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      {suggestion}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 sm:p-6 bg-white dark:bg-[#1E293B] border-t border-slate-200 dark:border-[#374151] transition-colors duration-200">
            <div className="max-w-4xl mx-auto">
              <div className="flex gap-2 sm:gap-4">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Pregúntame sobre tus datos..."
                  className="flex-1 h-10 sm:h-12 text-sm sm:text-base"
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button 
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isLoading}
                  className="h-10 sm:h-12 px-3 sm:px-6 flex-shrink-0"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </Button>
              </div>
            </div>
          </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}