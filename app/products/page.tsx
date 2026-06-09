"use client";

import { useEffect, useMemo, useState } from "react";
import ProductGrid from "@/app/components/ProductGrid";
import { Car, cars as fallbackCars } from "@/app/data/cars";

export default function ProductsPage() {
  const [products, setProducts] = useState<Car[]>(fallbackCars);
  const [filteredProducts, setFilteredProducts] = useState<Car[]>(fallbackCars);
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
        const data = await res.json();

          // Chuẩn hoá kiểu dữ liệu để bộ lọc không bị rỗng do mismatch string/number
          const normalized = (Array.isArray(data) ? data : []).map((c: any) => ({
            ...c,
            year: Number(c.year) || 0,
            price: Number(c.price) || 0,
          }));

          setProducts(normalized);
          setFilteredProducts(normalized);
          return;
        }
      } catch (error) {
        console.warn('Không thể tải sản phẩm từ API, dùng dữ liệu mẫu', error);
      }
      setProducts(fallbackCars);
      setFilteredProducts(fallbackCars);
    };

    fetchProducts();
  }, []);

  const brands = useMemo(
    () => Array.from(new Set(products.map((car) => car.brand))),
    [products]
  );

  const years = useMemo(
    () => Array.from(new Set(products.map((car) => car.year))).sort((a, b) => b - a),
    [products]
  );

  const handleFilter = () => {
    let filtered = products;

    if (selectedBrand) {
      filtered = filtered.filter((car) => car.brand === selectedBrand);
    }

    if (selectedYear) {
      filtered = filtered.filter((car) => car.year === parseInt(selectedYear));
    }

    if (maxPrice) {
      filtered = filtered.filter((car) => car.price <= parseInt(maxPrice));
    }

    setFilteredProducts(filtered);
  };

  const handleReset = () => {
    setSelectedBrand("");
    setSelectedYear("");
    setMaxPrice("");
    setFilteredProducts(products);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-12">Danh Sách Xe Bán</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md sticky top-4">
              <h2 className="text-xl font-bold mb-6">Bộ Lọc</h2>

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">
                  Thương Hiệu
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  <option value="">Tất Cả Thương Hiệu</option>
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">
                  Năm Sản Xuất
                </label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  <option value="">Tất Cả Năm</option>
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">
                  Giá Tối Đa (VND)
                </label>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Nhập giá tối đa"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>

              <div className="space-y-2">
                <button
                  onClick={handleFilter}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                  Lọc
                </button>
                <button
                  onClick={handleReset}
                  className="w-full bg-gray-300 text-gray-800 py-2 rounded-lg font-semibold hover:bg-gray-400 transition"
                >
                  Đặt Lại
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div>
                <p className="text-gray-600 mb-6">
                  Tìm thấy {filteredProducts.length} xe
                </p>
                <ProductGrid cars={filteredProducts} />
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  Không tìm thấy xe phù hợp với bộ lọc của bạn
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
