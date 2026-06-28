import React, { useState, useMemo } from 'react';

interface Site {
  id: string;
  name: string;
  brand: string;
  scope: string;
  category: 'Aviation & Transit' | 'Hospitality & Leisure' | 'Industrial & Corporate' | 'Retail & Exhibitions';
  installedDevices: string[];
  location: string;
  year: string;
  logoColor: string;
  logoBg: string;
  renderLogo: () => React.ReactNode;
}

const COMPLETED_SITES: Site[] = [
  {
    id: 'pista-house',
    name: 'Pista House',
    brand: 'Multi-Outlet Security Mesh',
    scope: '360° Smart AI Dome IP surveillance mesh integrated with real-time crowd analytics and centralized network video recorders for flagship branches.',
    category: 'Hospitality & Leisure',
    installedDevices: ['128x 4K dome cameras', '8x Pro NVR racks', 'Central surveillance wall'],
    location: 'Charminar & Gachibowli',
    year: '2021',
    logoColor: '#FFD800',
    logoBg: '#003E14',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        <defs>
          <style dangerouslySetInnerHTML={{ __html: `
            @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playball&family=Inter:wght@900&display=swap');
            .pista-script-text {
              font-family: 'Great Vibes', 'Playball', 'Brush Script MT', cursive;
              font-size: 19px;
              font-weight: 500;
              fill: #ffffff;
            }
            .pista-sub-text {
              font-family: 'Inter', 'system-ui', sans-serif;
              font-size: 3.8px;
              font-weight: 900;
              fill: #ffffff;
              letter-spacing: 0.5px;
            }
          `}} />
        </defs>
        
        {/* Clean forest green background to blend seamlessly with the container */}
        <rect x="0" y="0" width="100" height="100" fill="#003E14" />
        
        {/* Yellow/Gold rectangular outer frame with sharp corners matching the screenshot */}
        <rect x="8" y="24" width="84" height="52" fill="none" stroke="#FFD800" strokeWidth="1.8" />
        
        {/* High-fidelity cursive brand title */}
        <text 
          x="50" 
          y="50" 
          className="pista-script-text"
          textAnchor="middle"
        >
          Pista House
        </text>
        
        {/* Accurate ISO Certification Subtitle */}
        <text 
          x="50" 
          y="63" 
          className="pista-sub-text"
          textAnchor="middle"
        >
          AN ISO 9001:2008 CERTIFIED COMPANY
        </text>
        
        {/* Registered Trademark Circle Symbol exactly as in the screenshot */}
        <g transform="translate(76, 38)">
          <circle cx="0" cy="0" r="2.2" fill="none" stroke="#FFFFFF" strokeWidth="0.5" />
          <text x="0" y="0.8" fill="#FFFFFF" fontSize="2.5" fontWeight="bold" textAnchor="middle" fontFamily="system-ui, sans-serif">R</text>
        </g>
      </svg>
    )
  },
  {
    id: 'niloufer-cafe',
    name: 'Niloufer Café',
    brand: 'Premium Cafe Monitoring',
    scope: 'Enterprise heatmapping systems, fire-rated smoke detectors, and discreet ambient audio intercom network covering premium dining halls.',
    category: 'Hospitality & Leisure',
    installedDevices: ['48x Wide-angle cameras', 'Heatmapping algorithms', 'Integrated PA system'],
    location: 'Lakdikapul & Banjara Hills',
    year: '2022',
    logoColor: '#FFFDD0',
    logoBg: '#0D5C3A',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Steam rising from elegant tea cup */}
        <path d="M30,30 Q40,15 35,10 Q30,5 40,2" fill="none" stroke="#FFFDD0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M40,30 Q50,15 45,10 Q40,5 50,2" fill="none" stroke="#FFFDD0" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M25,50 C25,70 55,70 55,50 Z" fill="#FFFDD0" />
        <path d="M55,42 Q65,42 65,49 Q65,56 55,56" fill="none" stroke="#FFFDD0" strokeWidth="4.5" />
        <path d="M20,72 L65,72" stroke="#FFFDD0" strokeWidth="4.5" strokeLinecap="round" />
        <text x="50" y="88" fill="#FFFDD0" fontSize="10" fontWeight="900" textAnchor="middle" letterSpacing="0.5">NILOUFER</text>
      </svg>
    )
  },
  {
    id: 'alpha-hospitals',
    name: 'Alpha Hospitals',
    brand: 'Critical Care Safety Integration',
    scope: 'Medical-grade cleanroom gas monitoring, hospital-wide IP intercom, biometric nurses desk access and 4K surgical overhead tracking.',
    category: 'Industrial & Corporate',
    installedDevices: ['96x Bio-access points', 'Gas leakage alarm systems', '24/7 Command deck'],
    location: 'Secunderabad',
    year: '2020',
    logoColor: '#00D4B2',
    logoBg: '#0A2540',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Interlocking heart and medical cross */}
        <rect x="42" y="15" width="16" height="50" rx="8" fill="#00D4B2" />
        <rect x="25" y="32" width="50" height="16" rx="8" fill="#00D4B2" />
        <path d="M50,40 Q65,20 75,35 T50,75 T25,50 Q35,20 50,40 Z" fill="none" stroke="#00D4B2" strokeWidth="4" />
        <text x="50" y="90" fill="#00D4B2" fontSize="11" fontWeight="900" textAnchor="middle" letterSpacing="1">ALPHA</text>
      </svg>
    )
  },
  {
    id: 'pg',
    name: 'Procter & Gamble (P&G)',
    brand: 'Plant-Wide Security System',
    scope: 'High-speed long-range thermal bullet cameras, perimeter security sensors, and cloud attendance logging database setup.',
    category: 'Industrial & Corporate',
    installedDevices: ['Perimeter tripwire beam sensors', 'Thermal camera grid', 'Payroll integration portal'],
    location: 'Kothur Plant',
    year: '2019',
    logoColor: '#FFFFFF',
    logoBg: '#003DA5',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Circular blue corporate styled badge */}
        <circle cx="50" cy="50" r="42" fill="none" stroke="#FFFFFF" strokeWidth="4" />
        <text x="48" y="58" fill="#FFFFFF" fontSize="30" fontWeight="900" textAnchor="middle">P&G</text>
        <path d="M28,68 Q50,78 72,68" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      </svg>
    )
  },
  {
    id: 'wipro',
    name: 'WIPRO',
    brand: 'Corporate Campus Access',
    scope: 'Multi-factor palm and biometric scanners, optical speed gates, and smart elevator security override integration.',
    category: 'Industrial & Corporate',
    installedDevices: ['45x Palm recognition scanners', '12x Optical turnstiles', 'Integrated fire control panel'],
    location: 'Gachibowli Campus',
    year: '2018',
    logoColor: '#00A3E0',
    logoBg: '#131921',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Colorful corporate dots network */}
        <circle cx="50" cy="42" r="16" fill="none" stroke="#00A3E0" strokeWidth="3" />
        <circle cx="34" cy="54" r="8" fill="#FFD100" />
        <circle cx="66" cy="54" r="8" fill="#E00034" />
        <circle cx="50" cy="66" r="10" fill="#00A651" />
        <line x1="34" y1="54" x2="50" y2="42" stroke="white" strokeWidth="1" strokeDasharray="2" />
        <line x1="66" y1="54" x2="50" y2="42" stroke="white" strokeWidth="1" strokeDasharray="2" />
        <line x1="50" y1="66" x2="50" y2="42" stroke="white" strokeWidth="1" strokeDasharray="2" />
        <text x="50" y="88" fill="#FFFFFF" fontSize="10" fontWeight="900" textAnchor="middle" letterSpacing="1.5">WIPRO</text>
      </svg>
    )
  },
  {
    id: 'blinkit',
    name: 'Blinkit',
    brand: 'Fulfillment Hub Security',
    scope: 'Fulfillment hub surveillance with integrated packing conveyor-belt cameras, secure loading bay biometrics and dispatch logs monitoring.',
    category: 'Retail & Exhibitions',
    installedDevices: ['CONVEYOR-AI High speed cameras', 'Intelligent loading bay monitors', 'Biometric employee checkpoints'],
    location: 'Multiple Dark Stores, HYD',
    year: '2023',
    logoColor: '#000000',
    logoBg: '#FAD02C',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Clean minimal logotype with lightning bolt */}
        <polygon points="52,15 28,52 48,52 40,85 70,42 48,42" fill="#000000" />
        <text x="50" y="93" fill="#000000" fontSize="10" fontWeight="900" textAnchor="middle" letterSpacing="0.5">blinkit</text>
      </svg>
    )
  },
  {
    id: 'tmcb',
    name: 'TMCB Bank',
    brand: 'High-Sec Bank Vault Defense',
    scope: 'Seismic vibration sensors, high-decibel vault tamper alarms, multi-stage dual biometric authorizations and bulletproof surveillance grids.',
    category: 'Industrial & Corporate',
    installedDevices: ['Seismic vault activity sensors', 'Dual biometric vault locks', 'Encrypted local NVR storage'],
    location: 'Abids HQ & Branches',
    year: '2017',
    logoColor: '#D4AF37',
    logoBg: '#1B365D',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Greek temple vault columns shield */}
        <polygon points="50,15 80,30 80,65 50,85 20,65 20,30" fill="none" stroke="#D4AF37" strokeWidth="4" />
        <line x1="32" y1="42" x2="68" y2="42" stroke="#D4AF37" strokeWidth="3" />
        <rect x="35" y="46" width="6" height="18" fill="#D4AF37" />
        <rect x="47" y="46" width="6" height="18" fill="#D4AF37" />
        <rect x="59" y="46" width="6" height="18" fill="#D4AF37" />
        <line x1="30" y1="67" x2="70" y2="67" stroke="#D4AF37" strokeWidth="3" />
        <text x="50" y="95" fill="#D4AF37" fontSize="8" fontWeight="900" textAnchor="middle">TMCB</text>
      </svg>
    )
  },
  {
    id: 'bata',
    name: 'Bata',
    brand: 'Retail Surveillance Framework',
    scope: 'Loss prevention cameras, high-density storage aisle surveillance, and dynamic cashier cash-drawer point-of-sale video overlay overlays.',
    category: 'Retail & Exhibitions',
    installedDevices: ['Cash drawer POS video integration', 'Dome wide-angle cameras', 'EAS retail security pedestals'],
    location: 'Forum Mall & Abids Outlets',
    year: '2020',
    logoColor: '#FFFFFF',
    logoBg: '#E4002B',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Classic red/white diagonal look of Bata */}
        <text x="50" y="65" fill="#FFFFFF" fontSize="34" fontWeight="900" fontStyle="italic" textAnchor="middle" letterSpacing="-2">Bata</text>
        <line x1="12" y1="78" x2="88" y2="78" stroke="white" strokeWidth="3" />
      </svg>
    )
  },
  {
    id: 'hush-puppies',
    name: 'Hush Puppies',
    brand: 'Premium Showroom Security',
    scope: 'Aesthetic luxury ceiling-matched dome cameras, invisible acoustic magnetic sensors, and central live-view shop security desk.',
    category: 'Retail & Exhibitions',
    installedDevices: ['Ultra-compact micro dome cameras', 'Premium shop alarms', 'Local secure backup terminal'],
    location: 'Banjara Hills Outlet',
    year: '2021',
    logoColor: '#FFFFFF',
    logoBg: '#8A7355',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Silhouette of basset hound or cozy puppy shape */}
        <path d="M25,50 C25,35 45,35 50,42 C55,35 75,35 75,50 C75,65 55,75 50,75 C45,75 25,65 25,50 Z" fill="none" stroke="white" strokeWidth="3" />
        <circle cx="50" cy="52" r="5" fill="white" />
        <path d="M40,58 Q50,68 60,58" fill="none" stroke="white" strokeWidth="2" />
        <text x="50" y="90" fill="#FFFFFF" fontSize="8" fontWeight="900" textAnchor="middle" letterSpacing="1">HUSH PUPPIES</text>
      </svg>
    )
  },
  {
    id: 'forum-mall',
    name: 'Forum Mall',
    brand: 'Mega Mall Surveillance Grid',
    scope: '64x active optical zoom PTZ tracking domes, emergency SOS intercom call boxes, vehicle entry boom barriers, and automatic ANPR license scanners.',
    category: 'Retail & Exhibitions',
    installedDevices: ['ANPR Automatic License Plate scanners', 'Speed dome tracking PTZs', 'Central command matrix switcher'],
    location: 'Kukatpally, Hyderabad',
    year: '2019',
    logoColor: '#FF4500',
    logoBg: '#052A30',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Modern nested structural 'F' */}
        <rect x="25" y="20" width="12" height="60" fill="#FF4500" rx="2" />
        <rect x="37" y="20" width="38" height="12" fill="#FF4500" rx="2" />
        <rect x="37" y="42" width="25" height="12" fill="#FF4500" rx="2" />
        <circle cx="68" cy="70" r="10" fill="none" stroke="#FF4500" strokeWidth="3" />
        <text x="50" y="93" fill="#FF4500" fontSize="9" fontWeight="900" textAnchor="middle" letterSpacing="1">FORUM MALL</text>
      </svg>
    )
  },
  {
    id: 'vistara',
    name: 'Vistara Airways',
    brand: 'Airlines Lounge Surveillance',
    scope: 'Premium airport lounge fire barriers, smoke suction laser warning networks, luxury dome cameras, and secure personnel biometric doors.',
    category: 'Aviation & Transit',
    installedDevices: ['Laser air-sampling smoke network', 'Integrated biometric card readers', 'FHD lounge surveillance'],
    location: 'RGIA Lounge, Shamshabad',
    year: '2022',
    logoColor: '#D4AF37',
    logoBg: '#4A154B',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Beautiful geometric mandala/star representing Vistara star */}
        <g transform="translate(50, 42)">
          <path d="M0,-24 L4,-8 L20,-12 L8,-2 L24,0 L8,2 L20,12 L4,8 L0,24 L-4,8 L-20,12 L-8,2 L-24,0 L-8,-2 L-20,-12 L-4,-8 Z" fill="#D4AF37" />
          <circle cx="0" cy="0" r="3" fill="#4A154B" />
        </g>
        <text x="50" y="86" fill="#D4AF37" fontSize="10" fontWeight="900" textAnchor="middle" letterSpacing="2">VISTARA</text>
      </svg>
    )
  },
  {
    id: 'kalaburagi-airport',
    name: 'Kalaburagi Airport',
    brand: 'Integrated Airfield Fire Defense',
    scope: 'Strategic airfield wide-area surveillance PTZ mesh, runway tripwire laser alarms, and addressable main fire control systems with 1000+ points.',
    category: 'Aviation & Transit',
    installedDevices: ['Addressable fire control node', 'Runway laser boundaries', 'High-altitude thermal PTZs'],
    location: 'Kalaburagi, Karnataka',
    year: '2020',
    logoColor: '#00D1FF',
    logoBg: '#111827',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Plane outline rising over terminal curved grid */}
        <path d="M50,15 L54,32 L78,32 L58,42 L66,62 L50,50 L34,62 L42,42 L22,32 L46,32 Z" fill="#00D1FF" />
        <path d="M15,70 Q50,55 85,70" fill="none" stroke="#00D1FF" strokeWidth="3" />
        <line x1="15" y1="76" x2="85" y2="76" stroke="#00D1FF" strokeWidth="1.5" strokeDasharray="3" />
        <text x="50" y="92" fill="#00D1FF" fontSize="8" fontWeight="900" textAnchor="middle" letterSpacing="0.5">KALABURAGI</text>
      </svg>
    )
  },
  {
    id: 'aai',
    name: 'Airports Authority of India (AAI)',
    brand: 'Aviation Safety Infrastructure',
    scope: 'Classroom and regional operations surveillance infrastructure, multi-node main security displays and emergency alert panels.',
    category: 'Aviation & Transit',
    installedDevices: ['Regional terminal command panels', '128-channel optical matrix', 'Fiber security interconnects'],
    location: 'Hyderabad Air Traffic Control',
    year: '2016',
    logoColor: '#0047AB',
    logoBg: '#E8F0FE',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Authentic AAI inspired triangular wing logo soaring up through orange globe */}
        <polygon points="50,18 78,54 64,54 50,30 36,54 22,54" fill="#0047AB" />
        <ellipse cx="50" cy="65" rx="22" ry="10" fill="#FF6600" opacity="0.9" />
        <text x="50" y="88" fill="#0047AB" fontSize="12" fontWeight="900" textAnchor="middle">AAI</text>
      </svg>
    )
  },
  {
    id: 'outer-ring-roads',
    name: 'Hyderabad ORR Tollways',
    brand: 'Highway Surveillance Framework',
    scope: 'Toll plaza high-speed cash-vault bullet cameras, ANPR entry enforcement cameras, and optical fiber loop backup network setup.',
    category: 'Aviation & Transit',
    installedDevices: ['High-speed cash booth domes', '250m long-range night lasers', 'Fiber signal boosters'],
    location: 'Gachibowli & Shamshabad Interchanges',
    year: '2015',
    logoColor: '#00E676',
    logoBg: '#1E1E24',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Multi-lane highway converging to horizon */}
        <polygon points="20,80 44,20 56,20 80,80" fill="#3A3F47" />
        <line x1="50" y1="20" x2="50" y2="80" stroke="#FFCC00" strokeWidth="3" strokeDasharray="5" />
        <line x1="32" y1="80" x2="47" y2="20" stroke="white" strokeWidth="2" />
        <line x1="68" y1="80" x2="53" y2="20" stroke="white" strokeWidth="2" />
        <circle cx="50" cy="50" r="38" fill="none" stroke="#00E676" strokeWidth="4" />
        <text x="50" y="93" fill="#00E676" fontSize="9" fontWeight="900" textAnchor="middle" letterSpacing="1">HYD ORR</text>
      </svg>
    )
  },
  {
    id: 'aditya-fort-view',
    name: 'Aditya Fort View',
    brand: 'Gated Community surveillance',
    scope: 'Comprehensive township perimeter active deterrent light sensors, vehicle RFID gates, centralized club monitoring wall, and visitor app setup.',
    category: 'Hospitality & Leisure',
    installedDevices: ['RFID Boom barriers', '32-Zone perimeter security alarms', 'Main central watch deck'],
    location: 'Tolichowki, Hyderabad',
    year: '2018',
    logoColor: '#E0A96D',
    logoBg: '#201A15',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Ancient fortress battlements icon with shield */}
        <path d="M25,35 H75 V70 H25 Z M30,30 H40 V35 H30 Z M45,30 H55 V35 H45 Z M60,30 H70 V35 H60 Z" fill="#E0A96D" />
        <path d="M50,45 L62,54 L58,68 L42,68 L38,54 Z" fill="none" stroke="#201A15" strokeWidth="2.5" />
        <line x1="50" y1="48" x2="50" y2="65" stroke="#201A15" strokeWidth="2" />
        <text x="50" y="86" fill="#E0A96D" fontSize="8" fontWeight="900" textAnchor="middle" letterSpacing="0.5">ADITYA FORT</text>
      </svg>
    )
  },
  {
    id: 'nampally-exhibition',
    name: 'Numaish Nampally',
    brand: 'Temporary Expo Safety Network',
    scope: 'Quick-deployment wireless outdoor PTZ cameras, temporary emergency siren network, high-volume crowd count triggers and support center.',
    category: 'Retail & Exhibitions',
    installedDevices: ['32x Outdoor wireless PTZs', 'Central crowd trigger engines', 'Deployable dispatch tower'],
    location: 'Exhibition Grounds, Nampally',
    year: '2024',
    logoColor: '#F5C469',
    logoBg: '#40030E',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Famous royal archway of exhibition grounds entrance */}
        <path d="M20,68 V32 Q20,18 50,18 Q80,18 80,32 V68 M35,68 V45 Q50,32 50,45 V68 M65,68 V45 Q50,32 50,45 V68" fill="none" stroke="#F5C469" strokeWidth="4" />
        <circle cx="50" cy="18" r="4" fill="#F5C469" />
        <text x="50" y="85" fill="#F5C469" fontSize="10" fontWeight="900" textAnchor="middle" letterSpacing="0.5">NUMAISH</text>
        <text x="50" y="95" fill="#F5C469" fontSize="8" fontWeight="800" textAnchor="middle">EXHIBITIONS</text>
      </svg>
    )
  },
  {
    id: 'max',
    name: 'Max Fashion',
    brand: 'Anti-Shoplifting Infrastructure',
    scope: 'Ultra-thin EAS theft-prevention antennas, cashier POS integrated analytics cameras, and automatic customer traffic density count logs.',
    category: 'Retail & Exhibitions',
    installedDevices: ['Theft prevention antennas', 'Cash counter POS analytics', 'Density log reports'],
    location: 'Inorbit Mall & Gachibowli Outlets',
    year: '2022',
    logoColor: '#FFFFFF',
    logoBg: '#0F2C59',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Authentic blue and red block logo of Max */}
        <rect x="15" y="25" width="70" height="36" fill="#00529B" rx="3" />
        <rect x="62" y="25" width="23" height="36" fill="#E31B23" rx="3" />
        <text x="50" y="50" fill="#FFFFFF" fontSize="24" fontWeight="900" textAnchor="middle" letterSpacing="-1">max</text>
        <line x1="15" y1="72" x2="85" y2="72" stroke="#00529B" strokeWidth="3" />
      </svg>
    )
  },
  {
    id: 'zoo-park',
    name: 'Nehru Zoological Park',
    brand: 'Night Safari Thermal Safety',
    scope: 'Tactical extreme long-range thermal cameras tracking animal enclosure safety barriers, heavy-duty outdoor weather-sealed PTZ domes, and ranger response monitors.',
    category: 'Hospitality & Leisure',
    installedDevices: ['Military-grade thermal boundaries', 'Ranger dispatch visual alerts', 'Severe-weather PTZs'],
    location: 'Bahadurpura, Hyderabad',
    year: '2023',
    logoColor: '#81C784',
    logoBg: '#1B4D3E',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Majestic safari leaves and tiger/cat paw silhouette */}
        <path d="M25,50 C25,30 35,20 50,20 C65,20 75,30 75,50 C75,70 65,80 50,80 C35,80 25,70 25,50 Z" fill="none" stroke="#81C784" strokeWidth="3" />
        <circle cx="50" cy="40" r="6" fill="#81C784" />
        <circle cx="38" cy="50" r="4.5" fill="#81C784" />
        <circle cx="62" cy="50" r="4.5" fill="#81C784" />
        <circle cx="50" cy="62" r="8" fill="#81C784" />
        <text x="50" y="93" fill="#81C784" fontSize="10" fontWeight="900" textAnchor="middle" letterSpacing="2">ZOO PARK</text>
      </svg>
    )
  },
  {
    id: 'annapurna-studios',
    name: 'Annapurna Studios (Bigg Boss)',
    brand: 'High-Sec Reality Set Mesh',
    scope: 'Temporary 128-channel ultra-low latency continuous fiber CCTV loop, high-security gate visitor verification terminals, and emergency sound evacuation triggers.',
    category: 'Hospitality & Leisure',
    installedDevices: ['128-ch Temporary fiber matrix', 'Emergency acoustic panels', 'Smart biometric gate controls'],
    location: 'Jubilee Hills, Hyderabad',
    year: '2022',
    logoColor: '#F2A900',
    logoBg: '#111111',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Bigg boss style all seeing eye overlapping a classic movie camera */}
        <path d="M15,45 Q50,22 85,45 Q50,68 15,45 Z" fill="none" stroke="#F2A900" strokeWidth="3.5" />
        <circle cx="50" cy="45" r="14" fill="none" stroke="#F2A900" strokeWidth="3" />
        <circle cx="50" cy="45" r="6" fill="#F2A900" />
        <rect x="25" y="70" width="50" height="8" fill="#F2A900" rx="2" />
        <text x="50" y="90" fill="#F2A900" fontSize="8" fontWeight="900" textAnchor="middle" letterSpacing="0.5">BIGG BOSS SETS</text>
      </svg>
    )
  },
  {
    id: 'ramoji-film-city',
    name: 'Ramoji Film City',
    brand: 'Theme Park Security Matrix',
    scope: 'Laser perimeter boundary alarm systems on restricted rides, crowd movement heat cameras, and massive multi-acre wireless signal relays for security rangers.',
    category: 'Hospitality & Leisure',
    installedDevices: ['Multi-node signal repeaters', 'Roller coaster optical sensors', 'Central operations station'],
    location: 'RFC, Hyderabad',
    year: '2021',
    logoColor: '#F06292',
    logoBg: '#2D1B36',
    renderLogo: () => (
      <svg viewBox="0 0 100 100" className="w-full h-full" referrerPolicy="no-referrer">
        {/* Starburst arch with roller coaster loop and cinema strip */}
        <path d="M20,68 Q50,15 80,68" fill="none" stroke="#F06292" strokeWidth="3" />
        <path d="M20,68 L28,68 L50,42 L72,68 L80,68" fill="none" stroke="#F06292" strokeWidth="1.5" />
        <polygon points="50,18 53,28 64,28 55,34 58,45 50,38 42,45 45,34 36,28 47,28" fill="#F06292" />
        <text x="50" y="85" fill="#F06292" fontSize="10" fontWeight="900" textAnchor="middle" letterSpacing="0.5">FILM CITY</text>
        <text x="50" y="95" fill="#F06292" fontSize="8" fontWeight="800" textAnchor="middle">RIDES & EXPOS</text>
      </svg>
    )
  }
];

interface CompletedSitesProps {
  onBackToHome: () => void;
  onCallInquiry: () => void;
}

const CompletedSites: React.FC<CompletedSitesProps> = ({ onBackToHome, onCallInquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Aviation & Transit' | 'Hospitality & Leisure' | 'Industrial & Corporate' | 'Retail & Exhibitions'>('All');
  const [searchFilter, setSearchFilter] = useState('');

  const filteredSites = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    return COMPLETED_SITES.filter(s => {
      const matchCat = selectedCategory === 'All' || s.category === selectedCategory;
      const matchSearch = q === '' || 
        s.name.toLowerCase().includes(q) || 
        s.brand.toLowerCase().includes(q) || 
        s.scope.toLowerCase().includes(q) || 
        s.location.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchFilter]);

  return (
    <div className="bg-gray-50 flex-1 animate-fade-in">
      {/* Grand Hero Section */}
      <section className="bg-gradient-to-b from-zinc-950 to-zinc-900 text-white py-20 px-6 border-b border-orange-500/20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <button 
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-orange-500 hover:bg-orange-500 hover:text-black transition-all duration-300 mb-8 active:scale-95 shadow-md"
          >
            <i className="fas fa-arrow-left"></i> Return to Terminal
          </button>
          
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter leading-none mb-6">
            Engineered <span className="text-orange-500">Deployments.</span>
          </h1>
          
          <p className="text-sm sm:text-base text-zinc-400 max-w-3xl mx-auto font-medium leading-relaxed mb-10">
            Since 2009, AMP Technologies has delivered robust Electronic Low Voltage (ELV) security meshes, complex fiber layouts, and life safety infrastructures for the region's landmark airports, corporate centers, and brands.
          </p>

          {/* Quick stats panel */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto bg-black/45 border border-white/10 rounded-[32px] p-6 backdrop-blur-md">
            <div className="text-center p-3 border-r border-white/5 last:border-0">
              <p className="text-2xl sm:text-3xl font-black text-orange-500">15+</p>
              <p className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mt-1">Years of Trust</p>
            </div>
            <div className="text-center p-3 border-r border-white/5 last:border-0">
              <p className="text-2xl sm:text-3xl font-black text-white">5,000+</p>
              <p className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mt-1">Success Sites</p>
            </div>
            <div className="text-center p-3 border-r border-white/5 last:border-0">
              <p className="text-2xl sm:text-3xl font-black text-white">20+</p>
              <p className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mt-1">Recognized Brands</p>
            </div>
            <div className="text-center p-3 last:border-0">
              <p className="text-2xl sm:text-3xl font-black text-green-400">100%</p>
              <p className="text-[9px] font-black uppercase tracking-widest text-zinc-500 mt-1">Govt Compliant</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[80px] pointer-events-none"></div>
      </section>

      {/* Filter and Browse Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12 border-b border-gray-200 pb-8">
          <div>
            <h2 className="text-xs font-black uppercase text-orange-500 tracking-[0.3em] mb-2">ARCHITECTURAL PORTFOLIO</h2>
            <h3 className="text-2xl sm:text-4xl font-black text-zinc-900 leading-none tracking-tight">Browse Certified Sites</h3>
          </div>
          
          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            {/* Search filter input */}
            <div className="relative flex-1 sm:w-72">
              <input 
                type="text" 
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Search by brand name, city, scope..."
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-900 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all placeholder-gray-400 shadow-sm"
              />
              <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs"></i>
            </div>
          </div>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-6 mb-10 scrollbar-hide whitespace-nowrap">
          {(['All', 'Aviation & Transit', 'Hospitality & Leisure', 'Industrial & Corporate', 'Retail & Exhibitions'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-wider transition-all border ${
                selectedCategory === cat 
                  ? 'bg-black text-white border-black shadow-lg scale-105' 
                  : 'bg-white text-gray-400 hover:text-black border-gray-100 hover:border-gray-200 shadow-sm'
              }`}
            >
              {cat === 'All' ? 'All Deployments' : cat}
            </button>
          ))}
        </div>

        {/* Sites Responsive Grid */}
        {filteredSites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSites.map((site) => (
              <div 
                key={site.id} 
                className="bg-white rounded-[40px] border border-gray-100 p-6 sm:p-8 hover:border-orange-500/30 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 flex flex-col group relative overflow-hidden shadow-sm"
              >
                {/* Visual Category Label */}
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[9px] font-black uppercase tracking-widest text-orange-500">{site.category}</span>
                  <span className="text-[9px] font-bold text-zinc-400 bg-zinc-50 px-3 py-1 rounded-full border border-gray-100 font-mono">{site.year}</span>
                </div>

                {/* Logo & Info Header Block */}
                <div className="flex items-center gap-5 mb-6">
                  <div 
                    className="w-20 h-20 rounded-[28px] p-3 flex-shrink-0 flex items-center justify-center shadow-md relative overflow-hidden group-hover:scale-105 transition-transform"
                    style={{ backgroundColor: site.logoBg }}
                  >
                    {site.renderLogo()}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xl font-black text-zinc-900 uppercase tracking-tight leading-tight truncate group-hover:text-orange-600 transition-colors">{site.name}</h4>
                    <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest truncate mt-1 flex items-center gap-1.5">
                      <i className="fas fa-map-marker-alt text-orange-500"></i> {site.location}
                    </p>
                  </div>
                </div>

                {/* Scope statement */}
                <div className="flex-1">
                  <p className="text-[10px] font-black uppercase tracking-[0.15em] text-zinc-400 mb-2">Engineering Scope</p>
                  <p className="text-xs text-zinc-600 font-medium leading-relaxed mb-6 h-20 overflow-hidden line-clamp-4">
                    {site.scope}
                  </p>
                </div>

                {/* Equipment tag chips */}
                <div className="border-t border-gray-100 pt-6 mt-2 space-y-3">
                  <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400">Deployed Elements</p>
                  <div className="flex flex-wrap gap-1.5">
                    {site.installedDevices.map((device, i) => (
                      <span key={i} className="text-[8px] font-black uppercase tracking-wider bg-gray-50 text-zinc-700 px-2.5 py-1.5 rounded-lg border border-gray-100 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-orange-500"></span>
                        {device}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-[40px] border-4 border-dashed border-gray-100 flex flex-col items-center animate-fade-in max-w-xl mx-auto">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 text-zinc-300 text-3xl">
              <i className="fas fa-search"></i>
            </div>
            <h3 className="text-lg font-black text-zinc-900 uppercase tracking-tighter">No sites match filters</h3>
            <p className="text-zinc-400 text-xs font-medium mt-1">Try resetting category or typing another keyword like airport, cafe, hospital, or WIPRO.</p>
            <button 
              onClick={() => {setSearchFilter(''); setSelectedCategory('All');}}
              className="mt-6 px-5 py-2.5 bg-black text-white text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-orange-500 hover:text-black transition-all"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Premium Call to Action Footer */}
      <section className="bg-zinc-950 border-t border-orange-500/20 py-20 px-6 text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="w-14 h-14 bg-orange-500 text-black rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-orange-500/15">
            <i className="fas fa-shield-halved text-xl"></i>
          </div>
          <h3 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter leading-none mb-4">Secure your site next.</h3>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed mb-10 font-medium">
            Join the prominent list of institutions protected by AMP Technologies. Talk to a senior ELV design engineer today for a free custom architectural site-plan layout.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button 
              onClick={onCallInquiry} 
              className="px-6 py-4 bg-orange-500 text-black font-black uppercase text-[10px] tracking-widest rounded-xl hover:bg-white hover:text-black transition-all active:scale-95 shadow-lg flex items-center gap-2"
            >
              <i className="fas fa-phone-alt"></i> Call +91 9121999300
            </button>
            <button 
              onClick={onBackToHome} 
              className="px-6 py-4 bg-white/5 border border-white/10 text-white font-black uppercase text-[10px] tracking-widest rounded-xl hover:bg-white hover:text-zinc-950 transition-all active:scale-95 flex items-center gap-2"
            >
              Explore Equipment Grid <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      </section>
    </div>
  );
};

export default CompletedSites;
