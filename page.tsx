"use client";

import { useState } from "react";
import Image from "next/image";
import { products } from "@/lib/products";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/lib/cart-context";
import { ShoppingCart } from "lucide-react";

export default function ProductsPage() {
  const { addItem } = useCart();
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>({});

  const handleAddToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const variantIndex = selectedVariants[productId] || 0;
    const variant = product.variants[variantIndex];

    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      color: variant.color,
      image: variant.image,
    });
  };

  const selectVariant = (productId: string, index: number) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: index }));
  };

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Handbags Collection</h1>
          <p className="text-lg text-gray-600">Browse our complete selection of stylish and affordable handbags</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const selectedIndex = selectedVariants[product.id] || 0;
            const selectedVariant = product.variants[selectedIndex];

            return (
              <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative h-80 bg-gray-100">
                  <Image src={selectedVariant.image} alt={`${product.name} - ${selectedVariant.color}`} fill className="object-cover" />
                  <Badge className="absolute top-4 right-4">{product.category}</Badge>
                </div>

                <CardContent className="p-6 space-y-4">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 line-clamp-2">{product.name}</h3>
                    <p className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</p>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Color: {selectedVariant.color}</p>
                    <div className="flex flex-wrap gap-2">
                      {product.variants.map((variant, index) => (
                        <button
                          key={index}
                          onClick={() => selectVariant(product.id, index)}
                          className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                            selectedIndex === index
                              ? "bg-primary text-white border-primary"
                              : "bg-white text-gray-700 border-gray-300 hover:border-primary"
                          }`}
                        >
                          {variant.color}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full" onClick={() => handleAddToCart(product.id)}>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
