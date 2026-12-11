(function () {
  'use strict';

  /* ----- 레벨 = 만 나이 (생일 1994-09-26) ----- */
  var levelEl = document.getElementById('level');
  if (levelEl) {
    var now = new Date();
    var age = now.getFullYear() - 1994;
    if (now.getMonth() < 8 || (now.getMonth() === 8 && now.getDate() < 26)) age -= 1;
    levelEl.textContent = String(age);
  }

  /* ----- 오프닝: 1.6초 뒤 자동 종료, 키·클릭으로 바로 넘김 ----- */
  var opening = document.getElementById('opening');
  var root = document.documentElement;
  function endOpening() {
    if (!root.classList.contains('show-opening')) return;
    opening.classList.add('done');
    root.classList.remove('show-opening');
    try { sessionStorage.setItem('deck-opening-seen', '1'); } catch (e) {}
    document.removeEventListener('keydown', endOpening, true);
    document.removeEventListener('pointerdown', endOpening, true);
  }
  if (root.classList.contains('show-opening')) {
    setTimeout(endOpening, 1800);
    document.addEventListener('keydown', endOpening, true);
    document.addEventListener('pointerdown', endOpening, true);
  }

  /* ----- 카드 → 옆 패널 ----- */
  var panel = document.getElementById('panel');
  var backdrop = document.getElementById('backdrop');
  var titleEl = document.getElementById('panel-title');
  var subEl = document.getElementById('panel-sub');
  var deckEl = document.getElementById('panel-deck');
  var bodyEl = document.getElementById('panel-body');
  var closeBtn = document.getElementById('panel-close');
  var lastCard = null;

  function openPanel(card) {
    var tpl = document.getElementById('d-' + card.getAttribute('data-detail'));
    if (!tpl) return;

    if (lastCard && lastCard !== card) lastCard.setAttribute('aria-expanded', 'false');
    lastCard = card;
    card.setAttribute('aria-expanded', 'true');

    deckEl.textContent = tpl.getAttribute('data-deck') + ' 카드';
    panel.setAttribute('data-deck', tpl.getAttribute('data-deck'));
    titleEl.textContent = tpl.getAttribute('data-title');
    subEl.textContent = tpl.getAttribute('data-sub') || '';
    bodyEl.innerHTML = '';
    bodyEl.appendChild(tpl.content.cloneNode(true));

    panel.hidden = false;
    backdrop.hidden = false;
    document.body.classList.add('panel-open');
    panel.scrollTop = 0;
    titleEl.focus();
  }

  function closePanel() {
    if (panel.hidden) return;
    panel.hidden = true;
    backdrop.hidden = true;
    document.body.classList.remove('panel-open');
    if (lastCard) {
      lastCard.setAttribute('aria-expanded', 'false');
      lastCard.focus();
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('.card[data-detail]'), function (card) {
    card.setAttribute('aria-expanded', 'false');
    card.addEventListener('click', function () { openPanel(card); });
  });

  closeBtn.addEventListener('click', closePanel);
  backdrop.addEventListener('click', closePanel);

  document.addEventListener('keydown', function (e) {
    if (panel.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closePanel(); return; }
    if (e.key !== 'Tab') return;

    // 패널이 열려 있는 동안 Tab 초점이 패널 안에서만 돌도록 직접 다음 위치를 정한다
    var items = Array.prototype.slice.call(
      panel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
    if (!items.length) return;
    e.preventDefault();
    var i = items.indexOf(document.activeElement);
    var next;
    if (i === -1) {
      // 제목처럼 목록에 없는 곳에 초점이 있으면: Tab은 제목 다음(본문 첫 링크 또는 닫기), Shift+Tab은 닫기 버튼
      var after = items.filter(function (el) {
        return document.activeElement.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING;
      });
      next = e.shiftKey ? items[0] : (after[0] || items[0]);
    } else {
      next = items[(i + (e.shiftKey ? -1 : 1) + items.length) % items.length];
    }
    next.focus();
  });
})();
