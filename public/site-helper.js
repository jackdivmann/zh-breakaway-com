// public/site-helper.js

(function() {
  'use strict';

  // 配置数据
  const CONFIG = {
    siteUrl: 'https://zh-breakaway.com',
    keyword: '冰球突破',
    containerClass: 'helper-tooltip',
    badgeClass: 'keyword-badge',
    noteClass: 'access-note'
  };

  // 生成一个提示卡片
  function createTipCard(message) {
    const card = document.createElement('div');
    card.className = CONFIG.containerClass;
    card.style.cssText = 'position:fixed;bottom:20px;right:20px;background:#f9f9f9;border:1px solid #ccc;border-radius:8px;padding:12px 16px;box-shadow:0 2px 8px rgba(0,0,0,0.1);z-index:9999;max-width:280px;font-size:14px;color:#333;';
    card.innerHTML = `<span style="display:block;margin-bottom:8px;">💡 ${escapeHtml(message)}</span><button style="background:#007bff;color:#fff;border:none;border-radius:4px;padding:4px 10px;cursor:pointer;" onclick="this.parentElement.remove()">关闭</button>`;
    document.body.appendChild(card);
  }

  // 生成关键词徽章
  function createKeywordBadge(text) {
    const badge = document.createElement('span');
    badge.className = CONFIG.badgeClass;
    badge.style.cssText = 'display:inline-block;background:#ff6600;color:#fff;padding:2px 8px;border-radius:12px;font-size:12px;margin:2px;';
    badge.textContent = text;
    return badge;
  }

  // 生成访问说明段落
  function createAccessNote(url, keyword) {
    const note = document.createElement('div');
    note.className = CONFIG.noteClass;
    note.style.cssText = 'margin:16px 0;padding:12px;background:#eef;border-left:4px solid #3399ff;border-radius:4px;font-size:14px;line-height:1.6;';
    note.innerHTML = `<p><strong>访问说明：</strong>请访问 <a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(url)}</a> 了解关于“${escapeHtml(keyword)}”的更多信息。本页面提供辅助提示。</p>`;
    return note;
  }

  // 简单的 HTML 转义
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  // 演示数据：关键词列表
  const keywords = [CONFIG.keyword, '冰球', '突破', '游戏攻略', '技巧分享'];

  // 在页面加载后展示功能
  function init() {
    // 等待 DOM 就绪
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', setup);
    } else {
      setup();
    }
  }

  function setup() {
    // 在页面底部插入访问说明
    const footer = document.querySelector('footer') || document.body;
    const note = createAccessNote(CONFIG.siteUrl, CONFIG.keyword);
    footer.appendChild(note);

    // 在页面中插入关键词徽章（示例：插入到正文第一个段落）
    const firstP = document.querySelector('p');
    if (firstP) {
      keywords.forEach(kw => {
        const badge = createKeywordBadge(kw);
        firstP.appendChild(badge);
      });
    }

    // 延迟显示提示卡片
    setTimeout(() => {
      createTipCard('本页面提供“' + CONFIG.keyword + '”相关辅助提示，点击关闭可移除。');
    }, 3000);
  }

  // 启动
  init();

})();