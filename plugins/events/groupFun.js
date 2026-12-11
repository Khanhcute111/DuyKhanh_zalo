const { ThreadType } = require("zca-js");\n\nconst EMOJIS = ["❤️", "😂", "👍", "🥰", "🔥", "😮"];

module.exports.config = {
  name: "groupFun",
  event_type: ["message"],
  version: "1.0.0",
  author: "DUY KHÁNH STUDIO",
  description: "Tương tác tự động có thể bật/tắt theo từng nhóm"
};

const lastReactByThread = new Map();

module.exports.run = async function ({ api, event, Threads }) {
  const { threadId, type, data } = event;
  if (!threadId || type !== ThreadType.Group || event.isSelf || !data || !data.uidFrom) return;

  try {
    const stored = await Threads.getData(threadId);
    const settings = stored?.data || {};
    const text = typeof data.content === "string"
      ? data.content.trim()
      : typeof data.content?.title === "string"
        ? data.content.title.trim()
        : "";

    if (settings.dk_auto_reply && text) {
      const ownId = String(api.getOwnId());
      const mentions = Object.values(data.mentions || {});
      const called = mentions.some(item => String(item.uid || item.id || "") === ownId) ||
        new RegExp("(^|\\s)@" + ownId.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&") + "(\\s|$)").test(text);

      if (called) {
        const replies = [
          "Tao đây 😎 Có chuyện gì?",
          "Gọi tao hả? Nói nghe coi 👀",
          "Có mặt! Cần hỗ trợ gì nè 🤖",
          "Ơi, tao đang nghe đây ❤️"
        ];
        return api.sendMessage({ msg: replies[Math.floor(Math.random() * replies.length)], quote: event.data }, threadId, type);
      }
    }

    if (!settings.dk_auto_react || !data.msgId || !api.addReaction) return;
    const now = Date.now();
    const last = lastReactByThread.get(threadId) || 0;
    if (now - last < 20000 || Math.random() > 0.18) return;

    lastReactByThread.set(threadId, now);
    const emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    await api.addReaction(data.msgId, emoji, threadId, type);
  } catch (error) {
    console.error("[groupFun]", error.message || error);
  }
};
