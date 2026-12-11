const { updateConfigArray, reloadConfig } = require("../../utils/index");

module.exports.config = {
  name: "admin",
  version: "1.2.0",
  role: 2,
  author: "DUY KHÁNH STUDIO",
  description: "Quản lý Admin Bot và Support Bot bằng ID hoặc tag.",
  category: "Hệ thống",
  usage: "admin <add|rm|sp|rmsp|list|adminonly|supportonly|boxonly>",
  cooldowns: 2,
  dependencies: {}
};

module.exports.run = async function ({ args, event, api, Threads }) {
  const action = String(args[0] || "").toLowerCase();
  const { threadId, type, data } = event;
  const ownerId = String(api.getOwnId() || "");

  let targetIds = [];
  if (data?.mentions && Object.keys(data.mentions).length > 0) {
    targetIds = Object.values(data.mentions).map(item => String(item.uid || "")).filter(Boolean);
  }
  if (targetIds.length === 0 && args.length > 1) {
    targetIds = args.slice(1).join(" ").split(/[\s,]+/).filter(id => /^\d+$/.test(id)).map(String);
  }
  targetIds = [...new Set(targetIds)];

  const processAdd = async (listName, label) => {
    if (!targetIds.length) {
      return api.sendMessage(`Vui lòng tag hoặc nhập UID cần thêm làm ${label}.`, threadId, type);
    }
    const current = (global.users[listName] || []).map(String);
    const newIds = targetIds.filter(id => !current.includes(id));
    if (!newIds.length) return api.sendMessage("Không có UID mới cần thêm.", threadId, type);

    await updateConfigArray(`${listName}_bot`, [...current, ...newIds]);
    await reloadConfig();

    const infos = await Promise.all(newIds.map(id => api.getUserInfo(id).catch(() => null)));
    const names = infos.map((info, index) =>
      `${info?.changed_profiles?.[newIds[index]]?.displayName || "Không rõ"} - ${newIds[index]}`
    );
    return api.sendMessage(`✅ Đã thêm ${label}:\n` + names.join("\n"), threadId, type);
  };

  const processRemove = async (listName, label) => {
    if (!targetIds.length) {
      return api.sendMessage(`Vui lòng tag hoặc nhập UID cần gỡ khỏi ${label}.`, threadId, type);
    }
    if (listName === "admin" && targetIds.includes(ownerId)) {
      return api.sendMessage("Không thể gỡ quyền Admin Bot của tài khoản Zalo đang chạy bot.", threadId, type);
    }

    const current = (global.users[listName] || []).map(String);
    const existing = targetIds.filter(id => current.includes(id));
    if (!existing.length) return api.sendMessage("Không có UID nào trong danh sách hiện tại.", threadId, type);

    await updateConfigArray(`${listName}_bot`, current.filter(id => !existing.includes(id)));
    await reloadConfig();

    const infos = await Promise.all(existing.map(id => api.getUserInfo(id).catch(() => null)));
    const names = infos.map((info, index) =>
      `${info?.changed_profiles?.[existing[index]]?.displayName || "Không rõ"} - ${existing[index]}`
    );
    return api.sendMessage(`✅ Đã gỡ ${label}:\n` + names.join("\n"), threadId, type);
  };

  switch (action) {
    case "add": return processAdd("admin", "Admin Bot");
    case "rm": return processRemove("admin", "Admin Bot");
    case "sp": return processAdd("support", "Support Bot");
    case "rmsp": return processRemove("support", "Support Bot");

    case "list": {
      const admins = (global.users.admin || []).map(String);
      const supports = (global.users.support || []).map(String);
      const getNames = async ids => {
        const infos = await Promise.all(ids.map(id => api.getUserInfo(id).catch(() => null)));
        return ids.map((id, index) =>
          `• ${infos[index]?.changed_profiles?.[id]?.displayName || "Không rõ"} — ${id}`
        ).join("\n") || "• Chưa có";
      };
      return api.sendMessage(
        "👑 ADMIN BOT\n" + await getNames(admins) +
        "\n\n🛠️ SUPPORT BOT\n" + await getNames(supports),
        threadId,
        type
      );
    }

    case "adminonly":
    case "supportonly":
    case "boxonly": {
      const key = {
        adminonly: "admin_only",
        supportonly: "support_only",
        boxonly: "box_only"
      }[action];
      const stored = await Threads.getData(threadId);
      const threadData = stored?.data || {};
      threadData[key] = !threadData[key];
      await Threads.setData(threadId, threadData);
      return api.sendMessage(
        `✅ Đã ${threadData[key] ? "bật" : "tắt"} chế độ ${key.replace("_", " ")}.`,
        threadId,
        type
      );
    }

    default:
      return api.sendMessage(
        "QUẢN LÝ ADMIN BOT\n\n" +
        "admin add [@tag/UID] — Thêm Admin Bot\n" +
        "admin rm [@tag/UID] — Gỡ Admin Bot\n" +
        "admin sp [@tag/UID] — Thêm Support Bot\n" +
        "admin rmsp [@tag/UID] — Gỡ Support Bot\n" +
        "admin list — Xem danh sách\n\n" +
        "admin adminonly — Chỉ Admin Bot dùng lệnh trong nhóm\n" +
        "admin supportonly — Chỉ Support/Admin Bot dùng lệnh trong nhóm\n" +
        "admin boxonly — Chỉ trưởng/phó nhóm dùng lệnh",
        threadId,
        type
      );
  }
};
