# 🤖 DUY KHÁNH STUDIO BOT

**DUY KHÁNH STUDIO BOT** là một chatbot Zalo được phát triển bằng Node.js, dựa trên thư viện [ZCA-JS](https://github.com/RFS-ADRENO/zca-js)

> Nhóm Zalo giao lưu, hỗ trợ: [https://zalo.me/g/xwxdtp685](https://zalo.me/g/xwxdtp685)

> [!IMPORTANT]
> 🚧 **DUY KHÁNH STUDIO BOT** hiện đang trong quá trình phát triển.
> 
> Nếu bạn gặp bất kỳ sự cố, lỗi hoặc vấn đề nào trong quá trình sử dụng,  
> hãy **đóng góp** bằng cách báo lỗi hoặc gửi pull request.
>
> 💡 Chúng tôi luôn hoan nghênh mọi sự hỗ trợ từ cộng đồng!

---

## 📚 Tài liệu
📚 Xem tài liệu API tại: [https://tdung.gitbook.io/zca-js](https://tdung.gitbook.io/zca-js)

📚 Tải liệu Plugins

<details>
<summary>📁 Sự kiện mẫu</summary>

```javascript
module.exports.config = {
    name: "example", // Tên của sự kiện
    event_type: ["message"], // Loại event, có thể nhận nhiều event 1 lúc
    version: "1.0.0", // Phiên bản của sự kiện
    author: "ShinTHL09 ", // Tác giả của sự kiện
    description: "Sự kiện mẫu", // Thông tin sự kiện
    dependencies: {} // Các thư viện cần thiết (Bot sẽ tự cài khi load sự kiện)
};

module.exports.onLoad =  async function({ api, Users, Threads }) {
  console.log("Sự kiện example đã được load");
}

// Bot nhại tin nhắn
module.exports.run = async function({ api, event, eventType, Users, Threads, replyData }) {
    const { threaId, type, data } = event;
    const msg = data.content;
    return api.sendMessage(msg, threaId, type);
};

// Bot nhại tin nhắn có reply
module.exports.run = async function({ api, event, eventType, Users, Threads, replyData }) {
    const { threaId, type, data } = event;
    const msg = data.content;
    return api.sendMessage({ msg, quote: replyData }, threaId, type);
};
```

</details>

<details>
<summary>📁 Lệnh mẫu mẫu</summary>

```javascript
module.exports.config = {
  name: 'example', // Tên của lệnh
  version: '1.0.0', // Phiên bản của lệnh
  role: 0, // Quyền hạn 0: thành viên, 1: support bot, 2: admin bot
  author: 'ShinTHL09', // Tác giả của lệnh
  description: 'Lệnh mẫu', // Thông tin lệnh
  category: 'Tiện ích', // Mục của lệnh
  usage: 'restart', // Cách dùng lệnh
  cooldowns: 2, // Thời gian hồi lệnh
  dependencies: {} // Các thư viện cần thiết (Bot sẽ tự cài khi load lệnh)
};

module.exports.onLoad = async ({ api, Users, Threads }) => {
  console.log("Lệnh example đã được load")
}

module.exports.handleEvent = async ({ api, event, eventType, Users, Threads, replyData }) => {
  console.log("đã có event xảy ra");
}

// lệnh mẫu
module.exports.run = async ({ args, event, api, Users, Thread }) => {
  const { threadId, type } = event;

  return api.sendMessage("Đây là lệnh mẫu", threadId, type);

};

// lệnh mẫu có reply tin nhắn
module.exports.run = async ({ args, event, api, Users, Thread }) => {
  const { threadId, type } = event;

  return api.sendMessage({ msg: "Đây là lệnh mẫu", quote: replyData }, threadId, type);

};
```

</details>

<details>
<summary>📁 Các hàm để xử lí media</summary>

```js
const { processVideo, processAudio } = require("../../utils/index");

processVideo(videoPath, threadId, type); // Xử lí video
processAudio(audioPath, threadId, type); // Xử lí audio

```
</details>


<details>
<summary>📁 Các biến global</summary>

```js
global.client.config // Config bot
global.client.config.prefix // Prefix hiện tại

global.client.commands // Tất cả command
global.client.commands.get("example").config.author // lấy author của lệnh example

global.client.events // Tất cả event
global.client.events.get("example").config.author // lấy author của lệnh example

global.users.admin[0] // ID admin đầu tiên
global.users.support[0] // ID support đầu tiên
```

</details>


<details>
<summary>📁 Các hàm để cập nhật config</summary>

```js
const { updateConfigArray, updateConfigValue, reloadConfig } = require("../../utils/index");

updateConfigArray(key, newArray); // Sửa array trong config
// Example: updateConfigArray("admin_bot", ["1", "2"])

updateConfigValue(key, newValue); // Sửa giá trị trong config
// Example: updateConfigValue("prefix", "!")

reloadConfig();
// Reload lại file config
```
</details>


🗃️ Database (Users & Threads)

<details>
<summary>🧵 Threads</summary>

```js
await Thread.getData("id_box"); // Lấy dữ liệu
await Thread.setData("id_box", data_json); // Lưu dữ liệu
await Thread.getAll(); // Lấy tất cả dữ liệu

// Ví dụ
const databox = (await Thread.getData("id_box")).data;
databox.prefix = "!";
await Thread.setData("id_box", databox);
```
</details>

<details>
<summary>👤 Users</summary>

```js
await Users.getData("user_id"); // Lấy dữ liệu
await Users.setData("user_id", data_json); // Lưu dữ liệu
await Users.getAll(); // Lấy tất cả dữ liệu

// Ví dụ
const datauser = (await Users.getData("user_id")).data;
datauser.money = 1000;
await Users.setData("user_id", datauser);
```
</details>

---

## 🚀 Cài đặt

### 🔧 Yêu cầu

- **Node.js** phiên bản **v20 trở lên**
- **FFmpeg + FFprobe** (Termux: `pkg install ffmpeg`; máy tính: cài FFmpeg và thêm vào PATH)

- **Khi sử dụng hệ điều hành Windowns bạn cần phải cài các font trong plugins/cache/... để có font chữ cho canvas**

### 📦 Cài đặt Bot

```bash
git clone -b duy-khanh-fun-upgrades https://github.com/Khanhcute111/DuyKhanh_zalo.git
cd DuyKhanh_zalo
pkg install ffmpeg -y # chỉ dùng trên Termux
npm install
npm run check # kiểm tra cú pháp JavaScript
```

---

## 🔐 Đăng nhập Bot

### ✅ Cách 1: Đăng nhập bằng **QR Code**

1. Chạy bot bằng lệnh:
   ```bash
   npm start
   ```
2. Mở file `qr.png` được tạo trong thư mục bot và quét mã bằng ứng dụng Zalo
3. Sau khi đăng nhập thành công, bot sẽ tự động lưu **cookie** cho những lần đăng nhập tiếp theo

📘 Xem tài liệu chi tiết tại:  
👉 [https://tdung.gitbook.io/zca-js/dang-nhap/dang-nhap-voi-qrcode](https://tdung.gitbook.io/zca-js/dang-nhap/dang-nhap-voi-qrcode)

### ✅ Cách 2: Đăng nhập bằng **Cookie**

1. Tạo file `account.json` với nội dung:

   ```json
   {
     "imei": "Imei_Cua_Ban",
     "userAgent": "userAgent_Cua_Ban",
     "cookie": "cookie.json"
   }
   ```

2. Thay thế các giá trị `imei`, `userAgent`

3. Tạo file `cookie.json` và dán nội dung cookie Zalo vào
4. Chạy bot bằng lệnh:
   ```bash
   npm start
   ```

📘 Có thể dùng công cụ ZaloDataExtractor để lấy `imei` `userAgent` `cookie`:
👉 [https://github.com/JustKemForFun/ZaloDataExtractor/](https://github.com/JustKemForFun/ZaloDataExtractor/)

📘 Xem hướng dẫn chi tiết cách lấy cookie tại:  
👉 [https://tdung.gitbook.io/zca-js/dang-nhap/dang-nhap-voi-cookie](https://tdung.gitbook.io/zca-js/dang-nhap/dang-nhap-voi-cookie)

---

## 🎮 Lệnh giải trí bổ sung

Lệnh `vui` được bổ sung trong nhánh Duy Khánh:

- `/vui menu`: xem hướng dẫn.
- `/vui tungxu`: tung đồng xu.
- `/vui xucxac`: gieo hai xúc xắc.
- `/vui 8ball <câu hỏi>`: trả lời ngẫu nhiên kiểu quả cầu tiên tri.
- `/vui rate <nội dung>`: chấm điểm vui.
- `/vui chon A | B | C`: chọn ngẫu nhiên một phương án.
- `/vui thatthach`: tạo câu hỏi sự thật hoặc thử thách.

Các trò chơi chạy nội bộ, không cần API key hoặc cài thêm package. Kết quả chỉ mang tính giải trí.

---

## 🗳️ Sticker và bình chọn nhóm

- `/sticker <từ khóa>`: tìm sticker trong thư viện Zalo và gửi sticker đầu tiên tìm được. Ví dụ: `/sticker mèo`.
- `/poll tao Câu hỏi | Lựa chọn A | Lựa chọn B`: tạo bình chọn gốc của Zalo trong nhóm; bí danh là `/vote`. Thành viên bấm chọn trực tiếp trên bình chọn. Cuộc bình chọn tự hết hạn sau 24 giờ.

Lưu ý: lệnh sticker tìm và gửi sticker có sẵn của Zalo, chưa phải chức năng biến ảnh bất kỳ thành sticker tùy chỉnh.

## 🤝 Tương tác nhóm nâng cao

- `/tuongtac status`: xem trạng thái tương tác tự động của nhóm.
- `/tuongtac camxuc on`: bật thả cảm xúc ngẫu nhiên có giới hạn (tối đa khoảng một lần mỗi 20 giây và chỉ áp dụng ngẫu nhiên).
- `/tuongtac camxuc off`: tắt thả cảm xúc tự động.
- `/tuongtac traloi on`: bật trả lời vui khi thành viên tag bot.
- `/tuongtac traloi off`: tắt trả lời khi tag bot.

Hai tính năng tương tác trên mặc định tắt và chỉ Support/Admin Bot mới được đổi cấu hình. Thông báo thành viên vào/rời nhóm và thông báo cập nhật nhóm vẫn do các event module hiện có xử lý.

## 👑 Quyền quản trị

Tài khoản Zalo dùng để đăng nhập bot được tự cấp quyền Admin Bot sau khi đăng nhập thành công. Không cần điền UID chủ bot vào `config.yml`; các Admin Bot và Support Bot khác có thể thêm bằng lệnh `admin add` và `admin sp`. Chủ bot không thể tự gỡ quyền Admin Bot của tài khoản đang chạy.

## 🛠️ Sửa lỗi nền tảng
- Bỏ binary `ffmpeg-static`/`get-video-info` không tương thích Android; dùng `ffmpeg` và `ffprobe` cài ở hệ điều hành.

- Chuẩn hóa UID người gửi khi kiểm tra quyền Admin/Support, tránh lỗi so sánh chuỗi và số.
- Chờ lệnh bất đồng bộ hoàn tất để bắt lỗi đúng và không bỏ rơi tác vụ.
- Chờ event plugin hoàn tất khi xử lý tin nhắn, thu hồi, reaction và sự kiện nhóm.
- Sửa kiểm tra quyền trưởng/phó nhóm trong Anti Link và Anti Spam.

## 📄 Giấy phép

Phát hành theo giấy phép **MIT License**

---
