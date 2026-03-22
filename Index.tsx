import { motion, AnimatePresence } from "framer-motion";
import { Book, ShoppingCart, Phone, Mail, MapPin, Pen, BookOpen, GraduationCap, Star, ChevronLeft, MessageCircle, Trash2, Plus, Minus, Send, X } from "lucide-react";
import libraryHero from "@/assets/library-hero.png";
import productPens from "@/assets/product-pens.png";
import productNotebook from "@/assets/product-notebook.png";
import productBook from "@/assets/product-book.png";
import productBackpack from "@/assets/product-backpack.png";
import productGeometry from "@/assets/product-geometry.png";
import productWatercolors from "@/assets/product-watercolors.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ThemeToggle from "@/components/ThemeToggle";
import { useCart, type Product } from "@/context/CartContext";
import { useState } from "react";
import type { Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const navLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "المتجر", href: "#store" },
  { label: "تواصل معنا", href: "#contact" },
];

const categories = [
  { icon: Pen, title: "أدوات مكتبية", desc: "أقلام، دفاتر، ملفات وكل ما تحتاجه" },
  { icon: BookOpen, title: "كتب متنوعة", desc: "كتب ثقافية، أدبية وعلمية" },
  { icon: GraduationCap, title: "مستلزمات دراسية", desc: "حقائب، أدوات هندسية ولوازم الطلاب" },
];

const products: Product[] = [
  { id: 1, name: "طقم أقلام فاخر", price: "٤٥ ج.م", priceNum: 45, category: "أدوات مكتبية", rating: 5, image: productPens },
  { id: 2, name: "دفتر ملاحظات جلد", price: "٣٥ ج.م", priceNum: 35, category: "أدوات مكتبية", rating: 4, image: productNotebook },
  { id: 3, name: "كتاب فن الإدارة", price: "٦٠ ج.م", priceNum: 60, category: "كتب", rating: 5, image: productBook },
  { id: 4, name: "حقيبة مدرسية", price: "٨٥ ج.م", priceNum: 85, category: "مستلزمات دراسية", rating: 4, image: productBackpack },
  { id: 5, name: "طقم هندسي كامل", price: "٢٥ ج.م", priceNum: 25, category: "مستلزمات دراسية", rating: 5, image: productGeometry },
  { id: 6, name: "مجموعة ألوان مائية", price: "٥٥ ج.م", priceNum: 55, category: "أدوات مكتبية", rating: 4, image: productWatercolors },
];

const Index = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice } = useCart();

  const sendToWhatsApp = () => {
    if (items.length === 0) return;
    let message = "🛒 *طلب جديد من مكتبة فريد*\n\n";
    items.forEach((item) => {
      message += `• ${item.name} × ${item.quantity} = ${item.priceNum * item.quantity} ج.م\n`;
    });
    message += `\n💰 *الإجمالي: ${totalPrice} ج.م*`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/201094034215?text=${encoded}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-500">
      {/* Hero Section */}
      <motion.header
        id="home"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden"
        style={{ background: "var(--hero-gradient)" }}
      >
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PHBhdGggZD0iTTAgMGg2MHY2MEgweiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjYSkiLz48L3N2Zz4=')] opacity-40" />
        <div className="container mx-auto px-6 py-16 md:py-24 text-center relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col items-center justify-center gap-4 mb-6"
          >
            <img src={libraryHero} alt="مكتبة فريد" className="w-24 h-24 md:w-32 md:h-32 drop-shadow-lg" />
            <h1 className="text-4xl md:text-6xl font-black text-primary-foreground tracking-tight">
              مكتبة فريد
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl md:text-3xl text-primary-foreground/90 font-bold mb-3"
          >
            ✨ وجهتك الأولى للتميّز والإبداع ✨
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-base md:text-xl text-primary-foreground/70 font-light"
          >
            كل ما تحتاجه من كتب وأدوات مكتبية ومستلزمات دراسية في مكان واحد
          </motion.p>
        </div>
      </motion.header>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[hsl(var(--nav-bg))] shadow-lg backdrop-blur-sm transition-colors duration-500">
        <div className="container mx-auto px-6">
          {/* Mobile toggle */}
          <div className="md:hidden flex justify-between items-center py-3">
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button onClick={() => setCartOpen(true)} className="relative p-2 text-primary-foreground/90 hover:bg-primary-foreground/10 rounded-md transition-colors">
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-primary-foreground p-2"
            >
              <div className="space-y-1.5">
                <span className="block w-6 h-0.5 bg-primary-foreground" />
                <span className="block w-6 h-0.5 bg-primary-foreground" />
                <span className="block w-6 h-0.5 bg-primary-foreground" />
              </div>
            </button>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center justify-center gap-2 py-0">
            <ul className="flex items-center gap-2">
              {navLinks.map((link, i) => (
                <motion.li key={link.label} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                  <a
                    href={link.href}
                    className="block px-6 py-4 text-primary-foreground/90 font-medium text-lg hover:text-accent-foreground hover:bg-primary-foreground/10 transition-all duration-300 rounded-md"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <button onClick={() => setCartOpen(true)} className="relative p-2 text-primary-foreground/90 hover:bg-primary-foreground/10 rounded-md transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <ThemeToggle />
          </div>

          {/* Mobile nav */}
          {mobileMenuOpen && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              className="md:hidden pb-4 space-y-1"
            >
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 text-primary-foreground/90 font-medium hover:bg-primary-foreground/10 rounded-md transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </div>
      </nav>

      {/* Wave divider */}
      <div className="relative -mt-1">
        <svg viewBox="0 0 1440 60" className="w-full h-8 md:h-12 text-background transition-colors duration-500" preserveAspectRatio="none">
          <path d="M0,0 C360,60 1080,0 1440,40 L1440,60 L0,60 Z" fill="currentColor" />
        </svg>
      </div>

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-background transition-colors duration-500">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="text-center mb-14"
          >
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-5xl font-black text-foreground mb-4">
              أدوات مكتبية • كتب • مستلزمات دراسية
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-xl md:text-2xl text-accent font-medium">
              أفضل جودة بأفضل سعر
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-8"
          >
            {categories.map((cat, i) => (
              <motion.div key={cat.title} variants={fadeUp} custom={i}>
                <Card className="group cursor-pointer border-border/50 bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                      <cat.icon className="w-8 h-8 text-accent group-hover:text-accent-foreground transition-colors duration-300" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{cat.title}</h3>
                    <p className="text-muted-foreground">{cat.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Wave divider */}
      <div className="relative -mt-1">
        <svg viewBox="0 0 1440 60" className="w-full h-8 md:h-12 text-secondary/50 transition-colors duration-500" preserveAspectRatio="none">
          <path d="M0,40 C360,0 1080,60 1440,0 L1440,60 L0,60 Z" fill="currentColor" />
        </svg>
      </div>

      {/* Store Section */}
      <section id="store" className="py-16 md:py-24 bg-secondary/50 transition-colors duration-500">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={0}
            className="flex items-center justify-end gap-3 mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-black text-foreground">المتجر</h2>
            <ShoppingCart className="w-8 h-8 text-accent" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {products.map((product, i) => (
              <motion.div key={product.name} variants={fadeUp} custom={i}>
                <Card className="group overflow-hidden border-border/50 bg-card hover:shadow-xl transition-all duration-300">
                  <div className="h-44 bg-gradient-to-br from-secondary to-muted flex items-center justify-center overflow-hidden p-4">
                    <img src={product.image} alt={product.name} className="h-full w-auto object-contain group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <CardContent className="p-5">
                    <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-full">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-bold text-foreground mt-3 mb-1">{product.name}</h3>
                    <div className="flex items-center gap-0.5 mb-3">
                      {Array.from({ length: product.rating }).map((_, j) => (
                        <Star key={j} className="w-3.5 h-3.5 fill-accent text-accent" />
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-black text-accent">{product.price}</span>
                      <Button size="sm" onClick={() => addItem(product)} className="bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5">
                        أضف للسلة
                        <ShoppingCart className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Wave divider */}
      <div className="relative -mt-1">
        <svg viewBox="0 0 1440 60" className="w-full h-8 md:h-12 text-background transition-colors duration-500" preserveAspectRatio="none">
          <path d="M0,0 C360,60 1080,0 1440,40 L1440,60 L0,60 Z" fill="currentColor" />
        </svg>
      </div>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-background transition-colors duration-500">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-2xl mx-auto text-center"
          >
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-black text-foreground mb-10">
              تواصل معنا
            </motion.h2>
            <motion.div variants={fadeUp} custom={1} className="space-y-5">
              <a href="https://wa.me/201094034215" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 text-lg text-foreground hover:text-accent transition-colors">
                <MessageCircle className="w-5 h-5 text-green-500" />
                <span dir="ltr">+20 10 94034215</span>
                <span className="text-xs bg-green-500/10 text-green-600 px-2 py-0.5 rounded-full font-medium">واتساب</span>
              </a>
              <div className="flex items-center justify-center gap-3 text-lg text-foreground">
                <Phone className="w-5 h-5 text-accent" />
                <span dir="ltr">+20 10 94034215</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-lg text-foreground">
                <Mail className="w-5 h-5 text-accent" />
                <span>info@farid-library.com</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-lg text-foreground">
                <MapPin className="w-5 h-5 text-accent" />
                <span>امتداد محب — أول مكتب العمل قبل حمدي شومان</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8" style={{ background: "var(--hero-gradient)" }}>
        <div className="container mx-auto px-6 text-center">
          <p className="text-primary-foreground/70 text-sm">
            © ٢٠٢٦ مكتبة فريد — جميع الحقوق محفوظة
          </p>
        </div>
      </footer>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md z-50 bg-card shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between p-5 border-b border-border">
                <button onClick={() => setCartOpen(false)} className="p-1 hover:bg-muted rounded-md transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
                <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  سلة الشراء ({totalItems})
                </h2>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {items.length === 0 ? (
                  <div className="text-center py-16">
                    <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground/30 mb-4" />
                    <p className="text-muted-foreground text-lg">السلة فارغة</p>
                    <p className="text-muted-foreground/70 text-sm mt-1">أضف منتجات من المتجر</p>
                  </div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className="flex items-center gap-4 p-3 bg-muted/50 rounded-xl"
                    >
                      <div className="w-14 h-14 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                        <BookOpen className="w-7 h-7 text-muted-foreground/40" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-foreground text-sm truncate">{item.name}</h4>
                        <p className="text-accent font-bold text-sm">{item.price}</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center hover:bg-destructive/10 transition-colors">
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center font-bold text-sm text-foreground">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center hover:bg-accent/10 transition-colors">
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="p-1.5 hover:bg-destructive/10 rounded-md transition-colors">
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </button>
                    </motion.div>
                  ))
                )}
              </div>

              {items.length > 0 && (
                <div className="p-5 border-t border-border space-y-3">
                  <div className="flex justify-between items-center text-lg font-bold text-foreground">
                    <span>{totalPrice} ج.م</span>
                    <span>الإجمالي</span>
                  </div>
                  <Button onClick={sendToWhatsApp} className="w-full bg-[hsl(142_70%_45%)] hover:bg-[hsl(142_70%_40%)] text-white gap-2 h-12 text-base font-bold">
                    <Send className="w-5 h-5" />
                    أرسل الطلب عبر واتساب
                  </Button>
                  <Button onClick={clearCart} variant="outline" className="w-full gap-2">
                    <Trash2 className="w-4 h-4" />
                    إفراغ السلة
                  </Button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/201094034215"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.4, ease: "easeOut" }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 bg-[hsl(142_70%_45%)] text-white px-5 py-3 rounded-full shadow-xl hover:shadow-2xl transition-shadow duration-300"
        aria-label="تواصل عبر واتساب"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="text-sm font-bold hidden sm:inline">تواصل معنا</span>
      </motion.a>
    </div>
  );
};

export default Index;
