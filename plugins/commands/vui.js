module.exports.config = {
  name: "vui",
  aliases: ["fun", "giaitri"],
  version: "1.0.0",
  role: 0,
  author: "DUY KHÁNH STUDIO",
  description: "Bộ trò chơi nhanh: tung xu, xúc xắc, bói vui, chấm điểm và chọn ngẫu nhiên",
  category: "Giải trí",
  usage: "vui menu | tungxu | xucxac | 8ball <câu hỏi> | rate <nội dung> | chon <A> | <B> | thatthach",
  cooldowns: 2,
  dependencies: {}
};

const pick = (items) => items[Math.floor(Math.random() * items.length)];
const clampText = (value, max = 300) => String(value || "").trim().slice(0, max);

module.exports.run = async function ({ api, event, args }) {
  const { threadId, type } = event;
  const action = String(args[0] || "menu").toLowerCase();
  const input = args.slice(1).join(" ").trim();

  const menu = [
    "🎮 BỘ TRÒ CHƠI DUY KHÁNH",
    "",
    "• vui tungxu — Tung đồng xu",
    "• vui xucxac — Gieo 2 xúc xắc",
    "• vui 8ball <câu hỏi> — Quả cầu tiên tri vui",
    "• vui rate <nội dung> — Chấm điểm ngẫu nhiên",
    "• vui chon A | B | C — Bot chọn hộ",
    "• vui thatthach — Sự thật hay thử thách",
    "",
    "Lưu ý: các kết quả chỉ để giải trí."
  ].join("\n");

  if (["menu", "help", "list"].includes(action)) {
    return api.sendMessage(menu, threadId, type);
  }

  if (["tungxu", "coin", "xu"].includes(action)) {
    return api.sendMessage("🪙 Đồng xu đã tung...\nKết quả: " + pick(["🔵 MẶT NGỬA", "🟡 MẶT SẤP"]), threadId, type);
  }

  if (["xucxac", "dice", "xucxac"].includes(action)) {
    const a = 1 + Math.floor(Math.random() * 6);
    const b = 1 + Math.floor(Math.random() * 6);
    return api.sendMessage("🎲 KẾT QUẢ XÚC XẮC\nViên 1: " + a + "\nViên 2: " + b + "\nTổng điểm: " + (a + b), threadId, type);
  }

  if (["8ball", "bói", "boi"].includes(action)) {
    if (!input) return api.sendMessage("Hãy nhập câu hỏi. Ví dụ: vui 8ball hôm nay có may mắn không?", threadId, type);
    return api.sendMessage("🎱 CÂU HỎI: " + clampText(input, 220) + "\n🔮 " + pick([
      "Chắc chắn là có!", "Khả năng cao đó!", "Tín hiệu khá tốt.", "Có thể, cứ thử xem!",
      "Chưa thể kết luận.", "Hỏi lại sau nhé!", "Hôm nay chưa phải lúc.", "Đừng kỳ vọng quá nha!"
    ]), threadId, type);
  }

  if (["rate", "chamdiem", "diem"].includes(action)) {
    if (!input) return api.sendMessage("Nhập nội dung cần chấm. Ví dụ: vui rate độ đẹp trai", threadId, type);
    const score = Math.floor(Math.random() * 101);
    return api.sendMessage("📊 ĐÁNH GIÁ VUI\n" + clampText(input, 220) + "\nĐiểm số: " + score + "/100\n" + (score >= 80 ? "Đỉnh nóc!" : score >= 50 ? "Cũng ổn áp!" : "Cần nâng cấp thêm rồi!"), threadId, type);
  }

  if (["chon", "choose", "pick"].includes(action)) {
    const choices = input.split("|").map(s => s.trim()).filter(Boolean).slice(0, 20);
    if (choices.length < 2) return api.sendMessage("Cần ít nhất 2 lựa chọn. Ví dụ: vui chon Trà sữa | Cà phê | Nước ép", threadId, type);
    return api.sendMessage("🤔 Bot đã suy nghĩ...\n🎯 Kết quả: " + pick(choices), threadId, type);
  }

  if (["thatthach", "truthordare", "truth"].includes(action)) {
    const truth = [
      "Lần gần nhất bạn nói dối là khi nào?",
      "Điều gì khiến bạn ngại nhất?",
      "Bạn đang thầm thích ai không?",
      "Kỷ niệm xấu hổ nhất của bạn là gì?",
      "Bạn muốn thay đổi điều gì ở bản thân?"
    ];
    const dare = [
      "Gửi một lời khen chân thành cho người gần nhất.",
      "Đổi biệt danh trong nhóm thành một cái tên hài hước trong 10 phút.",
      "Nhắn một câu chúc vui vẻ cho cả nhóm.",
      "Gửi 3 emoji mô tả tâm trạng hiện tại.",
      "Kể một câu chuyện cười trong nhóm."
    ];
    const isTruth = Math.random() < 0.5;
    return api.sendMessage((isTruth ? "🧠 SỰ THẬT\n" : "🔥 THỬ THÁCH\n") + pick(isTruth ? truth : dare), threadId, type);
  }

  return api.sendMessage("Không tìm thấy trò chơi này. Gõ 'vui menu' để xem danh sách.", threadId, type);
};
