const handleCommand = require("./handle/handleCommand");
const handleEvent = require("./handle/handleEvent");
const logger = require("../utils/logger");
const { updateMessageCache } = require("../utils/index");

const Threads = require("./controller/controllerThreads");

function startListening(api) {
  if (!api?.listener?.on || !api.listener.start) {
    logger.log("API listener không hợp lệ.", "error");
    return;
  }

  api.listener.on("message", async (event) => {
    updateMessageCache(event);
    let threadData;

    threadData = await Threads.getData(event.threadId);

    const threadInfo = threadData?.data || {};
    const prefix = threadInfo.prefix ? threadInfo.prefix : global.config.prefix;

    await handleEvent("message", event, api);

    const { data } = event;
    const content = data?.content?.title ?? data?.content;

    if (typeof content === "string" && content.startsWith(prefix)) {
      await handleCommand(content, event, api, threadInfo, prefix);
    }
  });


  api.listener.on("group_event", async (event) => {\n    await handleEvent("group_event", event, api);\n  });

  api.listener.on("reaction", async (event) => {\n    await handleEvent("reaction", event, api);\n  });

  api.listener.on("undo", async (event) => {\n    await handleEvent("undo", event, api);\n  });

  api.listener.start();
  logger.log("Đã bắt đầu lắng nghe sự kiện", "info");
}

module.exports = startListening;
