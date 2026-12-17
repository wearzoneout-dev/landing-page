import { siteConfig } from '../config/siteConfig';

export interface ProductColor {
  name: string;
  hex: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  shirtType?: string;
  fit: 'oversized' | 'regular' | string;
  channel: 'retail' | 'wholesale' | 'both';
  price: number;
  wholesalePrice: number;
  minWholesaleQty: number;
  badge?: string;
  sizes: string[];
  colors: ProductColor[];
}

export interface ListItem {
  product: Product;
  color: ProductColor;
  size?: string;
  quantity: number;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}

export function buildSingleProductMessage(
  product: Product,
  color: ProductColor,
  mode: 'retail' | 'wholesale' | 'both' = product.channel
): string {
  const channelNote =
    mode === 'wholesale'
      ? `Wholesale (${product.minWholesaleQty}+ pcs)`
      : 'Retail';
  return `Hi Zone Out, I want to order: ${product.name} (${color.name}, ${product.fit} fit, ${channelNote}). Please share size availability and final price.`;
}

export function buildListMessage(items: ListItem[]): string {
  if (items.length === 0) {
    return 'Hi Zone Out, I would like to place an order.';
  }
  const lines = items.map((item, idx) => {
    const sizePart = item.size ? `, Size ${item.size}` : '';
    return `${idx + 1}. ${item.product.name} (${item.color.name}${sizePart}, ${item.product.fit} fit) × ${item.quantity}`;
  });
  return `Hi Zone Out, I want to order these items:\n${lines.join('\n')}\n\nPlease share sizes, preview, and total price.`;
}
