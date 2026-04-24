import React from "react";
import { Card, CardContent } from "@/components/ui/card";

const MENU_CATEGORIES = [
  {
    category: "Entradas",
    items: [
      { name: "Sunomono", description: "Salada de pepino com kani e gergelim", price: "R$ 22,00", image: "https://loremflickr.com/800/600/sushi,sashimi?lock=1" },
      { name: "Edamame", description: "Grãos de soja cozidos a vapor com flor de sal", price: "R$ 28,00", image: "https://loremflickr.com/800/600/sushi,sashimi?lock=2" },
      { name: "Guioza de Carne", description: "Pastéis japoneses recheados com carne e legumes (5 unidades)", price: "R$ 35,00", image: "https://loremflickr.com/800/600/sushi,sashimi?lock=3" },
    ]
  },
  {
    category: "Combinados",
    items: [
      { name: "Combinado Omakase", description: "Seleção do chef com 42 peças dos peixes mais frescos do dia", price: "R$ 220,00", image: "https://loremflickr.com/800/600/sushi,sashimi?lock=4" },
      { name: "Combinado Salmão", description: "24 peças exclusivamente de salmão premium", price: "R$ 145,00", image: "https://loremflickr.com/800/600/sushi,sashimi?lock=5" },
    ]
  },
  {
    category: "Sashimi",
    items: [
      { name: "Sashimi de Barriga de Salmão", description: "Cortes nobres de barriga de salmão trufado (10 fatias)", price: "R$ 75,00", image: "https://loremflickr.com/800/600/sushi,sashimi?lock=6" },
      { name: "Sashimi de Atum", description: "Cortes premium de atum selado (10 fatias)", price: "R$ 80,00", image: "https://loremflickr.com/800/600/sushi,sashimi?lock=7" },
    ]
  },
  {
    category: "Uramaki & Temaki",
    items: [
      { name: "Uramaki Ebiten Especial", description: "Camarão empanado, coberto com salmão e azeite trufado", price: "R$ 55,00", image: "https://loremflickr.com/800/600/sushi,sashimi?lock=8" },
      { name: "Temaki Salmão Completo", description: "Salmão em cubos, cream cheese e cebolinha", price: "R$ 42,00", image: "https://loremflickr.com/800/600/sushi,sashimi?lock=9" },
    ]
  }
];

const Menu = () => {
  return (
    <section id="menu" className="section-padding bg-background">
      <div className="container-width">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-foreground mb-4">
            Nosso <span className="text-primary">Cardápio</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Descubra sabores autênticos preparados com ingredientes da mais alta qualidade.
          </p>
        </div>

        <div className="space-y-16">
          {MENU_CATEGORIES.map((category, idx) => (
            <div key={idx} data-aos="fade-up">
              <h3 className="text-2xl font-playfair font-semibold text-primary mb-8 border-b border-border pb-2">
                {category.category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item, itemIdx) => (
                  <Card key={itemIdx} className="overflow-hidden group hover:shadow-lg transition-all">
                    <div className="h-48 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-xl font-bold font-playfair text-foreground">{item.name}</h4>
                        <span className="text-primary font-bold">{item.price}</span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
