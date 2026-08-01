import type {CartItem, Coupon, VendorCartGroup} from '@core/types';

export function groupCartByVendor(items: CartItem[]): VendorCartGroup[] {
  const map = new Map<string, VendorCartGroup>();

  for (const item of items) {
    const vendorId = item.product.vendorId;
    const existing = map.get(vendorId);

    if (existing) {
      existing.items.push(item);
      existing.subtotal += item.price * item.quantity;
    } else {
      map.set(vendorId, {
        vendorId,
        vendor: item.product.vendor!,
        items: [item],
        subtotal: item.price * item.quantity,
      });
    }
  }

  return Array.from(map.values());
}

export function calcSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function calcTax(subtotal: number, rate = 0.08): number {
  return Math.round(subtotal * rate * 100) / 100;
}

export function applyCoupon(
  subtotal: number,
  coupon: Coupon,
): {discount: number; total: number; error?: string} {
  if (coupon.minOrder && subtotal < coupon.minOrder) {
    return {
      discount: 0,
      total: subtotal,
      error: `Minimum order of $${coupon.minOrder} required`,
    };
  }

  let discount: number;
  if (coupon.type === 'percent') {
    discount = Math.round(subtotal * (coupon.value / 100) * 100) / 100;
  } else {
    discount = Math.min(coupon.value, subtotal);
  }

  return {
    discount,
    total: Math.round((subtotal - discount) * 100) / 100,
  };
}
