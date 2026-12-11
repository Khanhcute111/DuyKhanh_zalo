module.exports.config = {
  name: "poll",
  aliases: ["vote", "binhchon"],
  version: "1.0.0",
  role: 0,
  author: "DUY KHÁNH STUDIO",
  description: "Tạo bình chọn gốc của Zalo ngay trong nhóm",
  category: "Nhóm",
  usage: "poll tao Câu hỏi | Lựa chọn 1 | Lựa chọn 2",
  cooldowns: 5,
  dependencies: {}
};

module.exports.run = async function ({ api, event, args }) {
  const { threadId, type } = event;
  const action = String(args[0] || "help").toLowerCase();

  if (["help", "menu"].includes(action)) {
    return api.sendMessage(
      "📊 BÌNH CHỌN ZALO\n" +
      "• poll tao Câu hỏi | Phương án A | Phương án B\n" +
      "• vote tao Đi chơi đâu? | Đà Lạt | Đà Nẵng | Vũng Tàu\n\n" +
      "Bot tạo cuộc bình chọn gốc của Zalo. Thành viên bấm chọn trực tiếp trên tin nhắn bình chọn.",
      threadId,
      type
    );
  }

  if (!["tao", "create", "new"].includes(action)) {
    return api.sendMessage("Không rõ thao tác. Gõ poll help để xem cách dùng.", threadId, type);
  }

  if (typeof api.createPoll !== "function") {
    return api.sendMessage("ZCA-JS hiện tại chưa hỗ trợ createPoll. Hãy cập nhật package zca-js rồi khởi động lại bot.", threadId, type);
  }

  const raw = args.slice(1).join(" ");
  const parts = raw.split("|").map(value => value.trim()).filter(Boolean);
  const question = parts.shift();

  if (!question || parts.length < 2) {
    return api.sendMessage(
      "Thiếu dữ liệu. Ví dụ:\npoll tao Tối nay ăn gì? | Lẩu | Nướng | Cơm",
      threadId,
      type
    );
  }

  if (question.length > 200 || parts.length > 10 || parts.some(option => option.length > 100)) {
    return api.sendMessage("Câu hỏi tối đa 200 ký tự, mỗi lựa chọn tối đa 100 ký tự và tối đa 10 lựa chọn.", threadId, type);
  }

  try {
    await api.createPoll({
      question,
      options: parts,
      expiredTime: 24 * 60 * 60 * 1000,
      allowMultiChoices: false,
      allowAddNewOption: false,
      hideVotePreview: false,
      isAnonymous: false
    }, threadId);

    return api.sendMessage("✅ Đã tạo bình chọn Zalo. Cuộc bình chọn tự hết hạn sau 24 giờ.", threadId, type);
  } catch (error) {
    console.error("[poll]", error);
    return api.sendMessage("Không tạo được bình chọn. Lệnh này chỉ dùng trong nhóm Zalo và cần phiên bản ZCA-JS có createPoll. Chi tiết: " + String(error.message || error).slice(0, 150), threadId, type);
  }
};
