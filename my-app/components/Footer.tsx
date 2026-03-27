export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 mt-12">
      <div className="container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Logo + liên hệ */}
        <div>
          <div className="text-blue-500 font-bold text-2xl mb-4">beFood</div>
          <p className="text-sm">Hotline: 1900 1234</p>
          <p className="text-sm">Email: support@befood.vn</p>
          <div className="flex gap-3 mt-3">
            <a href="#" className="text-blue-600">
              Facebook
            </a>
            <a href="#" className="text-pink-500">
              Instagram
            </a>
            <a href="#" className="text-red-500">
              YouTube
            </a>
          </div>
        </div>

        {/* Liên kết nhanh */}
        <div>
          <h3 className="font-semibold mb-3">Về beFood</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#">Tin tức</a>
            </li>
            <li>
              <a href="#">Đăng ký làm nhà hàng</a>
            </li>
            <li>
              <a href="#">Trở thành tài xế beFood</a>
            </li>
            <li>
              <a href="#">Câu hỏi thường gặp</a>
            </li>
          </ul>
        </div>

        {/* QR code tải app */}
        <div>
          <h3 className="font-semibold mb-3">Tải ứng dụng</h3>
          <img
            src="/images/qr-app.png"
            alt="QR tải ứng dụng beFood"
            className="w-32 h-32"
          />
          <p className="text-xs mt-2">Quét mã để tải ứng dụng</p>
        </div>

        {/* Thông tin công ty */}
        <div>
          <h3 className="font-semibold mb-3">Công ty</h3>
          <p className="text-xs">
            CÔNG TY CỔ PHẦN BE GROUP
            <br />
            Giấy chứng nhận ĐKDN: 0108269207
            <br />
            Địa chỉ: Tầng 16, Tòa Nhà Sai Gon Tower, 29 Lê Duẩn, TP.HCM
            <br />
            Đại diện: Bà Vũ Hoàng Yến - Tổng Giám Đốc
          </p>
        </div>
      </div>

      {/* Dòng cuối */}
      <div className="bg-gray-200 text-center py-4 text-xs">
        © 2026 beFood. Đã thông báo Bộ Công Thương.
      </div>
    </footer>
  );
}
