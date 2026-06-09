"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Liên Hệ Với Chúng Tôi</h1>
          <p className="text-xl text-gray-600">
            Chúng tôi luôn sẵn sàng giúp đỡ và trả lời mọi câu hỏi của bạn
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <div className="space-y-8">
              {/* Address */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-3">📍 Địa Chỉ</h3>
                <p className="text-gray-600">
                  123 Đường Hoàng Văn Thụ
                  <br />
                  Quận Ba Đình, Hà Nội
                  <br />
                  Việt Nam 100000
                </p>
              </div>

              {/* Phone */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-3">📞 Điện Thoại</h3>
                <p className="text-gray-600">
                  <a href="tel:+84912345678" className="hover:text-blue-600">
                    +84 (0)9 1234 5678
                  </a>
                  <br />
                  <span className="text-sm text-gray-500">
                    Thứ 2 - Chủ nhật, 8h - 21h
                  </span>
                </p>
              </div>

              {/* Email */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-3">📧 Email</h3>
                <p className="text-gray-600">
                  <a href="mailto:info@webcar.com" className="hover:text-blue-600">
                    info@webcar.com
                  </a>
                  <br />
                  <a href="mailto:support@webcar.com" className="hover:text-blue-600">
                    support@webcar.com
                  </a>
                </p>
              </div>

              {/* Social */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold mb-4">🔗 Mạng Xã Hội</h3>
                <div className="flex gap-4">
                  <a href="#" className="text-blue-600 hover:text-blue-700 text-2xl">
                    f
                  </a>
                  <a href="#" className="text-blue-400 hover:text-blue-500 text-2xl">
                    𝕏
                  </a>
                  <a href="#" className="text-pink-600 hover:text-pink-700 text-2xl">
                    📷
                  </a>
                  <a href="#" className="text-red-600 hover:text-red-700 text-2xl">
                    ▶️
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-6">Gửi Tin Nhắn</h2>

              {submitted && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
                  ✓ Cảm ơn bạn! Chúng tôi sẽ liên hệ lại sớm nhất.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Họ và Tên *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Nhập tên của bạn"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Nhập email của bạn"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Số Điện Thoại *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Nhập số điện thoại của bạn"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Tiêu Đề *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Nhập tiêu đề tin nhắn"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Nội Dung *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Nhập nội dung tin nhắn của bạn"
                    rows={6}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
                >
                  Gửi Tin Nhắn
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-3xl font-bold mb-8 text-center">Câu Hỏi Thường Gặp</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-2">❓ Thời gian giao hàng?</h3>
              <p className="text-gray-600">
                Thông thường 3-5 ngày làm việc sau khi xác nhận đơn hàng.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">
                ❓ Bảo hành có bao lâu?
              </h3>
              <p className="text-gray-600">
                Tất cả xe đều bảo hành 5 năm hoặc 100,000 km.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">
                ❓ Có hỗ trợ trả góp không?
              </h3>
              <p className="text-gray-600">
                Có, chúng tôi hỗ trợ trả góp với lãi suất từ 4-6% / năm.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-2">
                ❓ Làm sao để hủy đơn hàng?
              </h3>
              <p className="text-gray-600">
                Liên hệ ngay với chúng tôi, chúng tôi sẽ xử lý nhanh chóng.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
