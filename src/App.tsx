import { useEffect, useMemo, useState } from 'react';
import { FloatingHearts } from './components/FloatingHearts';
import { NavbarAndFloating } from './components/NavbarAndFloating';
import { HeroSection, MenuFilterCategory } from './components/HeroSection';
import { InstagramReelsSection } from './components/InstagramReelsSection';
import { CookieToneSection } from './components/CookieToneSection';
import { CartAddPayload, MenuSection, OrderExtras } from './components/MenuSection';
import { IfoodSection } from './components/IfoodSection';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ReviewsAndReelsSection } from './components/ReviewsAndReelsSection';
import { FaqAndLocationSection } from './components/FaqAndLocationSection';
import { playGameTap } from './utils/gameSfx';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuFilterCategory | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [orderExtras, setOrderExtras] = useState<OrderExtras>({
    ketchup: false,
    maionese: false,
    guardanapos: true,
    notes: '',
  });

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('button, a, [role="tab"], select');
      if (interactive) {
        playGameTap();
      }
    };
    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  const handleAddToCart = (payload: CartAddPayload) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === payload.id);
      if (existing) {
        return prev.map((item) =>
          item.id === payload.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: payload.id,
          name: payload.name,
          unitPrice: payload.unitPrice,
          quantity: 1,
          details: payload.details,
        },
      ];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  return (
    <div className="relative min-h-screen text-pink-50">
      <FloatingHearts />

      <NavbarAndFloating
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="relative z-10">
        <HeroSection onSelectCategory={setActiveCategory} />

        <InstagramReelsSection />

        <CookieToneSection onAddToCart={handleAddToCart} />

        <MenuSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onAddToCart={handleAddToCart}
          orderExtras={orderExtras}
          onUpdateExtras={setOrderExtras}
        />

        <IfoodSection />

        <ReviewsAndReelsSection />

        <FaqAndLocationSection />
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        orderExtras={orderExtras}
        onUpdateExtras={setOrderExtras}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
