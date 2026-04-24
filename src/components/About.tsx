import React from "react";
const OurStoryImg = "https://loremflickr.com/800/800/sushi,restaurant";

// Constants for easy future customization
const SECTION_ID = "about";
const STATS = [
  { value: "50+", label: "Pratos Assinatura", delay: "800" },
  { value: "5★", label: "Avaliação Média", delay: "1000" },
  { value: "10K+", label: "Clientes Satisfeitos", delay: "1200" },
];

const About = () => {
  return (
    <section id={SECTION_ID} className="section-padding bg-muted/30">
      <div className="container-width">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column: Story and statistics */}
          <div className="space-y-6" data-aos="fade-right">
            {/* Section Heading */}
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-playfair font-bold text-foreground mb-4">
                Nossa <span className="text-primary">História</span>
              </h2>
              <div className="w-20 h-1 bg-primary mb-6" />
            </div>

            {/* Story Paragraphs */}
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p data-aos="fade-up" data-aos-delay="200">
                Fundado em 2018, o Yukihira tem sido um farol de excelência culinária japonesa,
                combinando técnicas tradicionais com inovação moderna. Nossa jornada
                começou com uma missão simples: criar experiências gastronômicas memoráveis
                que celebram a arte do verdadeiro sushi.
              </p>
              <p data-aos="fade-up" data-aos-delay="400">
                Acreditamos que uma boa comida conta uma história — do mar de onde vem,
                das mãos que a preparam, e dos momentos que cria. Cada prato no
                Yukihira é elaborado com ingredientes sazonais e peixes frescos,
                garantindo que cada mordida ofereça tanto sabor quanto tradição.
              </p>
              <p data-aos="fade-up" data-aos-delay="600">
                Nosso compromisso com a excelência nos rendeu o reconhecimento de críticos
                gastronômicos e clientes fiéis, mas nossa maior recompensa é a alegria
                que levamos a cada mesa.
              </p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              {STATS.map(({ value, label, delay }) => (
                <div
                  key={label}
                  className="text-center"
                  data-aos="zoom-in"
                  data-aos-delay={delay}
                >
                  <div className="text-2xl md:text-3xl font-playfair font-bold text-primary">
                    {value}
                  </div>
                  <div className="text-sm text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Story image and award card */}
          <div className="relative" data-aos="fade-left" data-aos-delay="400">
            <div className="relative overflow-hidden rounded-lg shadow-2xl">
              <img
                src={OurStoryImg}
                alt="Yukihira Restaurant Interior"
                className="w-full h-[500px] object-cover transition-transform duration-500 hover:scale-105"
              />
              {/* Overlay for visual depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Floating Award Card */}
            <div
              className="absolute -bottom-6 -right-6 bg-background p-6 rounded-lg shadow-xl border max-w-xs"
              data-aos="fade-up"
              data-aos-delay="600"
            >
              <div className="text-center">
                <h3 className="font-playfair font-bold text-lg text-foreground">
                  Premiado
                </h3>
                <p className="text-muted-foreground text-sm mt-1">
                  Melhor Sushi Tradicional 2023
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
