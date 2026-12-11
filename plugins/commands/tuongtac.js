const { ThreadType } = require("zca-js");

module.exports.config = {
  name: "tuongtac",
  aliases: ["tt", "groupfun"],
  version: "1.0.0",
  role: 1,
  author: "DUY KHÁNH STUDIO",
  description: "Bật/tắt tương tác tự động trong nhóm",
  category: "Nhóm",
  usage: "tuongtac [camxuc|traloi] [on|off] hoặc tuongtac status",
  cooldowns: 2,
  dependencies: {}
};

module.exports.run = async function ({ api, event, args, Threads }) {
  const { threadId, type } = event;
  if (type !== ThreadType.Group) {
    return api.sendMessage("Lệnh này chỉ dùng trong nhóm Zalo.", threadId, type);
  }

  const action = String(args[0] || "status").toLowerCase();
  const value = String(args[1] || "").toLowerCase();
  const keys = {
    camxuc: "dk_auto_react",
    react: "dk_auto_react",
    traloi: "dk_auto_reply",
    reply: "dk_auto_reply"
  };

  const stored = await Threads.getData(threadId);
  const data = stored?.data || {};

  if (["status", "check", "xem"].includes(action)) {
    return api.sendMessage(
      "⚙️ TƯƠNG TÁC NHÓM\n" +
      "• Tự thả cảm xúc: " + (data.dk_auto_react ? "ĐANG BẬT" : "ĐANG TẮT") + "\n" +
      "• Tự trả lời khi gọi bot: " + (data.dk_auto_reply ? "ĐANG BẬT" : "ĐANG TẮT") + "\n\n" +
      "Dùng:\n" +
      "• tuongtac camxuc on/off\n" +
      "• tuongtac traloi on/off",
      threadId,
      type
    );
  }

  const key = keys[action];
  if (!key || !["on", "off", "bat", "tat"].includes(value)) {
    return api.sendMessage("Cú pháp: tuongtac camxuc on/off hoặc tuongtac traloi on/off. Gõ tuongtac status để xem trạng thái.", threadId, type);
  }

  data[key] = ["on", "bat"].includes(value);
  await Threads.setData(threadId, data);
  return api.sendMessage(
    "✅ Đã " + (data[key] ? "bật" : "tắt") + " " +
    (key === "dk_auto_react" ? "tự thả cảm xúc" : "tự trả lời khi gọi bot") + " trong nhóm.",
    threadId,
    type
  );
};
