import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Shirt, Sparkles } from "lucide-react";

// ------------------------------------------------------------
// Dozzy Enterprise – Jerseys Category (React Component)
// - Jerseys are ₦13,000 – ₦15,000
// - "Preorder" button opens WhatsApp with product name prefilled
// - No online payment — chat via WhatsApp
// - Easy image handling: put images in /public/images/ and just use filename
// ------------------------------------------------------------

const MIN_PRICE = 13000;
const MAX_PRICE = 15000;
const PHONE = "2348137915329";

const NGN = (n: number) => `₦${n.toLocaleString()}`;
const NGNRange = (min: number, max: number) => `₦${min.toLocaleString()} – ₦${max.toLocaleString()}`;

export function whatsappLink(productName: string, size?: string) {
  const sizeText = size ? `Size: ${size}` : "Preferred size:";
  const message = `Hello Dozzy Enterprise, I want to preorder: ${productName} (${NGNRange(MIN_PRICE, MAX_PRICE)}). ${sizeText}`;
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

// ----------------- PRODUCT DATA -----------------
const PRODUCTS = [
  { id: 1, name: "Real Madrid Home Jersey", image: "realmadrid-home.jpg" },
  { id: 2, name: "Inter Miami Home Jersey", image: "inter-miami.jpg" },
  { id: 3, name: "Arsenal Home Jersey", image: "arsenal-home.jpg" },
  { id: 4, name: "Inter Milan Home Jersey", image: "inter-milan.jpg" },
  { id: 5, name: "Nigeria National Team Jersey", image: "nigeria-home.jpg" },
  { id: 6, name: "AC Milan Third Jersey", image: "milan-third.jpg" },
  { id: 7, name: "Barcelona Home Jersey", image: "barcelona-home.jpg" },
  { id: 8, name: "Chelsea Home Jersey", image: "chelsea-home.jpg" },
  { id: 9, name: "Manchester United Away Jersey", image: "man-united-away.jpg" },
  { id: 10, name: "Real Madrid Away Jersey", image: "realmadrid-away.jpg" },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <header className="text-center mb-8">
        <div className="flex justify-center items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-card">
            <Shirt className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Dozzy Enterprise
          </h1>
        </div>
        <p className="text-muted-foreground mt-2 text-lg">
          Authentic Jerseys • {NGNRange(MIN_PRICE, MAX_PRICE)} • Preorder via WhatsApp
        </p>
        <div className="flex justify-center items-center gap-2 mt-3">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-accent">Premium Quality Guaranteed</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <Card key={product.id} className="group overflow-hidden hover:scale-[1.02] transition-transform duration-300">
              <div className="aspect-[4/5] w-full overflow-hidden bg-muted">
                <img
                  src={`/images/${product.image}`}
                  alt={`Official ${product.name}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg leading-tight text-center font-semibold">
                  {product.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="text-center mb-4">
                  <span className="text-2xl font-bold text-primary">{NGNRange(MIN_PRICE, MAX_PRICE)}</span>
                </div>
                <a 
                  href={whatsappLink(product.name)} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button 
                    variant="whatsapp" 
                    className="w-full"
                    aria-label={`Preorder ${product.name} on WhatsApp`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    Preorder on WhatsApp
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      <footer className="text-center text-muted-foreground mt-16 pb-8">
        <div className="max-w-md mx-auto">
          <p className="text-sm mb-2">
            WhatsApp: <span className="font-semibold">+234 813 791 5329</span>
          </p>
          <p className="text-xs">
            © {new Date().getFullYear()} Dozzy Enterprise • Authentic Sports Jerseys
          </p>
        </div>
      </footer>
    </div>
  );
}
