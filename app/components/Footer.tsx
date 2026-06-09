export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">WebCar</h3>
            <p className="text-gray-400">
              Nền tảng bán ô tô uy tín hàng đầu Việt Nam
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Về Chúng Tôi</h4>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#" className="hover:text-white">Giới Thiệu</a></li>
              <li><a href="#" className="hover:text-white">Tầm Nhìn</a></li>
              <li><a href="#" className="hover:text-white">Sứ Mệnh</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Hỗ Trợ</h4>
            <ul className="text-gray-400 space-y-2">
              <li><a href="#" className="hover:text-white">Liên Hệ</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Liên Hệ</h4>
            <p className="text-gray-400">
              📧 info@webcar.com<br/>
              📞 1900 1900<br/>
              📍 Hà Nội, Việt Nam
            </p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 WebCar. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
}
