export type ProductOption = {
  label: string;
  price: number;
  features?: { [key: string]: string };
};

export type Product = {
  id: string;
  name: string;
  price: number;
  imageId: string;
  features: string[];
  isMonthly?: boolean;
  couponsDisabled?: boolean;
  theme?: 'default' | 'gold' | 'gold-purple';
  status?: string;
  options?: ProductOption[];
  astroPayId?: string; // For products with a single AstroPay link
};

export const products: Product[] = [
  {
    id: 'archivos-vip',
    name: 'Archivos VIP',
    price: 10, // Default price for the first option
    imageId: 'vip-quarter-image',
    features: [
      'IamBirdPrivateDns',
      'AimAssist {AimAssist}%', // This is a template
      'MagicBullet',
      'NoRecoil',
      'Heatshot 70%',
      'Fov 125',
      'Sin baneo',
      'ID principal seguro',
      'Android ✅',
      'iOS ✅',
      'iPad ✅',
      'Contamos Con Una Infinidad De Métodos pago',
    ],
    options: [
      { label: '30 Días', price: 10, features: { AimAssist: '50' } },
      { label: '60 Días', price: 15, features: { AimAssist: '60' } },
      { label: '90 Días', price: 20, features: { AimAssist: '70' } },
      { label: '120 Días', price: 25, features: { AimAssist: '80' } },
      { label: '360 Días', price: 30, features: { AimAssist: '90' } },
      { label: 'Permanente', price: 50, features: { AimAssist: '100' } },
    ],
  },
];

export const inyectorProducts: Product[] = [
    {
    id: "inyector-vip",
    name: "InyectorVIP",
    price: 10,
    imageId: "inyector-vip-image",
    isMonthly: true,
    astroPayId: "pGG7RUvP6u6jRAOuTmg9SNgVecqkabtp",
    features: [
        "SMOTH TEXTURE",
        "TOUCH RESPONSIVE",
        "FAST ANIMATION+NET BOOST",
        "OVER GLOCK CPU & GPU",
        "-NO ROT",
        "EXTREME FPS +MAX GRAPHICS",
        "EXTREME FPS +MAX POTATO",
        "RESOLUTION 1080X1080",
        "AIMASIST ON",
    ]
    },
    {
    id: "injector-elite-personal",
    name: "Crea Tu Inyector",
    price: 50,
    imageId: "injector-elite-image",
    couponsDisabled: true,
    theme: 'gold',
    status: 'Producto disponible Pronto',
    features: [
        "Acceso superior y exclusivo",
        "Rendimiento inigualable",
        "Actualizaciones prioritarias",
        "Soporte 24/7",
    ]
    }
];

export const moduleProducts: Product[] = [
  {
    id: "unlock-fps",
    name: "UNLOCK FPS MAX VIP /R00T",
    price: 10,
    imageId: "module-fps-image",
    astroPayId: "pGG7RUvP6u6jRAOuTmg9SNgVecqkabtp",
    features: [
      "Mejora de FPS",
      "Quitar lag",
      "Mejora gráficos",
      "Juega sin problema",
      "Requiere ROOT",
    ],
  },
  {
    id: "aim-assist",
    name: "AIM ASSIST VIP BS /R00T",
    price: 10,
    imageId: "module-aim-image",
    astroPayId: "pGG7RUvP6u6jRAOuTmg9SNgVecqkabtp",
    features: [
      "Mejoras de asistencia para Bloodstrike",
      "Sin riesgo para cuenta principal",
      "Requiere ROOT",
    ],
  },
  {
    id: 'set-ultra-elit',
    name: "AimbotTypeScript /ROOT",
    price: 70,
    imageId: "vip-lifetime-image",
    couponsDisabled: true,
    theme: 'gold-purple',
    features: [
      "Acceder A Todo Lo que Usa IamBird",
      "Incluye Inyector Élite y todos los paquetes",
      "ID principal seguro",
      "Máx Tiro a la cabeza",
      "Tiro a la cabeza sin escopeta",
      "Máx AimBot",
      "Menor reculso",
      "Bala mágica real",
      "Daño alto máx",
      "Punto automático",
      "Seguimiento de bala máx",
      "140 fps en todos los dispositivos",
      "IamBirdPrivateDns.+ inyector permanente",
      "Aimbot 100%",
      "Heatshot 100%",
      "Fov 150",
    ],
  },
];

export const modsProducts: Product[] = [
  {
    id: 'mod-menu-bs',
    name: 'MOD MENU BS',
    price: 5, // Default price for 3 days
    imageId: 'mod-menu-bs-image',
    features: [
      'IambirdMod BS',
      'ANDROID SUPPORT 7 > 15',
      'SUPPORT ROOT & NO ROOT',
      'PC EMULATOR SUPPORT',
      'Esp Line, Esp Box, Esp Name',
      'Esp Player, Esp Distance',
      'Skin Hack, No Recoil',
      'Speed Hack',
      'Aimbot Menu (Head / Body)',
      'Chams (Wallhack)',
      'Bullet Headshot',
      'X-Ray Wallhack',
    ],
    options: [
      { label: '3 Días', price: 5 },
      { label: '7 Días', price: 10 },
      { label: '15 Días', price: 20 },
      { label: '60 Días', price: 30 },
    ],
  },
];


export const codmProducts: Product[] = [
  {
    id: 'codm-config-1-month',
    name: 'CONFIG 1 MES CODM',
    price: 20,
    imageId: 'codm-config-1-month-image',
    astroPayId: "WhdzmQU71DAFbarrtbW0a0b6Bku54xRX",
    features: [
      'CODM PREMIUM ANDROID IOS IPAD Config',
      'Global garena ✅',
      'AIMBOT MAXIMUM FAST SCOPE',
      'HIP FIRE HEADSHOT',
      'SHOTGUN AIMBOT',
      'SCOPE ON HEADSHOTS',
      'AIM ASSIST MAXIMUM',
      'FAST MOVEMENT',
      'HIGH DAMAGE',
      'ALL GUN AIMASSIST MAX + BULLET TRACK MAX',
      'AIMLOCK MAXIMUM',
      'LESS RECOIL',
      'HIP FIRE BOOST',
      'BULLET TRACK MAX',
      'HEADSHOT MAX',
      'MAGIC BULLET',
      'NO LAG',
      'MORE FEATURES ➕➕➕➕',
      'ALL DEVICE SUPPORT',
      'All ios+ipad support',
      'CODM ALL VERSION SUPPORT',
      'GLOBAL, GARENA',
      'BR, MP',
      'DNS VIP',
      'Max bullet registery',
      'Max fps',
      'No lag',
      'No frame drop',
      'Low ping always',
      'No ban',
      'Enemy ping High',
      'Enemy lag',
      'Main I\'d safe',
      'Android ✅',
      'iOS ✅',
      'iPad ✅',
      'ROOT + NON ROOT BOTH WORKING',
      'Jailbreak+ NON Jailbreak BOTH working',
    ],
  },
];
