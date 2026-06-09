import Link from "next/link";
import { cars } from "@/app/data/cars";
import ProductGrid from "@/app/components/ProductGrid";
import CarBanner from "@/app/components/CarBanner";

export default function Home() {
  const featuredCars = cars.slice(0, 3);

  return (
    <div>
      {/* Car Banner - Carousel */}
      <CarBanner />

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Tại Sao Chọn WebCar?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-xl font-bold mb-2">Hàng Chính Hãng</h3>
              <p className="text-gray-600">Tất cả xe đều là hàng chính hãng, đã kiểm tra kỹ lưỡng</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-xl font-bold mb-2">Giá Tốt Nhất</h3>
              <p className="text-gray-600">Giá cạnh tranh, hỗ trợ trả góp với lãi suất thấp</p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-xl font-bold mb-2">An Toàn & Bảo Hành</h3>
              <p className="text-gray-600">Bảo hành đầy đủ, hỗ trợ sau bán hàng tuyệt vời</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold">Xe Nổi Bật</h2>
            <Link href="/products" className="text-blue-600 font-bold hover:underline">
              Xem thêm →
            </Link>
          </div>
          <ProductGrid cars={featuredCars} />
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold mb-2">500+</p>
              <p className="text-xl">Xe Bán</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">5000+</p>
              <p className="text-xl">Khách Hàng Hài Lòng</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">10+</p>
              <p className="text-xl">Năm Kinh Nghiệm</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Sẵn Sàng Tìm Xe Của Bạn?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Hãy liên hệ với chúng tôi ngay hôm nay để được tư vấn miễn phí
          </p>
          <Link
            href="/contact"
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition inline-block"
          >
            Liên Hệ Ngay
          </Link>
        </div>
      </section>
    </div>
  );
}