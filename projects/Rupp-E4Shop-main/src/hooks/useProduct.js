import { useEffect, useMemo, useState } from "react";
import { fetchBanners } from "../api/bannersApi";
import { fetchCategories } from "../api/categoriesApi";
import { fetchProducts } from "../api/productsApi";


function attachCategoryHierarchy(products, categories) {
  const childByBackendId = new Map();
  const childBySlug = new Map();

  categories.forEach((parent) => {
    parent.children?.forEach((child) => {
      childByBackendId.set(child.backendId, { child, parent });
      childBySlug.set(child.id, { child, parent });
    });
  });

  return products.map((product) => {
    const match =
      childByBackendId.get(product.categoryId) ||
      childBySlug.get(product.categorySlug);

    if (!match) {
      return product;
    }

    return {
      ...product,
      brand: product.brand === "Store Brand" ? match.child.name : product.brand,
      category: match.parent.id,
      subcategory: match.child.id,
      subcategoryName: match.child.name,
    };
  });
}

export default function useProducts(category) {
  const [banners, setBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    async function loadProducts() {
      setLoading(true);
      const [nextProducts, nextCategories, nextBanners] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
        fetchBanners(),
      ]);

      if (isActive) {
        setBanners(nextBanners);
        setCategories(nextCategories);
        setProducts(attachCategoryHierarchy(nextProducts, nextCategories));
        setLoading(false);
      }
    }

    loadProducts();

    return () => {
      isActive = false;
    };
  }, []);

  const visibleProducts = useMemo(() => {
    if (!category) {
      return products;
    }

    return products.filter((product) => product.category === category);
  }, [category, products]);

  return { banners, categories, loading, products, visibleProducts };
}
