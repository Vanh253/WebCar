"use client";

import Image from "next/image";
import Link from "next/link";
import { Car } from "@/app/data/cars";
import { useCart } from "./CartContext";

interface ProductCardProps {
  car: Car;
}

export default function ProductCard({ car }: ProductCardProps) {
  const { dispatch } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch({ type: 'ADD_ITEM', payload: car });
    alert(`${car.name} đã được thêm vào giỏ hàng!`);
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <Link href={`/products/${car.id}`}>
        {/* Image */}
        <div className="relative h-64 overflow-hidden bg-gray-100">
          <Image
            src={car.image}
            alt={car.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        {/* Content */}
        <div className="p-5 cursor-pointer">
          <h3 className="text-lg font-bold text-gray-800 mb-2">{car.name}</h3>
          
          <div className="grid grid-cols-2 gap-3 mb-4 text-sm text-gray-600">
            <div>📅 Năm: {car.year}</div>
            <div>🎨 Màu: {car.color}</div>
            <div>⚙️ {car.transmission}</div>
            <div>⛽ {car.fuel}</div>
          </div>

          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {car.description}
          </p>

          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-blue-600">
              {formatPrice(car.price)}
            </span>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Xem Chi Tiết
            </button>
          </div>
        </div>
      </Link>
      <div className="p-5 pt-0">
        <button
          onClick={handleAddToCart}
          className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          Thêm vào Giỏ Hàng
        </button>
      </div>
    </div>
  );
}
