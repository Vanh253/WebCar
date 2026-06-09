"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/app/components/AdminContext";

interface Car {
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

const initialForm = {
  name: "",
  brand: "",
  year: new Date().getFullYear(),
  price: 0,
  color: "",
  transmission: "",
  fuel: "",
  mileage: 0,
  description: "",
  features: "",
  image: "",
};

export default function AdminProducts() {
  const router = useRouter();
  const { isAdmin } = useAdmin();
  const [products, setProducts] = useState<Car[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string>("");

  // State cho upload ảnh
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");

  useEffect(() => {
    if (!isAdmin) {
      router.push("/admin/login");
    }
  }, [isAdmin, router]);

  useEffect(() => {
    if (isAdmin) {
      loadProducts();
    }
  }, [isAdmin]);

  const loadProducts = async () => {
    setLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/products");
      if (!res.ok) throw new Error("Không thể tải sản phẩm từ API");
      const data: Car[] = await res.json();
      setProducts(data);
    } catch (error) {
      console.warn("Lỗi tải sản phẩm", error);
      setMessage("Không thể tải sản phẩm từ SQL.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData(initialForm);
    setEditingId(null);
    setShowForm(false);
    setImageFile(null);
    setImagePreview("");
  };

  // Khi chọn file
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate ở client
    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      setMessage("Chỉ chấp nhận JPG, PNG, WEBP");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessage("File quá lớn (tối đa 5MB)");
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setMessage("");
  };

  // Upload file lên server, trả về URL
  const uploadImage = async (file: File): Promise<string> => {
    const fd = new FormData();
    fd.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: fd,
    });

    if (!res.ok) {
      const err = await res.json().catch(() => null);
      throw new Error(err?.error || "Upload ảnh thất bại");
    }

    const data = await res.json();
    return data.url;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      // 1) Upload ảnh trước nếu có chọn file mới
      let imageUrl = formData.image;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      // 2) Validate đã có ảnh chưa
      if (!imageUrl) {
        setMessage("Vui lòng chọn ảnh sản phẩm");
        setSaving(false);
        return;
      }

      // 3) Gửi data sản phẩm
      const carData = {
        ...formData,
        image: imageUrl,
        features: formData.features
          .split(",")
          .map((f) => f.trim())
          .filter((f) => f),
        price: Number(formData.price),
        year: Number(formData.year),
        mileage: Number(formData.mileage),
      };

      const url = editingId ? `/api/products/${editingId}` : "/api/products";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(carData),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.error || "Lỗi khi lưu sản phẩm");
      }

      await loadProducts();
      setMessage(
        editingId
          ? "Cập nhật sản phẩm thành công."
          : "Thêm sản phẩm vào SQL thành công."
      );
      resetForm();
    } catch (error: any) {
      console.error("Product save failed", error);
      setMessage(error.message || "Lưu sản phẩm thất bại.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (car: Car) => {
    setFormData({
      ...car,
      features: car.features.join(", "),
    });
    setEditingId(car.id);
    setShowForm(true);
    setMessage("");
    setImageFile(null);
    setImagePreview(car.image); // show ảnh hiện có
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Bạn có chắc chắn muốn xóa sản phẩm này không?")) return;
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.error || "Lỗi khi xóa sản phẩm");
      }
      await loadProducts();
      setMessage("Xóa sản phẩm thành công.");
    } catch (error) {
      console.error("Delete failed", error);
      setMessage("Xóa sản phẩm thất bại.");
    } finally {
      setLoading(false);
    }
  };

  const handleSeed = async () => {
    if (!confirm("Seed sản phẩm mẫu vào SQL? Sản phẩm trùng sẽ không bị thêm lại."))
      return;
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/products/seed");
      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        throw new Error(errorData?.error || "Lỗi khi seed dữ liệu");
      }
      const data = await res.json();
      await loadProducts();
      setMessage(`Đã seed ${data.inserted || 0} sản phẩm vào SQL.`);
    } catch (error) {
      console.error("Seed failed", error);
      setMessage("Seed dữ liệu thất bại.");
    } finally {
      setLoading(false);
    }
  };

  if (!isAdmin) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold">Quản Lý Sản Phẩm</h2>
          <p className="text-sm text-gray-600">
            Sản phẩm đang được lưu trực tiếp trong SQL Server.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => {
              if (showForm) resetForm();
              else setShowForm(true);
            }}
            className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded text-white font-medium"
          >
            {showForm ? "Hủy" : "➕ Thêm Sản Phẩm"}
          </button>
          <button
            onClick={handleSeed}
            className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded text-white font-medium"
          >
            Seed sản phẩm mẫu
          </button>
        </div>
      </div>

      {message && (
        <div className="mb-6 rounded-lg bg-blue-50 border border-blue-200 px-4 py-3 text-blue-700">
          {message}
        </div>
      )}

      {showForm && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-6">
            {editingId ? "Sửa Sản Phẩm" : "Thêm Sản Phẩm Mới"}
          </h2>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <input
              type="text"
              placeholder="Tên xe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="text"
              placeholder="Hãng"
              value={formData.brand}
              onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="number"
              placeholder="Năm"
              value={formData.year}
              onChange={(e) =>
                setFormData({ ...formData, year: Number(e.target.value) })
              }
              className="border rounded px-3 py-2"
            />
            <input
              type="number"
              placeholder="Giá"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: Number(e.target.value) })
              }
              className="border rounded px-3 py-2"
              required
            />
            <input
              type="text"
              placeholder="Màu sắc"
              value={formData.color}
              onChange={(e) =>
                setFormData({ ...formData, color: e.target.value })
              }
              className="border rounded px-3 py-2"
            />
            <input
              type="text"
              placeholder="Hộp số"
              value={formData.transmission}
              onChange={(e) =>
                setFormData({ ...formData, transmission: e.target.value })
              }
              className="border rounded px-3 py-2"
            />
            <input
              type="text"
              placeholder="Nhiên liệu"
              value={formData.fuel}
              onChange={(e) =>
                setFormData({ ...formData, fuel: e.target.value })
              }
              className="border rounded px-3 py-2"
            />
            <input
              type="number"
              placeholder="Số KM"
              value={formData.mileage}
              onChange={(e) =>
                setFormData({ ...formData, mileage: Number(e.target.value) })
              }
              className="border rounded px-3 py-2"
            />
            <textarea
              placeholder="Mô tả"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="border rounded px-3 py-2 md:col-span-2"
            />

            {/* UPLOAD ẢNH */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ảnh sản phẩm
              </label>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="block w-full text-sm text-gray-600
                  file:mr-4 file:py-2 file:px-4
                  file:rounded file:border-0
                  file:text-sm file:font-semibold
                  file:bg-blue-50 file:text-blue-700
                  hover:file:bg-blue-100 cursor-pointer"
              />
              <p className="text-xs text-gray-500 mt-1">
                JPG, PNG hoặc WEBP. Tối đa 5MB.
              </p>

              {imagePreview && (
                <div className="mt-3">
                  <p className="text-sm text-gray-600 mb-1">Xem trước:</p>
                  <img
                    src={imagePreview}
                    alt="preview"
                    className="w-48 h-32 object-cover rounded border"
                  />
                </div>
              )}
            </div>

            <input
              type="text"
              placeholder="Tính năng (cách nhau bằng dấu phẩy)"
              value={formData.features}
              onChange={(e) =>
                setFormData({ ...formData, features: e.target.value })
              }
              className="border rounded px-3 py-2 md:col-span-2"
            />
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2 rounded md:col-span-2"
            >
              {saving ? "Đang lưu..." : editingId ? "Cập Nhật" : "Thêm"}
            </button>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center text-gray-600">
            Đang tải sản phẩm...
          </div>
        ) : products.length === 0 ? (
          <div className="col-span-full text-center text-gray-600">
            Chưa có sản phẩm nào trong SQL.
          </div>
        ) : (
          products.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold">{car.name}</h3>
                <p className="text-gray-600">
                  {car.brand} - {car.year}
                </p>
                <p className="text-lg font-semibold text-green-600 my-2">
                  {(car.price / 1000000000).toFixed(1)} Tỷ
                </p>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleEdit(car)}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded text-sm"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => handleDelete(car.id)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded text-sm"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}