"use client";

import { useState, useEffect } from "react";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { useFirestore } from "@/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Download, Loader2, KeyRound, Crown, Copy, Check } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const DEVICE_ID_KEY = "iam_bird_device_id";
const VIP_STATUS_KEY = "iam_bird_vip_status";
const VIP_EXPIRY_KEY = "iam_bird_vip_expiry";
const VIP_KEY_KEY = "iam_bird_vip_key";
const VIP_APK_DOWNLOAD_LINK = "https://your-apk-download-link.com/app-release.apk"; // Placeholder Link

// This function now runs only on the client, avoiding server-side issues.
const getDeviceId = () => {
  let deviceId = localStorage.getItem(DEVICE_ID_KEY);
  if (!deviceId) {
    deviceId = crypto.randomUUID();
    localStorage.setItem(DEVICE_ID_KEY, deviceId);
  }
  return deviceId;
};

export function VipPass() {
  const [vipKey, setVipKey] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isVip, setIsVip] = useState(false);
  const [expiryDate, setExpiryDate] = useState<string | null>(null);
  const [deviceId, setDeviceId] = useState<string | null>(null);
  const [hasCopied, setHasCopied] = useState(false);

  const { toast } = useToast();
  const firestore = useFirestore();

  // Effect to run on client side to get device ID and check local VIP status
  useEffect(() => {
    const deviceId = getDeviceId();
    setDeviceId(deviceId);

    const checkLocalVip = async () => {
      const storedKey = localStorage.getItem(VIP_KEY_KEY);
      if (storedKey) {
        setVipKey(storedKey);
        await verifyKey(storedKey, deviceId, true); // Verify silently on load
      }
    };
    checkLocalVip();
  }, []);


  const handleCopyToClipboard = () => {
    if (deviceId) {
      navigator.clipboard.writeText(deviceId).then(() => {
        setHasCopied(true);
        toast({ title: "ID Copiado", description: "Tu ID de dispositivo ha sido copiado." });
        setTimeout(() => setHasCopied(false), 2000);
      });
    }
  };

  const verifyKey = async (key: string, currentDeviceId: string, silent = false) => {
    if (!key) {
      if (!silent) toast({ variant: "destructive", title: "Clave vacía", description: "Por favor, introduce tu clave VIP." });
      return;
    }
    if (!firestore) return;

    setIsLoading(true);

    const licenseRef = doc(firestore, "licenses", key);

    try {
      const licenseSnap = await getDoc(licenseRef);

      if (!licenseSnap.exists()) {
        throw new Error("La clave VIP no existe o es incorrecta.");
      }

      const licenseData = licenseSnap.data();
      
      // Check if the key is linked to a device
      if (licenseData.deviceId && licenseData.deviceId !== currentDeviceId) {
        // Special case for admin key
         if (key === 'Brandon2812' && licenseData.deviceId) {
            throw new Error("La clave de administrador ya ha sido reclamada por otro dispositivo.");
         }
        throw new Error("Esta clave ya está vinculada a otro dispositivo.");
      }
      
      const expiresAt = licenseData.expiresAt?.toDate();

      if (licenseData.status !== 'active') {
        throw new Error(`Esta clave está inactiva.`);
      }

      if (expiresAt && expiresAt < new Date()) {
        localStorage.removeItem(VIP_STATUS_KEY);
        localStorage.removeItem(VIP_EXPIRY_KEY);
        localStorage.removeItem(VIP_KEY_KEY);
        throw new Error("Esta clave ha expirado.");
      }

      // --- Success Case ---
      
      // If the key has no deviceId, claim it for the current device.
      if (!licenseData.deviceId) {
        await setDoc(licenseRef, { deviceId: currentDeviceId }, { merge: true });
      }

      localStorage.setItem(VIP_STATUS_KEY, "true");
      localStorage.setItem(VIP_KEY_KEY, key);
      if (expiresAt) {
        localStorage.setItem(VIP_EXPIRY_KEY, expiresAt.toISOString());
        setExpiryDate(expiresAt.toLocaleDateString());
      } else {
        setExpiryDate("Permanente");
      }
      
      setIsVip(true);

      if (!silent) {
        toast({ title: "¡Acceso VIP Concedido!", description: "Has desbloqueado el panel premium." });
      }

    } catch (error: any) {
      if (!silent) {
        toast({
          variant: "destructive",
          title: "Error de activación",
          description: error.message || "No se pudo verificar la clave.",
        });
      }
      // Clear local state on failure
      setIsVip(false);
      localStorage.removeItem(VIP_STATUS_KEY);
      localStorage.removeItem(VIP_EXPIRY_KEY);
      localStorage.removeItem(VIP_KEY_KEY);
    } finally {
      setIsLoading(false);
    }
  };


  if (isVip) {
    return (
      <Card className={cn("max-w-md mx-auto bg-gradient-to-br from-yellow-300 via-yellow-500 to-yellow-600 shadow-2xl shadow-yellow-500/30")}>
        <CardContent className="pt-6 flex flex-col items-center justify-center text-center">
          <Crown className="h-20 w-20 text-black mb-4" />
          <h2 className="text-4xl font-bold text-black mb-2 notranslate">Usuario Premium</h2>
          <p className="text-black/80 mb-6">
            {expiryDate ? `Tu acceso expira el: ${expiryDate}` : "Tienes acceso permanente."}
          </p>
          <Button size="lg" className="bg-black text-yellow-400 hover:bg-gray-800 text-lg py-6 px-8 w-full" asChild>
            <Link href={VIP_APK_DOWNLOAD_LINK} target="_blank" rel="noopener noreferrer">
              <Download className="mr-2 h-5 w-5" />
              Descargar APK VIP
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-md mx-auto bg-card/80 backdrop-blur-sm animated-border">
      <CardHeader className="text-center">
        <div className="flex justify-center">
          <KeyRound className="h-10 w-10 text-primary" />
        </div>
        <CardTitle>Acceso VIP PASS</CardTitle>
        <CardDescription>Copia tu ID de dispositivo y úsalo para obtener tu clave VIP.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Tu ID de Dispositivo Único</label>
            <div className="flex gap-2">
               <Input
                type="text"
                readOnly
                value={deviceId || "Generando..."}
                className="text-center font-mono text-muted-foreground"
              />
              <Button variant="outline" size="icon" onClick={handleCopyToClipboard} disabled={!deviceId}>
                {hasCopied ? <Check className="h-4 w-4 text-green-500"/> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>
           <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Activa tu Clave VIP</label>
             <Input
                type="text"
                placeholder="Pega tu clave VIP aquí"
                value={vipKey}
                onChange={(e) => setVipKey(e.target.value.trim())}
                className="text-center"
                disabled={isLoading}
              />
           </div>

          <Button onClick={() => deviceId && verifyKey(vipKey, deviceId, false)} disabled={isLoading || !deviceId} className="relative animated-border button-animated-border">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Verificando...
              </>
            ) : "Activar Clave"}
          </Button>
        </div>
      </CardContent>
       <CardFooter>
          <p className="text-xs text-muted-foreground text-center w-full">
            Proporciona tu "ID de Dispositivo" al administrador para recibir tu clave de activación.
          </p>
      </CardFooter>
    </Card>
  );
}
