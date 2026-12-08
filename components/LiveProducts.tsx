
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import ProductSection from "./ProductSection";

type Product = {
  id: number;
  name: string;
  category: string;
  stock: number | null;
  price: number | null;
  image: string | null;
  [key: string]: any;
};

export default function LiveProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadProducts() {
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("id", { ascending: false });

      if (error) {
        console.error("PRODUCTS ERROR RAW:", error);
        console.error(
          "PRODUCTS ERROR PROPERTIES:",
          Object.getOwnPropertyNames(error)
        );
        console.error("PRODUCTS ERROR JSON:", JSON.stringify(error));
        setLoading(false);
        return;
      }

      setProducts(data || []);
    } catch (error) {
      console.error("PRODUCTS UNEXPECTED ERROR:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();

    const interval = setInterval(() => {
      loadProducts();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="py-10 text-center text-gray-400">
        جاري تحميل المنتجات...
      </div>
    );
  }

  const games = products.filter(
    (item) => item.category === "games"
  );

  const laptops = products.filter(
    (item) => item.category === "laptops"
  );

  const playstation = products.filter(
    (item) => item.category === "playstation"
  );

  const accessories = products.filter(
    (item) => item.category === "accessories"
  );

  const services = products.filter(
    (item) => item.category === "services"
  );

  const offers = products.filter(
    (item) => item.category === "offers"
  );

  return (
    <>
      <ProductSection
        title="💻 Laptop"
        products={laptops}
        href="/laptops"
      />

      <ProductSection
        title="🎮 أحدث الألعاب"
        products={games}
        href="/games"
      />

      <ProductSection
        title="🕹️ أجهزة PlayStation"
        products={playstation}
        href="/playstation"
      />

      <ProductSection
        title="🎧 أحدث الإكسسوارات"
        products={accessories}
        href="/accessories"
      />

      <ProductSection
        title="🛠️ أحدث الخدمات"
        products={services}
        href="/services"
      />

      <ProductSection
        title="🔥 أحدث العروض"
        products={offers}
        href="/offers"
      />
    </>
  );
}
