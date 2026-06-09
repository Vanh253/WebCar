"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/app/components/CartContext";
import { Car, cars as fallbackCars } from "@/app/data/cars";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { dispatch } = useCart();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const carId = parseInt(params.id as string);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const res = await fetch(`/api/products/${carId}`);
        if (res.ok) {
          const data: Car = await res.json();
          setCar(data);
          setLoading(false);
          return;
        }
      } catch (error) {
        console.warn('Không thể tải sản phẩm từ API, dùng dữ liệu mẫu', error);
      }

      const fallback = fallbackCars.find((c) => c.id === carId) || null;
      setCar(fallback);
      setLoading(false);
    };

    fetchCar();
  }, [carId]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = () => {
    if (!car) return;
    dispatch({ type: 'ADD_ITEM', payload: car });
    alert(`${car.name} đã được thêm vào giỏ hàng!`);
  };

  const handleBuyNow = () => {
    if (!car) return;
    dispatch({ type: 'ADD_ITEM', payload: car });
    router.push('/checkout');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Đang tải thông tin xe...</div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Xe không tìm thấy</h1>
          <Link href="/products" className="text-blue-600 hover:underline">
            Quay lại danh sách xe
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <Link href="/products" className="text-blue-600 hover:underline">
            ← Quay lại danh sách xe
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            <div>
              <div className="bg-gray-300 h-96 rounded-lg overflow-hidden relative">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>

            <div>
              <h1 className="text-4xl font-bold mb-2">{car.name}</h1>
              <p className="text-gray-600 mb-6">{car.description}</p>

              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <p className="text-gray-600 text-sm mb-1">Giá bán</p>
                <p className="text-4xl font-bold text-blue-600">
                  {formatPrice(car.price)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm">Năm Sản Xuất</p>
                  <p className="text-xl font-semibold">{car.year}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm">Màu Xe</p>
                  <p className="text-xl font-semibold">{car.color}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm">Hộp Số</p>
                  <p className="text-xl font-semibold">{car.transmission}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm">Nhiên Liệu</p>
                  <p className="text-xl font-semibold">{car.fuel}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600 text-sm">Số KM</p>
                  <p className="text-xl font-semibold">
                    {car.mileage.toLocaleString()} km
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleBuyNow}
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
                >
                  Mua Ngay
                </button>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition"
                >
                  Thêm Vào Giỏ
                </button>
              </div>
            </div>
          </div>

          <div className="border-t p-8">
            <h2 className="text-2xl font-bold mb-6">Tính Năng & Trang Bị</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {car.features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <p className="text-gray-700">{feature}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 p-8 border-t">
            <h2 className="text-2xl font-bold mb-6">Thông Tin Thêm</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold mb-2">Bảo Hành</h3>
                <p className="text-gray-600">Bảo hành 5 năm hoặc 100,000 km</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Hỗ Trợ Trả Góp</h3>
                <p className="text-gray-600">Lãi suất từ 4% - 6% / năm, thời hạn từ 1 - 7 năm</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Dịch Vụ Sau Bán</h3>
                <p className="text-gray-600">Hỗ trợ bảo dưỡng định kỳ, sửa chữa miễn phí</p>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-3xl font-bold mb-8">Xe Tương Tự Khác</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {fallbackCars
                .filter((c) => c.id !== car.id)
                .slice(0, 3)
                .map((relatedCar) => (
                  <Link
                    key={relatedCar.id}
                    href={`/products/${relatedCar.id}`}
                    className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden cursor-pointer"
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                      <Image
                        src={relatedCar.image}
                        alt={relatedCar.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg">{relatedCar.name}</h3>
                      <p className="text-blue-600 font-bold">
                        {formatPrice(relatedCar.price)}
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
