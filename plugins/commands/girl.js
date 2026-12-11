const axios = require('axios');
const fs = require('fs');
const path = require('path');
const girlImages = require('../../assets/girl.json');

module.exports.config = {
  name: 'girl',
  aliases: ['gai'],
  version: '1.1.0',
  role: 0,
  author: 'DUY KHÁNH STUDIO',
  description: 'Xem ảnh ngẫu nhiên',
  category: 'Giải trí',
  usage: 'girl',
  cooldowns: 4
};

module.exports.run = async ({ event, api }) => {
  const { threadId, type } = event;
  const tempDir = path.join(__dirname, 'temp');
  const filePath = path.join(tempDir, `girl-${Date.now()}.jpg`);
  fs.mkdirSync(tempDir, { recursive: true });

  try {
    const links = Array.isArray(girlImages)
      ? girlImages.filter(url => typeof url === 'string' && /^https?:\/\//i.test(url))
          .sort(() => Math.random() - 0.5).slice(0, 8)
      : [];
    let downloaded = false;

    for (const url of links) {
      try {
        const response = await axios.get(url, {
          responseType: 'arraybuffer',
          timeout: 15000,
          maxContentLength: 12 * 1024 * 1024,
          headers: { 'User-Agent': 'Mozilla/5.0', Accept: 'image/*' },
          validateStatus: status => status >= 200 && status < 300
        });
        const contentType = String(response.headers['content-type'] || '').toLowerCase();
        if (!contentType.startsWith('image/')) throw new Error('Nguồn không trả về ảnh');
        fs.writeFileSync(filePath, response.data);
        downloaded = true;
        break;
      } catch (error) {
        console.warn('[girl] Bỏ qua nguồn ảnh:', error.message);
      }
    }

    if (!downloaded) throw new Error('Không có link ảnh khả dụng');
    await api.sendMessage({
      msg: '📷 Ảnh ngẫu nhiên',
      attachments: filePath,
      ttl: 60000
    }, threadId, type);
  } catch (error) {
    console.error('[girl] Lỗi:', error.message);
    await api.sendMessage('❌ Không tải được ảnh. Danh sách nguồn ảnh cần được cập nhật.', threadId, type);
  } finally {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
};
