export interface Car {
  id: number;
  name: string;
  brand: string;
  year: number;
  price: number;
  color: string;
  transmission: string;
  fuel: string;
  mileage: number;
  description: string;
  features: string[];
  image: string;
}

export const cars: Car[] = [
  {
    id: 1,
    name: "Toyota Camry 2024",
    brand: "Toyota",
    year: 2024,
    price: 750000000,
    color: "Bạc",
    transmission: "Tự động",
    fuel: "Xăng",
    mileage: 0,
    description: "Xe sedan hạng D cao cấp, động cơ mạnh mẽ, an toàn và tiết kiệm xăng",
    features: [
      "Cảm biến va chạm phía trước & phía sau",
      "Hệ thống hỗ trợ phanh khẩn cấp",
      "Ghế da chỉnh điện",
      "Điều hòa hai vùng độc lập",
      "Hệ thống âm thanh Premium",
      "Camera 360 độ"
    ],
    image: "/cars/car1.jpg"
  },
  {
    id: 2,
    name: "Honda CR-V 2024",
    brand: "Honda",
    year: 2024,
    price: 1050000000,
    color: "Đen",
    transmission: "Tự động",
    fuel: "Xăng",
    mileage: 0,
    description: "SUV 7 chỗ, rộng rãi, thoải mái, phù hợp cho gia đình",
    features: [
      "3 hàng ghế, chứa được 7 người",
      "Cầm lái mềm mại",
      "Hệ thống treo thoải mái",
      "Tầm nhìn tốt",
      "Khoang hành lý rộng",
      "Cửa cốp điện"
    ],
    image: "/cars/car2.jpg"
  },
  {
    id: 3,
    name: "Hyundai Elantra 2023",
    brand: "Hyundai",
    year: 2023,
    price: 550000000,
    color: "Trắng",
    transmission: "Tự động",
    fuel: "Xăng",
    mileage: 15000,
    description: "Xe sedan hiệu năng cao, thiết kế hiện đại, giá cả hợp lý",
    features: [
      "Thiết kế hiện đại",
      "Động cơ tiết kiệm xăng",
      "Nội thất rộng rãi",
      "Hệ thống giải trí thông minh",
      "An toàn 5 sao ASEAN NCAP",
      "Bảo hành 5 năm"
    ],
    image: "/cars/car3.jpg"
  },
  {
    id: 4,
    name: "BMW X5 2023",
    brand: "BMW",
    year: 2023,
    price: 2500000000,
    color: "Xám",
    transmission: "Tự động",
    fuel: "Xăng",
    mileage: 8000,
    description: "SUV hạng sang, công suất mạnh, nội thất cao cấp",
    features: [
      "Động cơ V8 4.4L",
      "Hẫng ghế da nappa cao cấp",
      "Tính năng Panoramic Sunroof",
      "Hệ thống âm thanh Harman Kardon",
      "Apple CarPlay/Android Auto",
      "Vô-lăng chỉnh điện"
    ],
    image: "/cars/car4.jpg"
  },
  {
    id: 5,
    name: "Mazda CX-5 2024",
    brand: "Mazda",
    year: 2024,
    price: 920000000,
    color: "Đỏ",
    transmission: "Tự động",
    fuel: "Xăng",
    mileage: 0,
    description: "SUV cỡ trung với thiết kế thể thao, xử lý tốt",
    features: [
      "Thiết kế thể thao",
      "Hệ dẫn động AWD tùy chọn",
      "Nội thất hiện đại",
      "Hệ thống điều hòa thông minh",
      "Ghế Da Brembo",
      "Cảm biến hỗ trợ đỗ xe"
    ],
    image: "/cars/car5.jpg"
  },
  {
    id: 6,
    name: "Kia Sorento 2023",
    brand: "Kia",
    year: 2023,
    price: 850000000,
    color: "Nâu",
    transmission: "Tự động",
    fuel: "Xăng",
    mileage: 12000,
    description: "SUV 7 chỗ, tính năng an toàn hiện đại, giá tốt",
    features: [
      "Xe 7 chỗ",
      "Hệ thống ADAS",
      "Tính năng thông gió ghế",
      "Phanh tay điện tử",
      "Hệ thống điều hòa độc lập",
      "Bảo hành 7 năm"
    ],
    image: "/cars/car6.jpg"
  },
  {
    id: 7,
    name: "Tesla Model 3 2024",
    brand: "Tesla",
    year: 2024,
    price: 1300000000,
    color: "Trắng",
    transmission: "Tự động",
    fuel: "Điện",
    mileage: 0,
    description: "Sedan điện hiệu suất cao, công nghệ Autopilot và nội thất tối giản",
    features: [
      "Tự động lái hỗ trợ Autopilot",
      "Khả năng tăng tốc 0-100km/h nhanh",
      "Sạc nhanh Supercharger",
      "Cửa nóc panorama",
      "Màn hình cảm ứng trung tâm",
      "Phần mềm cập nhật qua mạng"
    ],
    image: "/cars/car7.jpg"
  },
  {
    id: 8,
    name: "Ford Ranger 2023",
    brand: "Ford",
    year: 2023,
    price: 820000000,
    color: "Xanh dương",
    transmission: "Số tự động",
    fuel: "Xăng",
    mileage: 5000,
    description: "Bán tải mạnh mẽ, bền bỉ, phù hợp đi địa hình và công trình",
    features: [
      "Khung gầm cứng cáp",
      "Hệ thống hỗ trợ địa hình TMS",
      "Camera 360 độ",
      "Ghế chỉnh điện",
      "Khay kéo hàng lớn",
      "Hệ thống giải trí SYNC"
    ],
    image: "/cars/car8.jpg"
  },
  {
    id: 9,
    name: "Mercedes-Benz C-Class 2023",
    brand: "Mercedes-Benz",
    year: 2023,
    price: 2100000000,
    color: "Đen",
    transmission: "Tự động",
    fuel: "Xăng",
    mileage: 6000,
    description: "Sedan hạng sang với nội thất cao cấp và công nghệ tiện nghi",
    features: [
      "Nội thất da Nappa",
      "Hệ thống đèn viền nội thất",
      "Hệ thống giải trí MBUX",
      "Hỗ trợ giữ làn",
      "Ghế massage",
      "Cửa sổ trời"
    ],
    image: "/cars/car9.jpg"
  },
  {
    id: 10,
    name: "Lexus RX 2024",
    brand: "Lexus",
    year: 2024,
    price: 2500000000,
    color: "Bạc",
    transmission: "Tự động",
    fuel: "Hybrid",
    mileage: 0,
    description: "SUV hybrid sang trọng, tiết kiệm nhiên liệu với trải nghiệm êm ái",
    features: [
      "Động cơ hybrid mạnh mẽ",
      "Hệ dẫn động AWD",
      "Ghế êm ái với chức năng sưởi",
      "Hệ thống an toàn Lexus Safety System+",
      "Cửa mở rảnh tay",
      "Màn hình giải trí lớn"
    ],
    image: "/cars/car10.jpg"
  },
  {
    id: 11,
    name: "Audi A4 2023",
    brand: "Audi",
    year: 2023,
    price: 1800000000,
    color: "Xám",
    transmission: "Tự động",
    fuel: "Xăng",
    mileage: 9000,
    description: "Sedan thể thao, thiết kế châu Âu, hệ thống quattro toàn thời gian",
    features: [
      "Hệ dẫn động quattro",
      "Màn hình kỹ thuật số Virtual Cockpit",
      "Hệ thống âm thanh Bang & Olufsen",
      "Đèn LED Matrix",
      "Ghế chỉnh điện",
      "Hỗ trợ đỗ xe tự động"
    ],
    image: "/cars/car11.jpg"
  },
  {
    id: 12,
    name: "Nissan Terra 2023",
    brand: "Nissan",
    year: 2023,
    price: 980000000,
    color: "Đỏ",
    transmission: "Tự động",
    fuel: "Xăng",
    mileage: 15000,
    description: "SUV 7 chỗ chắc chắn, khả năng vượt địa hình tốt, giá ưu đãi",
    features: [
      "Phân bố lực 4x4",
      "Hệ thống an toàn Nissan Safety Shield",
      "Khoang nội thất linh hoạt",
      "Hệ thống giải trí màn hình cảm ứng",
      "Cảm biến đỗ xe trước/sau",
      "Cửa lên xuống điện"
    ],
    image: "/cars/car12.jpg"
  },
  {
    id: 13,
    name: "Porsche Cayenne 2023",
    brand: "Porsche",
    year: 2023,
    price: 4200000000,
    color: "Xanh lá",
    transmission: "Tự động",
    fuel: "Xăng",
    mileage: 4000,
    description: "SUV hiệu suất cao sang trọng, vận hành mạnh mẽ và linh hoạt",
    features: [
      "Động cơ V6 tăng áp",
      "Hệ thống treo khí nén",
      "Hệ thống phanh hiệu suất cao",
      "Ghế thể thao chỉnh điện",
      "Hệ thống giải trí cao cấp",
      "Cảnh báo lệch làn"
    ],
    image: "/cars/car13.jpg"
  },
  {
    id: 14,
    name: "Mitsubishi Pajero Sport 2023",
    brand: "Mitsubishi",
    year: 2023,
    price: 990000000,
    color: "Trắng",
    transmission: "Tự động",
    fuel: "Xăng",
    mileage: 10000,
    description: "SUV đô thị/địa hình đa dụng, phù hợp gia đình và du lịch",
    features: [
      "Khung gầm Super Select 4WD",
      "Tự động gài cầu",
      "Hệ thống giảm xóc thông minh",
      "Nội thất 7 chỗ",
      "Cửa cốp điện tiện lợi",
      "Hệ thống giải trí hiện đại"
    ],
    image: "/cars/car14.jpg"
  }
];
