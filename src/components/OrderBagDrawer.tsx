"use client";

import React, { useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X, ExternalLink } from "lucide-react";
import { useCart } from "./CartContext";
import { formatRupiah } from "@/data/fnbContent";
import { getBrandIdentity } from "@/lib/brandConfig";

export function OrderBagDrawer() {
  const { items, isOpen, subtotal, closeBag, updateQty, removeItem, clearBag } = useCart();
  const [customerNote, setCustomerNote] = useState("");
  const brand = getBrandIdentity();

  if (!isOpen) return null;

  const buildWhatsAppUrl = () => {
    const lines = [
      `Halo ${brand.brandTop} ${brand.brandBottom}! Saya mau pesan:`,
      "",
      ...items.map(
        (item, idx) =>
          `${idx + 1}. ${item.name}${item.variant ? ` (${item.variant})` : ""} x${item.qty} — ${formatRupiah(
            item.price * item.qty
          )}`
      ),
      "",
      `Total: ${formatRupiah(subtotal)}`,
      customerNote.trim() ? `Catatan: ${customerNote.trim()}` : "",
    ].filter(Boolean);

    return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-xs flex justify-end"
      onClick={closeBag}
    >
      <aside
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        aria-label="Order bag"
      >
        {/* Header */}
        <div className="bg-[#0e291e] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#ff6002]" />
            <h2 className="text-[18px] font-bold uppercase tracking-[0.06em]">
              YOUR ORDER BAG
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBag}
            aria-label="Close order bag"
            className="p-1.5 text-white/75 hover:text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#f7f4ee] flex items-center justify-center text-[#2d7a4f] mb-4">
                <ShoppingBag className="w-7 h-7" />
              </div>
              <p className="text-[17px] font-bold text-[#0a1f16]">Your bag is empty</p>
              <p className="text-sm text-[#5b6961] mt-1 max-w-xs">
                Add signature espresso, Uji ceremonial matcha, pastries, or coffee beans to order
                via WhatsApp.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.variant || "std"}`}
                  className="flex gap-3.5 pb-4 border-b border-[#f0eae0]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded object-cover shrink-0 bg-[#f7f4ee]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-[15px] font-bold text-[#0a1f16] leading-snug">
                          {item.name}
                        </h3>
                        {item.variant && (
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#2d7a4f]">
                            {item.variant}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id, item.variant)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#949d97] hover:text-[#ff6002] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-[14px] font-bold text-[#ff6002]">
                        {formatRupiah(item.price * item.qty)}
                      </span>
                      <div className="inline-flex items-center border border-[#d6cfc3] rounded overflow-hidden">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.variant, -1)}
                          aria-label="Decrease quantity"
                          className="px-2 py-1 hover:bg-[#f7f4ee] text-[#0e291e] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2.5 text-sm font-bold text-[#0a1f16]">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, item.variant, 1)}
                          aria-label="Increase quantity"
                          className="px-2 py-1 hover:bg-[#f7f4ee] text-[#0e291e] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Customer Note */}
              <div className="pt-2">
                <label
                  htmlFor="order-note"
                  className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#5b6961] mb-1.5"
                >
                  ICE / SUGAR / PICKUP NOTE
                </label>
                <textarea
                  id="order-note"
                  rows={2}
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                  placeholder="e.g. Less sugar, oat milk, pickup at Senopati..."
                  className="w-full rounded border border-[#d6cfc3] p-2.5 text-sm text-[#0a1f16] focus:outline-none focus:border-[#2d7a4f]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Checkout Actions */}
        {items.length > 0 && (
          <div className="p-6 bg-[#f7f4ee] border-t border-[#e8e1d5] flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold uppercase tracking-wider text-[#5b6961]">
                ESTIMATED TOTAL
              </span>
              <span className="text-[22px] font-bold text-[#0a1f16]">
                {formatRupiah(subtotal)}
              </span>
            </div>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 px-5 bg-[#ff6002] hover:bg-[#ff7f33] text-white font-bold uppercase tracking-[0.06em] text-[15px] rounded flex items-center justify-center gap-2 transition-colors"
            >
              <span>ORDER VIA WHATSAPP</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <a
                href={brand.deliveryLinks.gofood}
                target="_blank"
                rel="noreferrer"
                className="text-center py-2 rounded border border-[#d6cfc3] bg-white text-[11px] font-bold uppercase text-[#0e291e] hover:border-[#2d7a4f]"
              >
                GoFood
              </a>
              <a
                href={brand.deliveryLinks.grabfood}
                target="_blank"
                rel="noreferrer"
                className="text-center py-2 rounded border border-[#d6cfc3] bg-white text-[11px] font-bold uppercase text-[#0e291e] hover:border-[#2d7a4f]"
              >
                GrabFood
              </a>
              <a
                href={brand.deliveryLinks.shopeefood}
                target="_blank"
                rel="noreferrer"
                className="text-center py-2 rounded border border-[#d6cfc3] bg-white text-[11px] font-bold uppercase text-[#0e291e] hover:border-[#2d7a4f]"
              >
                ShopeeFood
              </a>
            </div>

            <button
              type="button"
              onClick={clearBag}
              className="text-xs font-semibold text-[#767d78] hover:text-[#ff6002] underline mt-1 cursor-pointer"
            >
              Clear bag
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
