const axios = require('axios');
const fs = require('fs');
const path = require('path');
const { processVideo } = require('../../utils/index');
const sources = require('../../assets/vdgirl.json');

module.exports.config = {
  name: 'girltt',
  aliases: ['gaitt'],
  version: '1.1.0',
  role: 0,
  author: 'DUY KHÁNH STUDIO',
  description: 'Xem video ngẫu nhiên',
  category: 'Giải trí',
  usage: 'girltt',
  cooldowns: 5
};

async function download(url, dest) {
  const response = await axios.get(url, {
    responseType: 'stream',
    timeout: 25000,
    maxContentLength: 80 * 1024 * 1024,
    headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'video/mp4,video/*,*/*;q=0.5' },
    validateStatus: status => status >= 200 && status < 300
  });
  const type = String(response.headers['content-type'] || '').toLowerCase();
  if (type.includes('text/html') || type.includes('application/json')) {
    response.data.destroy();
    throw new Error('Nguồn không trả về video');
  }
  await new Promise((resolve, reject) => {
    const writer = fs.createWriteStream(dest);
    response.data.pipe(writer);
    writer.on('finish', resolve);
    writer.on('error', reject);
    response.data.on('error', reject);
  });
  if (fs.statSync(dest).size < 30 * 1024) throw new Error('Video tải về không hợp lệ');
}

module.exports.run = async ({ event, api }) => {
  const { threadId, type } = event;
  const tempDir = path.join(__dirname, 'temp');
  const filePath = path.join(tempDir, `girltt-${Date.now()}.mp4`);
  fs.mkdirSync(tempDir, { recursive: true });

  try {
    const links = Array.isArray(sources)
      ? sources.filter(url => typeof url === 'string' && /^https?:\/\//i.test(url))
          .sort(() => Math.random() - 0.5).slice(0, 10)
      : [];
    let downloaded = false;
    for (const url of links) {
      try {
        await download(url, filePath);
        downloaded = true;
        break;
      } catch (error) {
        console.warn('[girltt] Bỏ qua nguồn video:', error.message);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
      }
    }
    if (!downloaded) throw new Error('Không có link video khả dụng trong assets/vdgirl.json');

    const video = await processVideo(filePath, threadId, type);
    await api.sendVideo({
      videoUrl: video.videoUrl,
      thumbnailUrl: video.thumbnailUrl,
      duration: video.metadata.duration,
      width: video.metadata.width,
      height: video.metadata.height,
      msg: '🎬 Video ngẫu nhiên',
      ttl: 60000
    }, threadId, type);
  } catch (error) {
    console.error('[girltt] Lỗi:', error.stack || error.message);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    await api.sendMessage('❌ Không tải được video. Danh sách nguồn video cần được cập nhật.', threadId, type);
  }
};
