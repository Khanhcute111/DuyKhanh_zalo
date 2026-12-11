module.exports.config = {
  name: "sticker",
  aliases: ["stk", "nhan"],
  version: "1.0.1",
  role: 0,
  author: "DUY KHÁNH STUDIO",
  description: "Tìm và gửi sticker có sẵn trong thư viện Zalo theo từ khóa",
  category: "Giải trí",
  usage: "sticker <từ khóa>",
  cooldowns: 3,
  dependencies: {}
};

module.exports.run = async function ({ api, event, args }) {
  const { threadId, type } = event;
  const keyword = args.join(" ").trim();

  if (!keyword) {
    return api.sendMessage(`Dùng: sticker <từ khóa>
Ví dụ: sticker mèo`, threadId, type);
  }

  if (typeof api.getStickers !== "function" ||
      typeof api.getStickersDetail !== "function" ||
      (typeof api.sendMessageSticker !== "function" && typeof api.sendSticker !== "function")) {
    return api.sendMessage("Phiên bản ZCA-JS hiện tại chưa có đủ API sticker cần thiết. Hãy cập nhật zca-js rồi khởi động lại bot.", threadId, type);
  }

  try {
    const stickerIds = await api.getStickers(keyword);
    if (!Array.isArray(stickerIds) || stickerIds.length === 0) {
      return api.sendMessage("Không tìm thấy sticker cho từ khóa: " + keyword, threadId, type);
    }

    const stickerDetails = await api.getStickersDetail(stickerIds[0]);
    const stickerInfo = Array.isArray(stickerDetails) ? stickerDetails[0] : stickerDetails;
    if (!stickerInfo) {
      return api.sendMessage("Zalo không trả về thông tin sticker. Thử từ khóa khác nhé.", threadId, type);
    }

    if (typeof api.sendMessageSticker === "function") {
      return await api.sendMessageSticker(stickerInfo, threadId, type);
    }
    return await api.sendSticker({
      id: stickerInfo.id,
      cateId: stickerInfo.cateId,
      type: stickerInfo.type
    }, threadId, type);
  } catch (error) {
    console.error("[sticker]", error);
    return api.sendMessage("Gửi sticker thất bại: " + String(error.message || error).slice(0, 180), threadId, type);
  }
};
