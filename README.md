# 🏋️ Ngân Giang Gym Coach — Website tư vấn tập gym

Website tĩnh (HTML/CSS/JS thuần, không cần build) — tư vấn tập gym cá nhân hóa cho cả Nam và Nữ.

**Live demo:** https://gym.ngangiang.net

---

## ✨ Tính năng

### 🧮 6 bộ công cụ tính chỉ số
- **BMR / TDEE** theo công thức Mifflin-St Jeor, đề xuất calo theo mục tiêu (cut / maintain / bulk)
- **BMI** + phân loại + cân nặng lý tưởng (Devine)
- **Macro** — đạm (g/kg), béo (%), carb tự động, kèm biểu đồ phân bổ
- **1RM** ước lượng bằng công thức Epley + bảng working sets 60-95% 1RM
- **Body Fat %** theo phương pháp Hải quân Mỹ (US Navy) → LBM / khối mỡ
- **Lượng nước** theo cân nặng, số giờ tập và khí hậu

### 📅 12 giáo án tập luyện
- **Nam / Nữ** × **Beginner / Intermediate / Advanced** × **Muscle / Fat-loss / Strength**
- Chia theo **nhóm cơ & pattern chuyển động** — không phụ thuộc máy cụ thể
- Ví dụ: Full Body, PPL, Upper/Lower, Bro Split, 5/3/1, StrongLifts 5×5, Glute-focused

### 📊 Volume landmarks
- Số working-set tối ưu/tuần cho 10 nhóm cơ chính (theo RP Strength)
- Tự động chia theo 3-6 buổi/tuần
- Nguyên tắc progressive overload & deload

### 💪 Thư viện bài tập theo nhóm cơ
- 8 nhóm cơ × nhiều pattern (compound / isolation / vertical / horizontal...)
- Liệt kê biến thể thường có ở phòng gym — barbell, dumbbell, cable, máy

### 🥗 Hướng dẫn dinh dưỡng
- Nguồn đạm, carb, chất béo chất lượng
- Thời điểm ăn trước/sau tập
- Thực phẩm bổ sung (whey, creatine…) và thứ nên tránh

### 📈 Progress Tracker (lưu trên trình duyệt)
- Biểu đồ cân nặng theo thời gian (vẽ bằng Canvas)
- Nhật ký PR (Personal Record)
- Mục tiêu tuần có checkbox

### 💡 Mẹo & Nguyên tắc vàng
- Giảm mỡ / tăng cơ / kỹ thuật / an toàn / tâm lý / sai lầm thường gặp

---

## 🚀 Deploy lên GitHub Pages + Cloudflare

### Bước 1 — Đẩy code lên GitHub

```bash
cd C:\Tools\code\gym
git init
git add .
git commit -m "feat: initial gym coaching site"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<REPO>.git
git push -u origin main
```

### Bước 2 — Bật GitHub Pages

1. Vào **Settings → Pages** của repository.
2. Source: chọn branch `main`, folder `/ (root)`.
3. Custom domain: nhập `gym.ngangiang.net` (file `CNAME` đã sẵn trong repo).
4. Tick **Enforce HTTPS** (chờ sau khi DNS đã trỏ xong).
5. Site sẽ live tại `https://<USERNAME>.github.io/<REPO>` và domain tùy chỉnh.

### Bước 3 — Cấu hình Cloudflare DNS

Đăng nhập Cloudflare → chọn zone `ngangiang.net` → **DNS → Records → Add record**:

| Type  | Name | Content                    | Proxy status    | TTL  |
|-------|------|----------------------------|-----------------|------|
| CNAME | gym  | `<USERNAME>.github.io`     | ✅ Proxied (orange cloud) | Auto |

Nếu tên miền `ngangiang.net` đang trỏ apex sang máy chủ khác thì không ảnh hưởng — chỉ cần subdomain `gym`.

### Bước 4 — SSL/TLS trên Cloudflare

- **SSL/TLS → Overview** → chọn mode **Full** (không dùng Flexible để tránh lỗi redirect loop với GitHub Pages).
- **Edge Certificates** → bật **Always Use HTTPS**.

### Bước 5 — Kiểm tra

Sau 5-30 phút:

```bash
# Kiểm tra DNS đã phân giải chưa
nslookup gym.ngangiang.net

# Truy cập
https://gym.ngangiang.net
```

Nếu GitHub Pages báo "Domain's DNS record could not be retrieved" — đợi thêm vài phút rồi bấm **Check again** trong Settings → Pages.

---

## 🗂️ Cấu trúc thư mục

```
gym/
├── index.html        # Trang chính (SPA với tabs & sections)
├── CNAME             # Domain tùy chỉnh cho GitHub Pages
├── .nojekyll         # Tắt Jekyll, serve file tĩnh nguyên vẹn
├── css/
│   └── style.css
├── js/
│   ├── data.js          # Dữ liệu giáo án, volume, thư viện bài tập
│   ├── calculators.js   # TDEE, BMI, Macro, 1RM, Body Fat, Water
│   ├── workout.js       # Render lịch tập / volume / bài tập
│   ├── tracker.js       # Theo dõi cân nặng + PR + mục tiêu
│   └── app.js           # Tabs, hamburger, bootstrap
└── README.md
```

Không cần `npm`, không cần bundler. Mở trực tiếp `index.html` để xem local, hoặc chạy:

```bash
npx serve .
# hoặc
python -m http.server 8080
```

---

## ⚠️ Miễn trừ trách nhiệm

Nội dung mang tính tham khảo, tổng hợp từ các nguồn khoa học thể thao phổ biến (Mifflin-St Jeor, US Navy body fat, RP Strength volume landmarks, Epley 1RM). **Không thay thế cho tư vấn của bác sĩ, HLV cá nhân hoặc chuyên gia dinh dưỡng**. Tham khảo ý kiến chuyên gia nếu bạn có bệnh nền, chấn thương hoặc đang mang thai.

---

## 📄 License

MIT — dùng thoải mái, ghi credit nếu tái sử dụng thiết kế.
