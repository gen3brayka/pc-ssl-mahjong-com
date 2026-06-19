(function() {
    'use strict';

    const config = {
        siteUrl: 'https://pc-ssl-mahjong.com',
        keyword: '麻将胡了',
        cardTitle: '欢迎来到麻将胡了',
        cardDescription: '这是一款经典的麻将游戏，您可以在 pc-ssl-mahjong.com 上免费体验。请遵循以下说明。',
        tags: ['麻将', '胡牌', '休闲', '策略'],
        tipText: '请确保网络连接稳定，以获得最佳游戏体验。'
    };

    function createCard() {
        const card = document.createElement('div');
        card.className = 'site-helper-card';
        card.style.cssText = 'position:fixed;bottom:20px;right:20px;width:320px;background:#fff;border:1px solid #ddd;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.15);padding:16px;z-index:9999;font-family:Arial,sans-serif;';

        const title = document.createElement('h3');
        title.textContent = config.cardTitle;
        title.style.cssText = 'margin:0 0 8px;color:#333;font-size:18px;';
        card.appendChild(title);

        const desc = document.createElement('p');
        desc.textContent = config.cardDescription;
        desc.style.cssText = 'margin:0 0 12px;color:#666;font-size:14px;line-height:1.5;';
        card.appendChild(desc);

        const tagContainer = document.createElement('div');
        tagContainer.style.cssText = 'margin-bottom:10px;';
        config.tags.forEach(tag => {
            const badge = document.createElement('span');
            badge.textContent = tag;
            badge.style.cssText = 'display:inline-block;margin:2px 4px 2px 0;padding:4px 10px;background:#e0f2fe;color:#0284c7;border-radius:12px;font-size:12px;font-weight:500;';
            tagContainer.appendChild(badge);
        });
        card.appendChild(tagContainer);

        const tip = document.createElement('p');
        tip.textContent = config.tipText;
        tip.style.cssText = 'margin:0 0 10px;color:#888;font-size:13px;';
        card.appendChild(tip);

        const link = document.createElement('a');
        link.href = config.siteUrl;
        link.textContent = '访问 ' + config.keyword;
        link.target = '_blank';
        link.style.cssText = 'display:inline-block;padding:8px 16px;background:#0284c7;color:#fff;text-decoration:none;border-radius:4px;font-size:14px;';
        card.appendChild(link);

        const closeBtn = document.createElement('button');
        closeBtn.textContent = '关闭';
        closeBtn.style.cssText = 'margin-left:10px;padding:6px 12px;background:#f1f5f9;border:1px solid #ddd;border-radius:4px;cursor:pointer;font-size:13px;color:#333;';
        closeBtn.addEventListener('click', function() {
            card.style.display = 'none';
        });
        card.appendChild(closeBtn);

        return card;
    }

    function init() {
        const card = createCard();
        document.body.appendChild(card);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();