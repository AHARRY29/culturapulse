import Link from 'next/link';
import Image from 'next/image';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-charbon">
      {/* Left panel - Branding & Visuals */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/images/auth-background.jpg"
            alt="UrbanPulse Ambiance"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charbon to-transparent z-10"></div>
        </div>
        
        <div className="relative z-20 flex flex-col justify-between w-full p-12">
          <Link href="/" className="flex items-center">
            <span className="font-montserrat text-3xl font-bold">
              Urban<span className="text-neon">Pulse</span>
            </span>
          </Link>
          
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4 text-pur">Découvre le futur du streetwear & de la musique urbaine</h1>
            <p className="text-pur/80 text-xl max-w-md">
              Rejoins la communauté pour des recommandations personnalisées et exclusives.
            </p>
            
            <div className="mt-8 flex flex-col space-y-2">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-neon/20 flex items-center justify-center mr-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1FDA9A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 11 12 14 22 4"></polyline>
                    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
                  </svg>
                </div>
                <span className="text-pur/90">Curation IA quotidienne</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-neon/20 flex items-center justify-center mr-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1FDA9A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 11 12 14 22 4"></polyline>
                    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
                  </svg>
                </div>
                <span className="text-pur/90">Communauté exclusive</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-neon/20 flex items-center justify-center mr-3">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1FDA9A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 11 12 14 22 4"></polyline>
                    <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
                  </svg>
                </div>
                <span className="text-pur/90">Événements virtuels</span>
              </div>
            </div>
          </div>
          
          <p className="text-pur/50 text-sm">© 2025 UrbanPulse. Tous droits réservés.</p>
        </div>
      </div>
      
      {/* Right panel - Auth Forms */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 lg:p-16">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8 text-center">
            <Link href="/" className="inline-flex items-center justify-center">
              <span className="font-montserrat text-3xl font-bold">
                Urban<span className="text-neon">Pulse</span>
              </span>
            </Link>
          </div>
          
          {children}
        </div>
      </div>
    </div>
  );
}
