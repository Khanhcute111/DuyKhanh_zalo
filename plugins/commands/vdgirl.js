const axios = require('axios');
const fs = require('fs');
const path = require('path');
const { processVideo } = require('../../utils/index');
const sources = require('../../assets/vdgirl.json');

module.exports.config = {
  name: 'vdgirl',
  aliases: ['vdgai'],
  version: '1.1.0',
  role: 0,
  author: 'DUY KHÁNH STUDIO',
  description: 'Xem video ngẫu nhiên',
  category: 'Giải trí',
  usage: 'vdgirl',
  cooldowns: 5
};

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function downloadVideo(url, filePath) {
  const response = await axios.get(url, {
    responseType: 'stream',
    timeout: 25000,
    maxContentLength: 80 * 1024 * 1024,
    maxBodyLength: 80 * 1024 * 1024,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36',
      'Accept': 'video/mp4,video/*;q=0.9,*/*;q=0.5'
    },
    validateStatus: status => status >= 200 && status < 300
  });

  const contentType = String(response.headers['content-type'] || '').toLowerCase();
  if (contentType.includes('text/html') || contentType.includes('application/json')) {
    response.data.destroy();
    throw new Error('Nguồn trả về trang HTML/JSON thay vì video');
  }

  await new Promise((resolve, reject) => {
    const writer = fs.createWriteStream(filePath);
    response.data.pipe(writer);
    writer.on('finish', resolve);
    writer.on('error', reject);
    response.data.on('error', reject);
  });

  const stat = fs.statSync(filePath);
  if (stat.size < 30 * 1024) {
    throw new Error('Tệp tải về quá nhỏ, có thể nguồn video đã hỏng');
  }
  return filePath;
}


module.exports.run = async ({ event, api }) => {
  const { threadId, type } = event;
  const tempDir = path.join(__dirname, 'temp');
  const filePath = path.join(tempDir, `vdgirl-${Date.now()}.mp4`);

  fs.mkdirSync(tempDir, { recursive: true });

  try {
    const candidates = Array.isArray(sources)
      ? sources.filter(url => typeof url === 'string' && /^https?:\/\//i.test(url))
      : [];

    // Thử tối đa 3 link tĩnh khác nhau để tránh chọn trúng link chết.
    const shuffled = candidates.sort(() => Math.random() - 0.5).slice(0, 10);
    let selectedTitle = '🎥 Video ngẫu nhiên';

    for (const url of shuffled) {
      try {
        await downloadVideo(url, filePath);
        break;
      } catch (error) {
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        console.warn('[vdgirl] Nguồn tĩnh lỗi:', error.message);
        await sleep(300);
      }
    }

    if (!fs.existsSync(filePath)) {
      throw new Error('10 nguồn video ngẫu nhiên đều không tải được. Cần cập nhật danh sách assets/vdgirl.json.');
    }

    const videoData = await processVideo(filePath, threadId, type);
    await api.sendVideo({
      videoUrl: videoData.videoUrl,
      thumbnailUrl: videoData.thumbnailUrl,
      duration: videoData.metadata.duration,
      width: videoData.metadata.width,
      height: videoData.metadata.height,
      msg: selectedTitle,
      ttl: 60000
    }, threadId, type);
  } catch (error) {
    console.error('[vdgirl] Không gửi được video:', error.stack || error.message);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    await api.sendMessage(
      '❌ Các link video trong danh sách hiện không tải được. Danh sách nguồn cần được cập nhật.',
      threadId,
      type
    );
  }
};
