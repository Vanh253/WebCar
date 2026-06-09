export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Về WebCar</h1>
          <p className="text-xl text-gray-600">
            Nền tảng bán ô tô trực tuyến uy tín hàng đầu Việt Nam
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">🎯 Sứ Mệnh</h2>
            <p className="text-gray-600 leading-relaxed">
              Cung cấp một nền tảng bán ô tô minh bạch, an toàn và dễ sử dụng để
              giúp khách hàng tìm được chiếc xe ưng ý và các nhà bán hàng tiếp
              cận được khách hàng tiềm năng.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">🚀 Tầm Nhìn</h2>
            <p className="text-gray-600 leading-relaxed">
              Trở thành sàn giao dịch ô tô lớn nhất và được tin tưởng nhất tại
              Việt Nam, nơi mọi người có thể mua bán ô tô một cách an toàn,
              đơn giản và giá cả hợp lý.
            </p>
          </div>
        </div>

        {/* History */}
        <div className="bg-white p-8 rounded-lg shadow-md mb-16">
          <h2 className="text-3xl font-bold mb-8">Lịch Sử</h2>
          <div className="space-y-6">
            <div className="flex gap-6">
              <div className="text-center">
                <div className="inline-block bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold">
                  2014
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Thành lập</h3>
                <p className="text-gray-600">
                  WebCar được thành lập với mục tiêu cách mạng hóa thị trường
                  ô tô online tại Việt Nam.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-center">
                <div className="inline-block bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold">
                  2017
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Mở rộng</h3>
                <p className="text-gray-600">
                  Mở chi nhánh tại 5 thành phố lớn, phục vụ hơn 10,000 khách
                  hàng.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-center">
                <div className="inline-block bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold">
                  2020
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Tiên Phong</h3>
                <p className="text-gray-600">
                  Tiên phong ứng dụng công nghệ AI và ML trong lĩnh vực bán ô
                  tô.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-center">
                <div className="inline-block bg-blue-600 text-white rounded-full w-16 h-16 flex items-center justify-center font-bold">
                  2024
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Hiện Tại</h3>
                <p className="text-gray-600">
                  Trở thành sàn giao dịch ô tô lớn nhất Việt Nam với hơn 5000
                  khách hàng hài lòng.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Giá Trị Cốt Lõi</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">💎</div>
              <h3 className="font-bold text-lg mb-2">Chất Lượng</h3>
              <p className="text-gray-600 text-sm">
                Cam kết cung cấp các sản phẩm chất lượng cao nhất
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-bold text-lg mb-2">Tin Tưởng</h3>
              <p className="text-gray-600 text-sm">
                Xây dựng mối quan hệ bền vững với khách hàng
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="font-bold text-lg mb-2">Đổi Mới</h3>
              <p className="text-gray-600 text-sm">
                Liên tục cải tiến và áp dụng công nghệ mới
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="font-bold text-lg mb-2">Bền Vững</h3>
              <p className="text-gray-600 text-sm">
                Cam kết phát triển bền vững và trách nhiệm xã hội
              </p>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-3xl font-bold mb-8 text-center">Đội Ngũ Chúng Tôi</h2>
          <p className="text-gray-600 text-center mb-8">
            Đội ngũ chuyên nghiệp, nhiệt tình và tâm huyết hơn 100 nhân viên
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="font-bold text-lg">Nguyễn Văn A</h3>
              <p className="text-gray-600">CEO & Founder</p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="font-bold text-lg">Trần Thị B</h3>
              <p className="text-gray-600">Chief Technology Officer</p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="font-bold text-lg">Lê Văn C</h3>
              <p className="text-gray-600">Sales Director</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
