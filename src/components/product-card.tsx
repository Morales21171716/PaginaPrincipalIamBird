import Link from "next/link";
import { useState, useEffect } from "react";
import { CheckCircle2, ShoppingCart, Tag, X, PlusCircle, ShieldCheck } from "lucide-react";
import type { Product, ProductOption } from "@/lib/products";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Separator } from "./ui/separator";
import { useCurrency } from "@/context/currency-context";

type ProductCardProps = {
  product: Product;
  productType: 'file' | 'injector' | 'module' | 'codm';
  onAddToCart: (product: Product) => void;
};

const coupons: {
  [key: string]: { discount: number; type: "percentage" | "fixed" };
} = {
  // 10% OFF
  IAMBIRD10A: { discount: 0.1, type: "percentage" },
  IAMBIRD10B: { discount: 0.1, type: "percentage" },
  IAMBIRD10C: { discount: 0.1, type: "percentage" },
  IAMBIRD10D: { discount: 0.1, type: "percentage" },
  IAMBIRD10E: { discount: 0.1, type: "percentage" },
  IAMBIRD10F: { discount: 0.1, type: "percentage" },
  IAMBIRD10G: { discount: 0.1, type: "percentage" },
  IAMBIRD10H: { discount: 0.1, type: "percentage" },
  IAMBIRD10I: { discount: 0.1, type: "percentage" },
  IAMBIRD10J: { discount: 0.1, type: "percentage" },
  // 20% OFF
  IAMBIRD20_01: { discount: 0.2, type: "percentage" },
  IAMBIRD20_02: { discount: 0.2, type: "percentage" },
  IAMBIRD20_03: { discount: 0.2, type: "percentage" },
  IAMBIRD20_04: { discount: 0.2, type: "percentage" },
  IAMBIRD20_05: { discount: 0.2, type: "percentage" },
  IAMBIRD20_06: { discount: 0.2, type: "percentage" },
  IAMBIRD20_07: { discount: 0.2, type: "percentage" },
  IAMBIRD20_08: { discount: 0.2, type: "percentage" },
  IAMBIRD20_09: { discount: 0.2, type: "percentage" },
  IAMBIRD20_10: { discount: 0.2, type: "percentage" },
  // 30% OFF
  IAMBIRD30X1: { discount: 0.3, type: "percentage" },
  IAMBIRD30X2: { discount: 0.3, type: "percentage" },
  IAMBIRD30X3: { discount: 0.3, type: "percentage" },
  IAMBIRD30X4: { discount: 0.3, type: "percentage" },
  IAMBIRD30X5: { discount: 0.3, type: "percentage" },
  IAMBIRD30X6: { discount: 0.3, type: "percentage" },
  IAMBIRD30X7: { discount: 0.3, type: "percentage" },
  IAMBIRD30X8: { discount: 0.3, type: "percentage" },
  IAMBIRD30X9: { discount: 0.3, type: "percentage" },
  IAMBIRD30X0: { discount: 0.3, type: "percentage" },
  // 50% OFF
  IAMBIRDHALF1: { discount: 0.5, type: "percentage" },
  IAMBIRDHALF2: { discount: 0.5, type: "percentage" },
  IAMBIRDHALF3: { discount: 0.5, type: "percentage" },
  IAMBIRDHALF4: { discount: 0.5, type: "percentage" },
  IAMBIRDHALF5: { discount: 0.5, type: "percentage" },
};

export function ProductCard({ product, productType, onAddToCart }: ProductCardProps) {
  const [isCouponOpen, setIsCouponOpen] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
    type: "percentage" | "fixed";
  } | null>(null);

  const [selectedOption, setSelectedOption] = useState(product.options ? product.options[0].label : '');
  const [currentOption, setCurrentOption] = useState<ProductOption | undefined>(product.options ? product.options[0] : undefined);
  
  const basePrice = currentOption?.price ?? product.price;

  const [finalPrice, setFinalPrice] = useState(basePrice);
  const [error, setError] = useState("");
  
  const { toast } = useToast();
  const { formatPrice } = useCurrency();


  useEffect(() => {
    const newOption = product.options?.find(o => o.label === selectedOption);
    setCurrentOption(newOption);
    const newBasePrice = newOption?.price ?? product.price;
    setFinalPrice(newBasePrice);
    setAppliedCoupon(null);
    setCouponCode("");
  }, [product, selectedOption]);

  const handleApplyCoupon = () => {
    if (product.couponsDisabled) {
      setError("Los cupones no son válidos para este producto.");
      return;
    }
    const coupon = coupons[couponCode.toUpperCase()];
    if (coupon) {
      let newPrice;
      const currentPrice = currentOption?.price ?? product.price;
      if (coupon.type === "percentage") {
        newPrice = currentPrice * (1 - coupon.discount);
      } else {
        newPrice = currentPrice - coupon.discount;
      }
      setFinalPrice(Math.max(0, newPrice));
      setAppliedCoupon({ code: couponCode.toUpperCase(), ...coupon });
      setError("");
      setIsCouponOpen(false);
    } else {
      setError("Cupón no válido");
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setFinalPrice(currentOption?.price ?? product.price);
    setCouponCode("");
    setError("");
  };

  const handleAddToCart = () => {
    const productToAdd = {
      ...product,
      price: finalPrice,
      name: product.options ? `${product.name} - ${selectedOption}` : product.name,
      id: product.options ? `${product.id}-${selectedOption}` : product.id,
    };
    onAddToCart(productToAdd);
  };

  const telegramMessage = `Hola, estoy interesado en adquirir el producto "${product.name}${currentOption ? ` - ${currentOption.label}` : ''}".`;
  const telegramUrl = `https://t.me/IamBiird?text=${encodeURIComponent(telegramMessage)}`;

  const astroPayLinks: { [key: number]: string } = {
    5: 'https://onetouch.astropay.com/payment?external_reference_id=your_id_for_5_usd',
    10: 'https://onetouch.astropay.com/payment?external_reference_id=pGG7RUvP6u6jRAOuTmg9SNgVecqkabtp',
    15: 'https://onetouch.astropay.com/payment?external_reference_id=6KIaUPI6Krbk0rpslvUkR2JTgFI2Ml3Q',
    20: 'https://onetouch.astropay.com/payment?external_reference_id=WhdzmQU71DAFbarrtbW0a0b6Bku54xRX',
    25: 'https://onetouch.astropay.com/payment?external_reference_id=nI0fFrZEAMzSi37N0aT4i3xsgRapPjqg',
    30: 'https://onetouch.astropay.com/payment?external_reference_id=gpL0QPwPPsTPrOHZwMr2RB91NT2FS901',
    50: 'https://onetouch.astropay.com/payment?external_reference_id=4dz1l51Vz8Fuam4XJ6f0VO3TBKRXQXIe',
  };

  const astroPayUrl = product.astroPayId ? `https://onetouch.astropay.com/payment?external_reference_id=${product.astroPayId}` : (astroPayLinks[basePrice as keyof typeof astroPayLinks] || 'https://onetouch.astropay.com/payment?external_reference_id=pGG7RUvP6u6jRAOuTmg9SNgVecqkabtp');


  const getProductIcon = () => {
    switch(productType) {
        case 'file':
            return '📂';
        case 'injector':
            return '💉';
        case 'module':
            return '⚙️';
        case 'codm':
            return '🎯'
        default:
            return '📦';
    }
  }
  
  const cardClasses = cn(
    "relative flex flex-col bg-card/90 backdrop-blur-sm border-2 border-transparent rounded-xl overflow-hidden transition-all duration-300 group hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1",
    {
      "animated-border": product.theme === 'gold' || product.theme === 'gold-purple' || !product.theme
    }
  );

  const titleClasses = cn(
    "font-bold text-xl h-16 flex items-center justify-center text-center notranslate p-2",
  );

  const renderFeature = (feature: string) => {
    if (product.options && currentOption?.features) {
      const replacedFeature = Object.entries(currentOption.features).reduce(
        (acc, [key, value]) => acc.replace(`{${key}}`, value),
        feature
      );
      return replacedFeature;
    }
    return feature;
  };

  const isAvailable = product.status !== 'Producto disponible Pronto';


  return (
    <Card className={cardClasses}>
      <CardHeader>
        <CardTitle className={titleClasses}>
          {product.name}
        </CardTitle>
        {product.options && (
          <div className="px-6 pt-2">
            <Select value={selectedOption} onValueChange={setSelectedOption}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona una opción" />
              </SelectTrigger>
              <SelectContent>
                {product.options.map(option => (
                  <SelectItem key={option.label} value={option.label}>
                    {option.label} - {formatPrice(option.price)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
        <CardDescription className="text-3xl font-bold text-primary text-center pt-2">
          <div className="flex justify-center items-center gap-2">
            <div>
                {appliedCoupon && (
                <span className="text-base line-through text-muted-foreground mr-2">
                    {formatPrice(basePrice)}
                </span>
                )}
                {formatPrice(finalPrice)}{product.isMonthly && <span className="text-base font-normal text-muted-foreground">/mes</span>}
            </div>
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="relative w-full h-40 rounded-md overflow-hidden group bg-black flex items-center justify-center text-center p-4">
           <p className="text-2xl font-bold flex items-center gap-2 text-green-400">
            {product.status ? (
              <>
                <ShieldCheck className="h-6 w-6" />
                <span>{product.status}</span>
              </>
            ) : (
               <>
                <span>{getProductIcon()}</span>
                <span>
                    {productType === 'codm' ? 'Producto Disponible CODM' : 'Producto Disponible Bloodstrike'}
                </span>
              </>
            )}
          </p>
        </div>
        <ul className="space-y-2 text-white/80">
          {product.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500 mt-1 shrink-0" />
              <span className="notranslate">{renderFeature(feature)}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        {isCouponOpen && (
          <div className="w-full flex flex-col gap-2 mb-2">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Código de cupón"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="bg-background/80"
              />
              <Button onClick={handleApplyCoupon} size="sm">
                Aplicar
              </Button>
            </div>
            {error && (
              <p className="text-red-500 text-xs text-center">{error}</p>
            )}
          </div>
        )}
        {appliedCoupon && (
          <div className="w-full flex justify-center items-center gap-2 mb-2 text-sm text-green-400">
            <Tag className="h-4 w-4" />
            <span>Cupón "{appliedCoupon.code}" aplicado.</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={removeCoupon}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}
        <div className="w-full grid grid-cols-2 gap-2">
          <Dialog>
            <DialogTrigger asChild>
               <Button
                size="lg"
                disabled={!isAvailable}
                className="w-full text-lg py-6 bg-green-600 hover:bg-green-700 text-white font-bold"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Comprar
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Seleccionar Método de Pago</DialogTitle>
                <DialogDescription>
                  Elige tu opción de pago preferida para el producto:{" "}
                  {product.name} - {selectedOption}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                 <Button asChild variant="outline">
                  <Link
                    href={astroPayUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Pagar con AstroPay
                  </Link>
                </Button>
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
           <Button
              onClick={handleAddToCart}
              className="w-full text-lg py-6"
              size="lg"
              variant="secondary"
               disabled={!isAvailable}
            >
              <PlusCircle className="mr-2 h-5 w-5" />
              Añadir
            </Button>
        </div>
         <div className="w-full mt-2">
          {!product.couponsDisabled && isAvailable && (
            <Button
                onClick={() => setIsCouponOpen(!isCouponOpen)}
                className="w-full"
                size="sm"
                variant="outline"
            >
                <Tag className="mr-2 h-5 w-5" />
                {isCouponOpen ? "Cerrar Cupón" : "Aplicar Cupón"}
            </Button>
            )}
        </div>
      </CardFooter>
    </Card>
  );
}

    

    