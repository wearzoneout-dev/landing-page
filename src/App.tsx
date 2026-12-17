import { useState } from 'react';
import { siteConfig } from './config/siteConfig';
import { useScrollParallax } from './hooks/useScrollParallax';
import productsData from './data/products.json';
import { ListItem, Product, ProductColor } from './utils/whatsapp';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Ticker } from './components/Ticker';
import { Services } from './components/Services';
import { CustomOrderBuilder } from './components/CustomOrderBuilder';
import { OffersCarousel } from './components/OffersCarousel';
import { ShopByFit } from './components/ShopByFit';
import { Catalog } from './components/Catalog';
import { QuickViewModal } from './components/QuickViewModal';
import { ZipperDivider } from './components/ZipperDivider';
import { HowItWorks } from './components/HowItWorks';
import { BulkBanner } from './components/BulkBanner';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { OrderListDrawer } from './components/OrderListDrawer';

const products = productsData as Product[];

export function App() {
  useScrollParallax();
  const [selectedFit, setSelectedFit] = useState<string>('all');
  const [orderList, setOrderList] = useState<ListItem[]>([]);
  const [quickView, setQuickView] = useState<{
    product: Product;
    colorIdx: number;
  } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleAddToList = (
    product: Product,
    color: ProductColor,
    size?: string
  ) => {
    setOrderList((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.color.name === color.name &&
          item.size === size
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        return next;
      }
      return [...prev, { product, color, size, quantity: 1 }];
    });
    showToast(
      `Added ${product.name} (${color.name}${size ? `, ${size}` : ''})`
    );
  };

  const handleUpdateQty = (
    productId: string,
    colorName: string,
    size: string | undefined,
    delta: number
  ) => {
    setOrderList((prev) =>
      prev
        .map((item) =>
          item.product.id === productId &&
          item.color.name === colorName &&
          item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (
    productId: string,
    colorName: string,
    size: string | undefined
  ) => {
    setOrderList((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.color.name === colorName &&
            item.size === size
          )
      )
    );
  };

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Services />
        <CustomOrderBuilder />
        <OffersCarousel />
        {siteConfig.features.showShopByFit && (
          <ShopByFit onSelectFit={setSelectedFit} />
        )}
        <Catalog
          products={products}
          selectedFit={selectedFit}
          onSelectFit={setSelectedFit}
          onQuickView={(product, colorIdx) =>
            setQuickView({ product, colorIdx })
          }
        />
        <ZipperDivider />
        <HowItWorks />
        <BulkBanner />
        <Testimonials />
      </main>
      <Footer />
      <QuickViewModal
        product={quickView?.product ?? null}
        initialColorIdx={quickView?.colorIdx ?? 0}
        onClose={() => setQuickView(null)}
        onAddToList={handleAddToList}
      />
      <OrderListDrawer
        items={orderList}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClear={() => setOrderList([])}
      />
      {toast && (
        <div className="zo-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
      <FloatingWhatsApp />
    </>
  );
}

export default App;
