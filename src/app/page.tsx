"use client";
import { useState, useEffect } from "react";
import { ProductCard } from "@/components/product-card";
import { VipPass } from "@/components/vip-pass";
import { products, inyectorProducts, moduleProducts, modsProducts, codmProducts } from "@/lib/products";
import type { Product } from "@/lib/products";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ShoppingCart, X, Youtube, Send, Info, KeyRound, Gamepad2, Star, HelpCircle, ShieldCheck, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useCurrency } from "@/context/currency-context";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Custom Icon for TikTok
const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16.5 5.5c-3.3 0-6 2.7-6 6v8.5a2.5 2.5 0 1 0 5 0V14c0-2.2 1.8-4 4-4s4 1.8 4 4v.5a2.5 2.5 0 1 0-5 0V14c0-.8-.7-1.5-1.5-1.5S16.5 12.7 16.5 14V5.5z" />
  </svg>
);


export default function Home() {
  const [cart, setCart] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { toast } = useToast();
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const { currency, formatPrice } = useCurrency();

  // Load cart from localStorage on initial render
  useEffect(() => {
    const savedCart = localStorage.getItem('iambird-cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('iambird-cart', JSON.stringify(cart));
  }, [cart]);


  const addToCart = (product: Product) => {
    // This check is now redundant if button is disabled, but good for safety
    if (product.status === 'Producto disponible Pronto') {
      toast({
        variant: "destructive",
        title: "Producto no disponible",
        description: "Este producto estará disponible pronto.",
      });
      return;
    }
    setCart((prevCart) => [...prevCart, product]);
    toast({
      title: "Producto añadido",
      description: `${product.name} ha sido añadido al carrito.`,
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => {
      const foundIndex = prevCart.findIndex(p => p.id === productId);
      if (foundIndex > -1) {
        const newCart = [...prevCart];
        newCart.splice(foundIndex, 1);
        return newCart;
      }
      return prevCart;
    });
  };

  const total = cart.reduce((acc, product) => acc + product.price, 0);

  const telegramMessage = `Hola, estoy interesado en adquirir los siguientes productos:\n${cart.map(p => `- ${p.name}`).join('\n')}\nTotal (USD): $${total.toFixed(2)}\n\n(No olvides adjuntar tu ID de Dispositivo para productos VIP)`;
  const telegramUrl = `https://t.me/IamBiird?text=${encodeURIComponent(telegramMessage)}`;
  
  return (
    <main className="flex min-h-screen flex-col items-center bg-background text-foreground">
      <div className="container mx-auto px-4 py-8">
        <header className="relative flex justify-between items-center mb-6 h-24">
            <div className="flex-1 flex justify-center">
                 <div className="flex items-center gap-4">
                    <Crown className="h-10 w-10 md:h-12 md:w-12 animated-text-gold"/>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter animated-text-gold notranslate" style={{ WebkitTextStroke: '1px black' }}>
                        IamBird
                    </h1>
                 </div>
            </div>

            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-4">
               <CurrencySelector />
                <Button variant="ghost" size="icon" onClick={() => setIsCartOpen(true)}>
                <ShoppingCart className="h-5 w-5" />
                {cart.length > 0 && <span className="absolute top-0 right-0 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cart.length}</span>}
                </Button>
            </div>
        </header>

        <Tabs defaultValue="archivos" className="w-full">
           <ScrollArea className="w-full whitespace-nowrap rounded-md mb-8">
            <TabsList className="grid w-full grid-cols-6 bg-transparent p-0">
                <TabsTrigger
                  value="archivos"
                  className="py-3 text-sm font-semibold text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-none relative border-b-2 border-transparent data-[state=active]:border-primary"
                >
                <Star className="mr-2 h-4 w-4"/> Archivos
                </TabsTrigger>
                <TabsTrigger
                  value="modulos"
                  className="py-3 text-sm font-semibold text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-none relative border-b-2 border-transparent data-[state=active]:border-primary"
                >
                TypeScript
                </TabsTrigger>
                <TabsTrigger
                  value="inyector"
                  className="py-3 text-sm font-semibold text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-none relative border-b-2 border-transparent data-[state=active]:border-primary"
                >
                Inyector
                </TabsTrigger>
                <TabsTrigger
                  value="mods"
                  className="py-3 text-sm font-semibold text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-none relative border-b-2 border-transparent data-[state=active]:border-primary"
                >
                MODS
                </TabsTrigger>
                <TabsTrigger
                  value="otros-juegos"
                  className="py-3 text-sm font-semibold text-muted-foreground data-[state=active]:text-primary data-[state=active]:shadow-none relative border-b-2 border-transparent data-[state=active]:border-primary"
                >
                <Gamepad2 className="mr-2 h-4 w-4" /> Otros
                </TabsTrigger>
                <TabsTrigger
                  value="vip-pass"
                  className="py-3 text-sm font-semibold text-muted-foreground data-[state=active]:text-yellow-400 data-[state=active]:shadow-none relative border-b-2 border-transparent data-[state=active]:border-yellow-400 notranslate"
                >
                  <KeyRound className="mr-2 h-4 w-4"/>
                  VIP PASS
                </TabsTrigger>
            </TabsList>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
          
          <TabsContent value="archivos">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} productType="file" onAddToCart={addToCart} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="modulos">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {moduleProducts.map((product) => (
                <ProductCard key={product.id} product={product} productType="module" onAddToCart={addToCart}/>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="inyector">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {inyectorProducts.map((product) => (
                <ProductCard key={product.id} product={product} productType="injector" onAddToCart={addToCart}/>
              ))}
            </div>
          </TabsContent>
           <TabsContent value="mods">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {modsProducts.map((product) => (
                <ProductCard key={product.id} product={product} productType="module" onAddToCart={addToCart}/>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="otros-juegos">
            {activeGame === 'codm' ? (
                <div>
                    <Button onClick={() => setActiveGame(null)} variant="outline" className="mb-4">Volver a la selección de juegos</Button>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {codmProducts.map((product) => (
                            <ProductCard key={product.id} product={product} productType="codm" onAddToCart={addToCart} />
                        ))}
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-64 gap-6">
                    <p className="text-xl text-muted-foreground">Selecciona un juego para ver los productos</p>
                    <div 
                      className="relative w-64 h-32 rounded-lg overflow-hidden cursor-pointer group border-2 border-primary/50 hover:border-primary transition-all"
                      onClick={() => setActiveGame('codm')}
                    >
                        <img src="https://images.unsplash.com/photo-1614023249334-0069418a3a00?q=80&w=870&auto=format&fit=crop" alt="Call of Duty Mobile" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <h3 className="text-2xl font-bold text-white tracking-wider">CODM</h3>
                        </div>
                    </div>
                </div>
            )}
          </TabsContent>
          <TabsContent value="vip-pass">
            <VipPass />
          </TabsContent>
        </Tabs>

        <section className="mt-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold flex items-center justify-center gap-3">
              <HelpCircle className="text-primary" />
              Preguntas Frecuentes
            </h2>
            <p className="text-muted-foreground mt-2">
              Resolvemos tus dudas más comunes para que compres con total confianza.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full max-w-3xl mx-auto">
            <AccordionItem value="item-1">
              <AccordionTrigger>¿Los productos son seguros? ¿Pueden banear mi cuenta?</AccordionTrigger>
              <AccordionContent>
                Nuestros productos están diseñados para ser seguros y minimizar el riesgo. Millones de usuarios los usan sin problemas. Sin embargo, siempre existe un riesgo mínimo al usar software de terceros. Recomendamos usar los productos de manera inteligente.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>¿Cómo activo mi clave VIP PASS?</AccordionTrigger>
              <AccordionContent>
                Es muy fácil. Ve a la pestaña "VIP PASS", copia tu "ID de Dispositivo" y envíanoslo por Telegram. Te daremos una clave de activación única que deberás pegar en el campo "Activa tu Clave VIP" en la misma sección. ¡El acceso es instantáneo!
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>¿Qué métodos de pago aceptan?</AccordionTrigger>
              <AccordionContent>
                Aceptamos una gran variedad de métodos de pago, incluyendo PayPal, AstroPay y transferencias bancarias (CLABE). Al hacer clic en "Comprar" o "Adquiere aquí", se mostrarán todas las opciones disponibles. Si necesitas otro método, contáctanos por Telegram.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <footer className="text-center mt-16 pt-8 border-t border-border/20">
          <div className="flex justify-center items-center gap-2 mb-4">
              <Info className="h-5 w-5 text-muted-foreground" />
              <p className="text-sm text-muted-foreground notranslate">©Creador©byIamBird</p>
          </div>
          <div className="flex justify-center gap-6 mb-4">
            <Link href="https://youtube.com/@iambiird?si=GikejoyPsYmp_qq2" target="_blank" rel="noopener noreferrer">
              <Youtube className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
             <Link href="https://t.me/+ms9tmkM-PqAzMmIx" target="_blank" rel="noopener noreferrer">
               <Send className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
             <Link href="https://vt.tiktok.com/ZSyrTpVVG/" target="_blank" rel="noopener noreferrer">
              <TikTokIcon className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors" />
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">
            Explora nuestra selección de productos. Los precios pueden variar según la tasa de cambio.
          </p>
        </footer>
      </div>
      
      {/* Cart Sheet */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/60 z-40" onClick={() => setIsCartOpen(false)} />
      )}
      <div className={`fixed top-0 right-0 h-full w-full max-w-sm bg-card z-50 transform transition-transform ${isCartOpen ? "translate-x-0" : "translate-x-full"} shadow-2xl flex flex-col`}>
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-bold">Carrito de Compras</h2>
          <Button variant="ghost" size="icon" onClick={() => setIsCartOpen(false)}><X/></Button>
        </div>
        {cart.length > 0 ? (
          <>
            <div className="flex-grow p-4 overflow-y-auto">
              {cart.map((item, index) => (
                <div key={`${item.id}-${index}`} className="flex items-center justify-between mb-4">
                  <div>
                    <p className="font-semibold notranslate">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{formatPrice(item.price)}</p>
                  </div>
                  <Button variant="destructive" size="icon" onClick={() => removeFromCart(item.id)}><X className="h-4 w-4"/></Button>
                </div>
              ))}
            </div>
            <div className="p-4 border-t">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-bold">Total ({currency}):</span>
                <span className="text-lg font-bold">{formatPrice(total)}</span>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="w-full text-lg py-6 bg-green-600 hover:bg-green-700 text-white font-bold">
                    Pagar
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Seleccionar Método de Pago</DialogTitle>
                     <DialogDescription>
                       El total en USD es ${total.toFixed(2)}. El monto final puede variar según el método de pago.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <Button asChild variant="outline">
                      <Link
                        href="https://www.paypal.me/MORALESARREDONDO161"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Pagar con PayPal
                      </Link>
                    </Button>
                    <Dialog>
                       <DialogTrigger asChild>
                        <Button variant="outline">Transferencia Bancaria</Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md bg-gray-900 border-yellow-500">
                        <DialogHeader>
                          <DialogTitle className="text-yellow-400">Datos para Transferencia</DialogTitle>
                          <DialogDescription>
                            Realiza tu pago a cualquiera de las siguientes cuentas.
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 text-gray-300 py-4">
                          <div>
                            <h3 className="font-bold text-yellow-500">Transferencia interbancaria (CLABE)</h3>
                            <p className="font-mono text-sm break-all">722969010524343131</p>
                            <p className="text-xs text-gray-400">Institución: Mercado pago W Mastercard</p>
                          </div>
                          <Separator className="bg-gray-700"/>
                          <div>
                             <h3 className="font-bold text-yellow-500">Transferencia interbancaria (CLABE)</h3>
                            <p className="font-mono text-sm break-all">646180401609832109</p>
                            <p className="text-xs text-gray-400">Institución: Openbank SPEI Santander</p>
                          </div>
                          <Separator className="bg-gray-700"/>
                           <div>
                            <h3 className="font-bold text-yellow-500">Con tarjeta 💳</h3>
                            <p className="font-mono text-sm break-all">5428785198079906</p>
                            <p className="text-xs text-gray-400">Banco: Mercado pago W Mastercard</p>
                          </div>
                           <Separator className="bg-gray-700"/>
                           <div>
                            <h3 className="font-bold text-yellow-500">Número de cuenta 🏦</h3>
                            <p className="font-mono text-sm break-all">4000983210</p>
                            <p className="text-xs text-gray-400">Banco: Santander, Institución: Openbank</p>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                     <Button asChild variant="outline">
                      <Link
                        href={telegramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Otro Método de Pago
                      </Link>
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </>
        ) : (
           <div className="flex-grow flex flex-col items-center justify-center p-4 text-center">
             <ShoppingCart className="h-16 w-16 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-semibold">Tu carrito está vacío</h3>
            <p className="text-muted-foreground">Añade productos para verlos aquí.</p>
          </div>
        )}
      </div>

    </main>
  );
}


function CurrencySelector() {
  const { currency, setCurrency } = useCurrency();

  return (
    <Select value={currency} onValueChange={setCurrency}>
      <SelectTrigger className="w-28 bg-card/70 backdrop-blur-sm">
        <SelectValue placeholder="Moneda" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="USD">🇺🇸 USD</SelectItem>
        <SelectItem value="EUR">🇪🇺 EUR</SelectItem>
        <SelectItem value="MXN">🇲🇽 MXN</SelectItem>
      </SelectContent>
    </Select>
  );
}
