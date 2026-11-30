import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-carnival.jpg";
import carnivalBadge from "@/assets/carnaval-ofertas.png.asset.json";
import "@fontsource/lilita-one/latin-400.css";

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-20 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-40 left-10 w-20 h-20 rounded-full bg-accent/20 blur-xl animate-float" />
      <div className="absolute bottom-40 right-20 w-32 h-32 rounded-full bg-carnival-pink/20 blur-xl animate-float-slow" />

      {/* Content */}
      <div className="relative container mx-auto px-4 pt-0 pb-24 lg:pt-1 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full px-4 py-2 mb-4"
            >
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-primary-foreground text-sm font-medium">
                Promoção Carnaval 2027 - Tempo Limitado!
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3, duration: 1, type: "spring" }}
              className="font-carnival text-[2.5rem] sm:text-6xl lg:text-[4.125rem] xl:text-[5rem] font-normal tracking-normal text-primary-foreground mb-8 leading-[1.05]"
            >
              <span className="block whitespace-nowrap">PERSONALIZE</span>
              <span className="block whitespace-nowrap">SEU <span className="text-accent">CARNAVAL</span></span>
              <span className="block whitespace-nowrap">NA ARTE ARENA</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-primary-foreground/90 text-lg md:text-xl mb-8 max-w-lg mx-auto lg:mx-0"
            >
              Qualidade premium, entrega rápida e preços imbatíveis.
              Faça seu bloco brilhar neste Carnaval!
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button
                variant="cta"
                size="lg"
                className="text-lg font-bold px-8 py-6 shadow-none hover:shadow-none group"
                asChild
              >
                <a href="https://wa.me/5511958339942?text=Olá!%20Gostaria%20de%20fazer%20um%20orçamento%20para%20abadás%20de%20Carnaval%202026." target="_blank" rel="noopener noreferrer">
                  Fazer Orçamento Grátis
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg font-semibold px-8 py-6 border-primary-foreground/30 text-accent hover:bg-primary-foreground/10 hover:text-accent"
                asChild
              >
                <a href="#produtos">Ver Produtos</a>
              </Button>
            </motion.div>

          </motion.div>

          {/* Right - Badge Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center order-1 lg:order-2"
          >
            <div className="relative max-w-full">
              <motion.img
                src={carnivalBadge.url}
                alt="Ofertas de Carnaval — Arte Arena em promoção"
                className="w-[22rem] md:w-[440px] lg:w-[600px] max-w-full drop-shadow-2xl"
                animate={{ y: [0, -20, 0], rotate: [0, 2, -2, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Glow effect */}
              <div className="absolute inset-0 bg-accent/30 blur-3xl rounded-full -z-10 scale-90" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80C360 150 720 30 1080 80C1260 105 1380 90 1440 80V150H0V80Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
