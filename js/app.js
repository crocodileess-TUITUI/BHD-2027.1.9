/* ============================================================
   页面逻辑：hash 路由 + 渲染。改交互只动这里。
   ============================================================ */
(function () {
  var D = window.TRAVEL_DATA;
  var app = document.getElementById('app');

  // 运行时状态
  var state = {
    day: '1.9',
    branch: D.config.weatherBranch, // B 默认
    city: '札幌市',
    foodCat: null,
    detail: null,        // { type:'place'|'item', id, uid }
    feed: null,
    scrollY: 0
  };

  /* ---------- 工具 ---------- */
  function placeById(id) {
    return D.places.find(function (p) { return p.id === id; });
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/[（(](?:已修正|已加宽|照抄地图|已调整|已核实)[^）)]*[）)]/g, '')
      .replace(/已按最新要求调整为/g, '')
      .replace(/你乘/g, '乘坐')
      .replace(/你(?=\d)/g, '')
      .replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  // 图片加载淡入 + 失败占位
  function bindImg(img) {
    var src = img.getAttribute('data-src');
    if (!src) { img.classList.add('loaded'); return; }
    var probe = new Image();
    probe.onload = function () { img.src = src; img.classList.add('loaded'); };
    probe.onerror = function () {
      img.classList.add('loaded', 'img-fallback');
      img.removeAttribute('data-src');
      img.textContent = '札幌 · 小樽';
    };
    probe.src = src;
  }
  function bindAllImages(root) {
    (root || document).querySelectorAll('img[data-src]').forEach(bindImg);
  }

  function localPhotoPath(src) {
    return String(src || '').replace(/^\/(?!\/)/, '');
  }

  function photoCandidates(src) {
    var match = /^(.*\/|)(\d{3}|airport_[a-z0-9_]+)\.jpg$/i.exec(src);
    if (match && /_[23]$/.test(match[2])) return [];
    return match ? [2, 3].map(function (n) {
      return match[1] + match[2] + '_' + n + '.jpg';
    }) : [];
  }

  function heroHTML(src) {
    if (!src) return '<div class="detail-fallback">札幌 · 小樽</div>';
    return '<div class="photo-carousel" aria-label="地点照片">' +
      '<div class="photo-track"><div class="photo-slide"><img data-src="' + esc(localPhotoPath(src)) + '" alt="地点主图"></div></div>' +
      '<div class="photo-controls" hidden></div><button class="photo-zoom" aria-label="放大当前照片">⛶</button></div>';
  }

  function initPhotoCarousel() {
    var carousel = app.querySelector('.photo-carousel');
    if (!carousel) return;
    var track = carousel.querySelector('.photo-track');
    var controls = carousel.querySelector('.photo-controls');
    var main = track.querySelector('img').getAttribute('data-src');
    var index = 0;
    var count = 1;
    var start = null;
    var controlKey = '';
    var refreshGallery = null;
    function show(animate, offset) {
      track.classList.toggle('dragging', !animate);
      track.style.transform = 'translate3d(calc(' + (-index * 100) + '% + ' + (offset || 0) + 'px),0,0)';
      controls.hidden = count < 2;
      var key = index + '/' + count;
      if (key === controlKey) return;
      controlKey = key;
      controls.innerHTML = count < 2 ? '' : Array.from({ length: count }, function (_, n) {
        return '<button class="photo-dot' + (n === index ? ' active' : '') +
          '" data-photo-index="' + n + '" aria-label="第 ' + (n + 1) + ' 张" aria-pressed="' + (n === index) + '"></button>';
      }).join('');
    }
    function step(n) {
      index = Math.max(0, Math.min(count - 1, index + n));
      show(true);
    }
    function openGallery() {
      var dialog = document.createElement('dialog');
      dialog.className = 'photo-dialog gallery-dialog';
      dialog.innerHTML = '<button class="gallery-close" aria-label="关闭照片"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="gallery-frame"><img alt="放大照片" draggable="false"></div><div class="gallery-count" aria-live="polite"></div><div class="gallery-credit"></div>';
      var large = dialog.querySelector('img');
      var frame = dialog.querySelector('.gallery-frame');
      var gesture = null;
      function refresh() {
        var source = track.children[index].querySelector('img').getAttribute('data-src');
        large.src = source;
        var counter = dialog.querySelector('.gallery-count');
        counter.hidden = count < 2;
        counter.textContent = (index + 1) + ' / ' + count;
        var photo = state.detail && state.detail.place && window.TRAVEL_PHOTOS && window.TRAVEL_PHOTOS[state.detail.place.id];
        dialog.querySelector('.gallery-credit').innerHTML = photo && localPhotoPath(photo.photo) === localPhotoPath(source) ? photoAttributionHTML(photo) : '';
      }
      function change(n) { step(n); refresh(); }
      function cleanup() {
        dialog.remove();
        refreshGallery = null;
        document.body.classList.remove('gallery-open');
        if (carousel.isConnected) carousel.querySelector('.photo-zoom').focus({ preventScroll: true });
      }
      function closePhoto() { if (dialog.close) dialog.close(); else cleanup(); }
      dialog.addEventListener('click', function (event) {
        if (event.target.closest('.gallery-close')) return closePhoto();
      });
      frame.addEventListener('pointerdown', function (event) {
        if (!event.isPrimary) return;
        gesture = { x:event.clientX, y:event.clientY };
      });
      frame.addEventListener('pointerup', function (event) {
        if (!gesture) return;
        var dx = event.clientX - gesture.x, dy = event.clientY - gesture.y;
        gesture = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          change(dx < 0 ? 1 : -1);
        } else if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
          event.preventDefault();
          closePhoto();
        }
      });
      frame.addEventListener('pointercancel', function () { gesture = null; });
      dialog.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); change(event.key === 'ArrowLeft' ? -1 : 1); }
      });
      dialog.addEventListener('close', cleanup);
      document.body.appendChild(dialog);
      document.body.classList.add('gallery-open');
      refreshGallery = refresh;
      refresh();
      if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open','');
    }
    carousel.addEventListener('click', function (e) {
      var button = e.target.closest('[data-photo-index]');
      if (button) { step(Number(button.dataset.photoIndex) - index); return; }
      if (e.target.closest('.photo-zoom, .photo-slide img')) {
        var img = track.children[index].querySelector('img');
        if (!img || !img.getAttribute('data-src')) return;
        openGallery();
      }
    });
    carousel.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1 || e.target.closest('button')) return;
      start = { x: e.touches[0].clientX, y: e.touches[0].clientY, axis: '' };
    }, { passive: true });
    carousel.addEventListener('touchmove', function (e) {
      if (!start || e.touches.length !== 1 || count < 2) return;
      var dx = e.touches[0].clientX - start.x;
      var dy = e.touches[0].clientY - start.y;
      if (!start.axis && Math.max(Math.abs(dx), Math.abs(dy)) > 8)
        start.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (start.axis !== 'x') return;
      if (e.cancelable) e.preventDefault();
      if ((index === 0 && dx > 0) || (index === count - 1 && dx < 0)) dx *= 0.25;
      show(false, dx);
    }, { passive: false });
    carousel.addEventListener('touchend', function (e) {
      if (!start) return;
      var dx = e.changedTouches[0].clientX - start.x;
      if (start.axis === 'x' && Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
      else if (start.axis === 'x') show(true);
      start = null;
    }, { passive: true });
    carousel.addEventListener('touchcancel', function () { start = null; show(true); });
    // 逐张探测，按文件名顺序加入，页面切换后忽略旧请求。
    Promise.all(photoCandidates(main).map(function (src) {
      return new Promise(function (resolve) {
        var probe = new Image();
        probe.onload = function () { resolve(src); };
        probe.onerror = function () { resolve(null); };
        probe.src = src;
      });
    })).then(function (paths) {
      if (!carousel.isConnected) return;
      paths.filter(Boolean).forEach(function (src) {
        var slide = document.createElement('div');
        slide.className = 'photo-slide';
        var img = document.createElement('img');
        img.setAttribute('data-src', src);
        img.alt = '地点附图 ' + (count + 1);
        slide.appendChild(img);
        track.appendChild(slide);
        bindImg(img);
        count++;
      });
      show(true);
      if (refreshGallery) refreshGallery();
    });
  }

  /* ---------- 行程数据整形 ---------- */
  function getDayItems(day) {
    var raw = D.itinerary[day];
    if (Array.isArray(raw)) return raw.filter(function (item) {
      return item.title !== '新千岁机场（等小猪）' &&
        item.uid !== '1.12-4';
    });
    if (raw && typeof raw === 'object') {
      var arr = (raw.before || []).slice();
      arr = arr.concat(raw[state.branch] || []);
      if(state.branch === 'B') arr = arr.concat(raw.after || []);
      return arr;
    }
    return [];
  }

  /* ---------- 顶部 + 日期条 ---------- */
  function topbarHTML(activeTab) {
    var titles = { trip: '行程', food: '餐饮', flight: '交通' };
    var images = { trip: 'images/068.jpg', food: 'images/050_3.jpg', flight: 'images/airport_haneda.jpg' };
    return '<div class="topbar new-cover cover-' + activeTab + '">' +
      '<div class="cover-photo" aria-hidden="true"><img src="' + images[activeTab] + '" alt=""></div>' +
      '<button class="theme-toggle" data-theme-toggle aria-label="切换日间夜间模式">◐</button>' +
      '<div class="cover-copy"><div class="eyebrow">HOKKAIDO · 2027</div><h1>' + titles[activeTab] + '</h1>' +
      '<div class="sub"><span>札幌 / 小樽</span><span>2027.01.09 - 01.12</span></div></div></div>';
  }

  function daysHTML() {
    return '<div class="days">' + D.config.dates.map(function (d) {
      return '<div class="day-tab ' + (d.key === state.day ? 'active' : '') + '" data-day="' + d.key + '">' +
        '<span class="d-num">' + d.label + '</span>' +
        '<span class="d-week">' + d.week + '</span>' +
      '</div>';
    }).join('') + '</div>';
  }

  function tabbarHTML(active) {
    var icons = {
      trip: '<svg viewBox="0 0 24 24"><path d="M4 6l5-2 6 3 5-2v13l-5 2-6-3-5 2z M9 4v13 M15 7v13"/></svg>',
      food: '<svg viewBox="0 0 24 24"><path d="M5 3v7q0 3 3 3V21 M11 3v7q0 3-3 3 M8 3v7 M19 3q-5 4-5 10h5 M19 3v18"/></svg>',
      flight: '<svg viewBox="0 0 24 24"><path d="M22 12l-8-2-5-7H6l3 8-5 1-2-3H1l1 4-1 4h1l2-3 5 1-3 6h3l5-7z"/></svg>'
    };
    var tabs = [
      { k: 'trip', ic: '❄', lb: '行程' },
      { k: 'food', ic: '◈', lb: '餐饮' },
      { k: 'flight', ic: '✈', lb: '交通' }
    ];
    return '<div class="tabbar">' + tabs.map(function (t) {
      return '<button class="tab ' + (t.k === active ? 'active' : '') + '" data-tab="' + t.k + '">' +
        '<span class="ic" aria-hidden="true">' + icons[t.k] + '</span><span class="lb">' + t.lb + '</span></button>';
    }).join('') + '</div>';
  }

  /* ---------- 行程页 ---------- */
  function weatherSwitchHTML() {
    if (state.day !== D.config.weatherDay) return '';
    var opts = [
      { k: 'B', ic: '❄', label: '下雪' },
      { k: 'A', ic: '☀', label: '晴天' }
    ];
    return '<div class="weather-switch">' +
      '<div class="ws-opts">' + opts.map(function (o) {
        return '<button class="ws-opt ' + (o.k === state.branch ? 'active' : '') + '" data-branch="' + o.k + '" aria-label="' + o.label + '" aria-pressed="' + (o.k === state.branch) + '">' +
          '<span class="ic">' + o.ic + '</span></button>';
      }).join('') + '</div>' +
    '</div>';
  }

  function isTransit(item) {
    return /航班|交通/.test(item.cat) || /→/.test(item.title);
  }

  function transitIcon(mode) {
    var shapes = {
      '航班': '<path d="M22 12l-8-2-5-7H6l3 8-5 1-2-3H1l1 4-1 4h1l2-3 5 1-3 6h3l5-7z"/>',
      'JR': '<rect x="5" y="3" width="14" height="15" rx="4"/><path d="M5 10h14M9 18l-3 3m9-3 3 3M9 14h.01m6 0h.01"/>',
      '巴士': '<rect x="3" y="4" width="18" height="14" rx="3"/><path d="M3 11h18m-14 7v3m10-3v3M7 15h.01m10 0h.01M8 4v7m8-7v7"/>',
      '地铁': '<rect x="5" y="4" width="14" height="15" rx="4"/><path d="M5 11h14M8 19l-2 2m10-2 2 2M9 15h.01m6 0h.01M9 2h6"/>',
      '缆车': '<path d="M2 3l20 5m-10-3v5"/><rect x="5" y="10" width="14" height="10" rx="3"/><path d="M5 15h14m-7-5v5"/>',
      '步行': '<circle cx="13" cy="4" r="2"/><path d="M9 9l3-2 3 4 4 1M12 7l-2 7-5 6m5-6 5 2 2 5"/>',
      '换乘': '<path d="M3 8h16l-4-4m6 12H5l4 4M19 8l-4 4M5 16l4-4"/>',
      '交通': '<path d="M3 12h17m-6-6 6 6-6 6"/>'
    };
    return '<svg class="commute-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + shapes[mode] + '</svg>';
  }

  // Google Maps public transport, 58 time-window queries on January 9–11, 2027.
  // The traveller confirmed the airport label. Regional pass covers JR trains in the selected area, excluding buses, subway and ropeway.
  var railCoverage = {
    "1.10-0": [["yes","函馆本线","JR"],["yes","快速 AIRPORT","JR"],["no","札幌～小樽：北大経由","巴士"]],
    "1.10-10": [["no","7最上线","巴士"],["no","9天狗山索道线","巴士"],["no","直行9天狗山ロープウェイ線","巴士"]],
    "1.10-12": [["yes","函馆本线","JR"],["yes","快速 AIRPORT","JR"],["no","7最上线","巴士"],["no","9天狗山索道线","巴士"],["no","南4山手线","巴士"],["no","札幌～小樽：円山経由","巴士"],["no","55系統","巴士"],["no","80月寒本线","巴士"],["no","南北线","地铁"],["no","札幌～小樽：北大経由","巴士"],["no","61月寒东线","巴士"]],
    "1.10-3": [["yes","函馆本线","JR"],["yes","快速 AIRPORT","JR"],["no","札幌～小樽：円山経由","巴士"],["no","手65","巴士"],["no","札幌～岩内","巴士"],["no","钱函、桂冈线","巴士"],["no","札幌～小樽：北大経由","巴士"]],
    "1.11-A-0": [["yes","紫丁香、KAMUI","JR"],["yes","鄂霍次克","JR"],["yes","宗谷、SAROBETSU","JR"],["no","札幌～旭川","巴士"]],
    "1.11-A-1": [["no","66-空港経由旭岳線","巴士"],["no","67-東川・東神楽循環線","巴士"]],
    "1.11-A-6": [["no","旭岳缆车","缆车"]],
    "1.11-A-7": [["no","66-空港経由旭岳線","巴士"],["no","79- 空港線（駅⇔空港）直行","巴士"],["no","76-東神楽・東川循環線","巴士"]],
    "1.11-A-8": [["yes","紫丁香、KAMUI","JR"],["yes","函馆本线","JR"],["yes","鄂霍次克","JR"],["yes","宗谷、SAROBETSU","JR"],["no","札幌～旭川","巴士"],["no","80月寒本线","巴士"],["no","14花川南团地线","巴士"],["no","2系統","巴士"],["no","南54","巴士"],["no","南北线","地铁"],["no","东丰线","地铁"],["no","快速7","巴士"]],
    "1.11-B-4": [["no","南北线","地铁"]],
    "1.11-B-8": [["no","南北线","地铁"],["no","东西线","地铁"]],
    "1.11-after-0": [["no","东西线","地铁"],["no","南北线","地铁"],["no","61系統","巴士"],["no","55系統","巴士"],["no","南54","巴士"]],
    "1.12-3": [["yes","快速 AIRPORT","JR"]],
    "1.9-11": [["no","南北线","地铁"],["no","东丰线","地铁"],["no","61月寒东线","巴士"]],
    "1.9-3": [["yes","快速 AIRPORT","JR"]]
  };
  function coverageIcon(status) {
    var yes=status==='yes';
    return '<span class="coverage-mark '+status+'" role="img" aria-label="'+(yes?'周游券涵盖':'需另外付费')+'"><svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(yes?'M4 10l4 4 8-8':'M5 5l10 10M15 5L5 15')+'"/></svg></span>';
  }
  function coverageHTML(item) {
    var options=railCoverage[item.uid]; if(!options)return '';
    return '<span class="coverage-info" aria-label="札幌富良野周游券线路提示"><span class="coverage-list">'+options.map(function(opt){return '<span class="coverage-service '+opt[0]+'">'+coverageIcon(opt[0])+'<span class="coverage-name">'+ticketPointText(opt[1])+'</span>'+(opt[2]?'<span class="coverage-kind">'+esc(opt[2])+'</span>':'')+'</span>';}).join('')+'</span></span>';
  }
  function ticketPointText(point) {
    var end=point.match(/[\u3400-\u9fff]{2}$/);
    return end?esc(point.slice(0,-2))+'<span class="ticket-tail">'+esc(end[0])+'</span>':esc(point);
  }
  function transitTicketHTML(item) {
    var note = item.transport && item.transport !== '-' ? item.transport : '';
    var mode = '交通';
    if (/航班/.test(item.cat) || /航班/.test(note)) mode = '航班';
    else if (/JR/.test(note) && /巴士|公交|地铁/.test(note)) mode = '换乘';
    else if (/JR/.test(note)) mode = 'JR';
    else if (/巴士|公交/.test(note)) mode = '巴士';
    else if (/地铁|南北线|东西线|东丰线/.test(note)) mode = '地铁';
    else if (/缆车/.test(note)) mode = '缆车';
    else if (/步行/.test(note)) mode = '步行';
    var points = item.title.split('→').map(function (part) { return part.trim(); });
    var route = points.map(function (point) {
      return '<span class="ticket-point">' + ticketPointText(point) + '</span>';
    }).join('<span class="ticket-route-arrow" aria-hidden="true">→</span>');
    var flight = D.flights.find(function (f) { return item.action && item.action.indexOf(f.iata) !== -1; });
    var descriptor = flight ? flight.iata + (note ? ' · ' + note : '') : note;
    var coverage = coverageHTML(item);
    return '<div class="tl-item"><button type="button" class="journal-card transit-ticket' +
      (points.length > 2 ? ' multi-stop' : points.length === 1 ? ' one-stop' : '') + (coverage ? ' has-coverage coverage-B' : '') +
      '" data-uid="' + esc(item.uid) + '">' +
      '<span class="ticket-top"><span class="ticket-mode">' + transitIcon(mode) + '<span>' + mode + '</span></span>' +
      '<span class="ticket-time">' + esc(descriptor) + '</span><span class="ticket-chevron" aria-hidden="true">›</span></span>' +
      '<span class="ticket-route">' + route + '</span>' + coverage + '</button></div>';
  }

  function timelineItemHTML(item, idx) {
    if (isTransit(item) || item.uid === '1.9-11') return transitTicketHTML(item);
    var place = placeById(item.placeId);
    var photo = item.photo || (place && place.photo);
    var mode = photo ? 'journal-photo' : 'journal-text';
    var image = photo ? '<img class="journal-image" data-src="' + esc(localPhotoPath(photo)) + '" alt="">' : '';
    var transportText = item.transport && item.transport !== '-' ? item.transport : '';
    if (photo) transportText = transportText.replace(/^步行(\d+(?:[-–]\d+)?)分（([^）]+)）/, '步行 $1 分钟 · $2');
    var transport = transportText ? '<span class="journal-meta">' + ticketPointText(transportText) + '</span>' : '';
    return '<div class="tl-item"><button type="button" class="journal-card ' + mode + '" data-uid="' + esc(item.uid) + '">' +
      image + '<span class="journal-copy">' +
      '<span class="journal-number" aria-hidden="true">' + String(idx + 1).padStart(2, '0') + '</span>' +
      '<span class="journal-label"><strong>' + ticketPointText(item.title) + '</strong>' + transport + '</span>' +
      '<span class="journal-arrow" aria-hidden="true">›</span></span></button></div>';
  }

  function tripPageHTML() {
    var d = D.config.dates.find(function (x) { return x.key === state.day; });
    var items = getDayItems(state.day);
    var dayTitle = state.day === D.config.weatherDay ? (state.branch === 'A' ? '旭岳' : '札幌') : d.title;
    return topbarHTML('trip') + daysHTML() +
      '<div class="day-head">' +
        '<div class="day-title-row"><div class="title">' + dayTitle + '</div>' + weatherSwitchHTML() + '</div>' +
      '</div>' +
      '<div class="timeline">' + items.map(timelineItemHTML).join('') + '</div>' +
      tabbarHTML('trip');
  }

  /* ---------- 详情页 ---------- */
  function fanMarkSVG() {
    // 半把折扇：压在斜切弧上，米白扇面 + 金骨 + 扇钉
    return '<div class="fan-mark"><svg viewBox="0 0 132 66" xmlns="http://www.w3.org/2000/svg">' +
      '<g>' +
        '<path d="M66 62 L10 34 A62 62 0 0 1 122 34 Z" fill="#f4efe4" stroke="#bda06a" stroke-width="1"/>' +
        '<g stroke="#bda06a" stroke-width="0.9" fill="none">' +
          '<path d="M66 62 L10 34"/><path d="M66 62 L20 22"/><path d="M66 62 L34 13"/>' +
          '<path d="M66 62 L50 8"/><path d="M66 62 L66 6"/><path d="M66 62 L82 8"/>' +
          '<path d="M66 62 L98 13"/><path d="M66 62 L112 22"/><path d="M66 62 L122 34"/>' +
          '<path d="M18 42 A56 56 0 0 1 114 42" stroke-width="0.6" opacity="0.55"/>' +
        '</g>' +
        '<circle cx="66" cy="62" r="3" fill="#bda06a"/>' +
      '</g></svg></div>';
  }

  function curveSVG() {
    // 斜切弧：左低右高，中段下凹，米白纸切上来
    return '<div class="detail-curve"><svg viewBox="0 0 430 88" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M0 44 Q 130 40 200 62 Q 290 84 430 26 L430 88 L0 88 Z" fill="var(--paper)"/>' +
      '</svg></div>';
  }

  function findItemByUid(uid) {
    for (var day in D.itinerary) {
      var raw = D.itinerary[day];
      var arr = Array.isArray(raw) ? raw :
        (raw && typeof raw === 'object' ? [].concat(raw.before || [], raw.A || [], raw.B || []) : []);
      var f = arr.find(function (x) { return x.uid === uid; });
      if (f) return f;
    }
    return null;
  }

  function foodFeed() {
    return D.places.filter(function (p) {
      return p.area === state.city && (p.cat === '餐厅' || p.cat === '咖啡甜品') &&
        (!state.foodCat || p.foodType === state.foodCat);
    }).map(function (p) { return 'place-' + p.id; });
  }

  function detailFeed(uid) {
    if (state.feed && state.feed.indexOf(uid) >= 0) return state.feed;
    if (/^place-\d+$/.test(uid)) {
      var p = placeById(Number(uid.slice(6)));
      if (p) return D.places.filter(function (x) {
        return x.area === p.area && x.cat === p.cat;
      }).map(function (x) { return 'place-' + x.id; });
    }
    for (var day in D.itinerary) {
      var raw = D.itinerary[day];
      var lists = Array.isArray(raw) ? [raw] :
        [(raw.before || []).concat(raw.A || []), (raw.before || []).concat(raw.B || [])];
      var list = lists.find(function (items) {
        return items.some(function (x) { return x.uid === uid; });
      });
      if (list) return list.map(function (x) { return x.uid; });
    }
    return [uid];
  }

  function moveDetail(direction) {
    if (parseHash().page !== 'detail') return;
    var uid = parseHash().uid;
    var feed = detailFeed(uid);
    var index = feed.indexOf(uid);
    if (index < 0 || feed.length < 2) return;
    var next = (index + direction + feed.length) % feed.length;
    state.feed = feed;
    history.replaceState(null, '', '#detail/' + encodeURIComponent(feed[next]));
    render();
    var page = app.querySelector('.detail-page');
    if (page) page.classList.add(direction > 0 ? 'enter-next' : 'enter-prev');
  }

  const days='一二三四五六日';
  function week(p){
    if(SCHEDULES[p.id])return SCHEDULES[p.id].week.slice();
    const raw=p.hours||'';
    if(!raw||raw==='-')return [];
    if(!raw.includes('星期'))return Array(7).fill(raw.replace(/^每天\s*/,'').replaceAll('～','–'));
    const result=Array(7).fill('待核实');
    for(const line of raw.split('；')){
      const ix=Array.from(line.matchAll(/星期(.)/g),m=>days.indexOf(m[1]));
      const hours=line.slice(line.indexOf(' ')+1).replaceAll('～','–');
      if(line.includes('～星期')){
        for(let j=ix[0];;j=(j+1)%7){result[j]=hours;if(j===ix[1])break;}
      } else ix.forEach(j=>result[j]=hours);
    }
    return result;
  }
  const jp=()=>new Date(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())+'T00:00:00Z');
  function hours(p){
    const list=week(p),now=jp(),today=(now.getUTCDay()+6)%7;
    if(!list.length)return '';
    const dates=list.map((_,i)=>new Date(+now+(i-today)*86400000));
    dates.forEach((d,i)=>{
      const md=(d.getUTCMonth()+1)*100+d.getUTCDate(),day=d.getUTCDate();
      if(p.id===78 && i===2 && day>=8 && day<=14)list[i]='休息';
      if(p.id===56){
        if(i===4 && day>=22 && day<=28)list[i]='09:00–20:00';
        if((i===1 && day>=8 && day<=14)||md>=1229||md<=103)list[i]='休馆';
      }
      if(p.id===54 && (md>=1201||md<=331))list[i]='冬季闭园';
      if(p.id===59 && (md>=1228||md<=104))list[i]='休馆';
      // 成人日，行程周的节假日安排。
      if(d.getUTCFullYear()===2027){
        if(md===111 && p.id===44)list[i]=list[6];
        if(md===110 && [86,87,93].includes(p.id))list[i]=list[4];
        if(md===111 && [79,80,82,86,87,88,93].includes(p.id))list[i]=list[6];
        if(p.id===59 && md===111)list[i]='10:00–17:00';
        if(p.id===59 && md===112)list[i]='休馆';
      }
    });
    const label=i=>'周'+days[i];
    return '<details class="week" data-date="'+now.toISOString().slice(0,10)+'"><summary><span>今日 · '+label(today)+'</span><b>'+list[today]+'</b></summary>'+
      '<div class="schedule">'+list.map((x,i)=>'<div '+(i===today?'aria-current="date"':'')+'><span>'+label(i)+'</span><span>'+x+'</span></div>').join('')+'</div>'+
      '</details>';
  }
  function update(){
    const el=document.querySelector('.week');
    if(el && el.dataset.date!==jp().toISOString().slice(0,10)){
      const p=TRAVEL_DATA.places.find(x=>x.id===+el.parentElement.dataset.hours);
      if(p)el.outerHTML=hours(p);
    }
  }
  document.addEventListener('visibilitychange',update);
  setInterval(update,60000);

  function guide(p) {
    var entry = p && GUIDE[p.id];
    if (!entry || entry.menu) return '';
    return '<section class="local-guide"><h3>历史背景</h3><p>' + esc(entry.body) + '</p></section>';
  }

  function menuRow(p) {
    var entry = p && GUIDE[p.id];
    if (!entry || !entry.menu) return '';
    var dishes = entry.menu.map(function (dish) {
      return '<div class="menu-inline-item"><span class="menu-inline-name"><strong>' + esc(dish[0]) +
        '</strong><small lang="ja">' + esc(dish[2]) + '</small></span><span class="menu-inline-price">' +
        (dish[1] ? '¥' + esc(dish[1].replace(/\B(?=(\d{3})+(?!\d))/g, ',')) : '') + '</span></div>';
    }).join('');
    return '<div class="info-row menu-inline"><span class="k">推荐</span><div class="menu-inline-list">' + dishes + '</div></div>';
  }

  function hasCoordinates(place) {
    return place && Number.isFinite(Number(place.lat)) && Number.isFinite(Number(place.lng)) &&
      place.lat !== '' && place.lng !== '' && place.lat != null && place.lng != null &&
      Math.abs(Number(place.lat)) <= 90 && Math.abs(Number(place.lng)) <= 180;
  }

  function distanceMeters(origin, destination) {
    var rad = Math.PI / 180;
    var latitude = (destination.lat - origin.lat) * rad;
    var longitude = (destination.lng - origin.lng) * rad;
    var a = Math.sin(latitude / 2) ** 2 +
      Math.cos(origin.lat * rad) * Math.cos(destination.lat * rad) * Math.sin(longitude / 2) ** 2;
    return 12742000 * Math.asin(Math.sqrt(Math.min(1, Math.max(0, a))));
  }

  function nearbyFoodHTML(place) {
    if (!hasCoordinates(place) || place.cat === '餐厅' || place.cat === '咖啡甜品') return '';
    var ranked = D.places.filter(function (candidate) {
      return candidate.id !== place.id && hasCoordinates(candidate) &&
        (candidate.cat === '餐厅' || candidate.cat === '咖啡甜品');
    }).map(function (candidate) {
      return { place: candidate, distance: distanceMeters(place, candidate) };
    }).sort(function (a, b) { return a.distance - b.distance; });

    function group(category, label) {
      var matches = ranked.filter(function (entry) {
        return entry.place.cat === category;
      }).slice(0, 3);
      if (!matches.length) return '';
      return '<div class="nearby-group"><h4>' + label + '</h4>' + matches.map(function (entry) {
        var p = entry.place;
        var distance = entry.distance < 1000 ? '约 ' + Math.max(10, Math.round(entry.distance / 10) * 10) + ' 米' : '约 ' + (entry.distance / 1000).toFixed(1) + ' 公里';
        return '<button class="nearby-card" data-nearby-pid="' + p.id + '">' +
          '<img class="nearby-image" data-src="' + esc(localPhotoPath(p.photo)) + '" alt="">' +
          '<span class="nearby-text"><strong>' + esc(p.name) + '</strong><small>' + esc(p.foodType || p.cat) + '</small></span>' +
          '<span class="nearby-distance">' + distance + '</span><span class="nearby-chevron" aria-hidden="true">›</span></button>';
      }).join('') + '</div>';
    }

    var content = group('餐厅', '正餐') + group('咖啡甜品', '咖啡 · 甜点');
    return content ? '<section class="nearby-food" aria-label="附近美食"><div class="nearby-heading"><h3>附近美食</h3><small>直线距离</small></div>' + content + '</section>' : '';
  }

  function photoAttributionHTML(photo) {
    var license = photo.license.match(/^CC (BY(?:-SA)?) ([0-9.]+)$/);
    var licenseURL = license ? 'https://creativecommons.org/licenses/' + license[1].toLowerCase() + '/' + license[2] + '/' : photo.source;
    return '<div class="photo-attribution"><a href="' + esc(photo.source) +
      '" target="_blank" rel="noopener noreferrer">' + esc(photo.author + ' · Wikimedia Commons') +
      '</a><span> · </span><a href="' + esc(licenseURL) +
      '" target="_blank" rel="noopener noreferrer">' + esc(photo.license) + '</a></div>';
  }

  function terminalDestination(item) {
    var last = item.title.split('→').pop().trim();
    var aliases = {
      '小樽站':'JR Otaru Station, Inaho, Otaru, Hokkaido',
      '旭川站':'Asahikawa Station, Hokkaido',
      '旭岳':'Asahidake Ropeway, Higashikawa, Hokkaido',
      '行李直接寄存三井花园':'三井花园饭店札幌',
      '三井花园饭店入住':'三井花园饭店札幌',
      '东京羽田T2':'Haneda Airport Terminal 2, Tokyo, Japan',
      '香港T1':'Hong Kong International Airport Terminal 1',
      '新千岁':'新千岁机场'
    };
    return aliases[last] || last;
  }
  function navigationURL(item, place) {
    var destination;
    if (isTransit(item) && item.title.indexOf('→') >= 0) {
      var terminal = terminalDestination(item);
      place = D.places.find(function (p) { return p.name === terminal; });
      if (!place) destination = terminal;
    }
    if (!destination && place) {
      destination = place.address && !/坐标图钉/.test(place.address) ? (place.orig || place.name) + ' ' + place.address : hasCoordinates(place) ? place.lat + ',' + place.lng : place.orig || place.name;
    }
    return 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(destination || '');
  }

  function detailPageHTML() {
    var item = state.detail.item;
    var place = state.detail.place;
    var transit = isTransit(item);
    // 交通项只使用与出发点名称匹配的地点资料。
    if (transit && place && item.title.indexOf(place.name) !== 0) place = null;
    var title = transit ? item.title : (place ? place.name : item.title);
    var photo = (place && window.TRAVEL_PHOTOS && window.TRAVEL_PHOTOS[place.id]) || null;
    var src = (photo && photo.photo) || (place && place.photo) || item.photo || '';
    var address = place ? place.address : '';
    // 原始地址与城市明显冲突时不展示，保留原始数据供核对。
    if (place && /千岁/.test(place.area || '') && /Sapporo|札幌/i.test(address)) address = '';
    var note = (place && place.note) || item.note || '';
    var detailFlight = D.flights.find(function(f){return item.action && item.action.indexOf(f.iata) !== -1;});
    var rows = [];
    function row(label, value) {
      if (value && value !== '-') rows.push('<div class="info-row"><span class="k">' + label + '</span><span class="v">' + esc(value) + '</span></div>');
    }
    if (!detailFlight) {
      row('Tips', note);
      if (transit || !place) row('安排', item.action);
      if (transit || !place) row('交通', item.transport);
    }
    if (place) { var timetable=hours(place);
      if(timetable) rows.push('<div class="info-row"><span class="k">营业</span><div class="hours" data-hours="'+place.id+'">'+timetable+'</div></div>');
      var menu = menuRow(place);
      if (menu) rows.push(menu);
      row('费用', place.price); }
    else { row('时间', item.hours); row('费用', item.price); }
    var official = place && place.websiteUrl ? '<a class="official-link" href="' + esc(place.websiteUrl) +
      '" target="_blank" rel="noopener noreferrer" aria-label="商家官网"><span><span class="official-word">官网</span><span aria-hidden="true">↗</span></span></a>' : '';
    return '<div class="detail-page">' +
      '<div class="detail-hero">' + heroHTML(src) +
        '<button class="back" id="btnBack" aria-label="返回"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '</div>' +
      '<div class="detail-paper"><div class="eyebrow">HOKKAIDO · 2027</div>' +
        '<div class="detail-title-row"><h2 class="d-title">' + esc(title) + '</h2>' + official + '</div>' +
        (place && place.orig && place.orig !== title ? '<button class="d-orig copy-name" data-copy-name="' + esc(place.orig) + '" aria-label="复制原名">' + esc(place.orig) + '</button>' : '') +
        (address ? '<button class="address-copy" id="btnCopy" aria-label="点击复制地址"><span class="address-icon">⌖</span><span>' + esc(address) + '</span><span class="copy-hint" aria-live="polite"></span></button>' : '') +
        (transit && item.title.indexOf('→') >= 0 || place && (place.lat && place.lng || address) ? '<div class="detail-actions"><a class="btn-main" id="btnNav" href="' + esc(navigationURL(item, place)) + '">' + (transit && item.title.indexOf('→') >= 0 ? '导航至终点站' : '导航前往') + '</a></div>' : '') +
        (detailFlight ? detailFlightHTML(detailFlight) : '') +
        (rows.length ? '<div class="info-grid">' + rows.join('') + '</div>' : '') +
        nearbyFoodHTML(place) +
        guide(place) +
      '</div></div>';
  }

  /* ---------- 餐饮页 ---------- */
  function citiesWithFood() {
    var set = {};
    D.places.forEach(function (p) {
      if (p.cat === '餐厅' || p.cat === '咖啡甜品') set[p.area] = 1;
    });
    return Object.keys(set);
  }
  function foodTypesForCity(city) {
    var set = {};
    D.places.forEach(function (p) {
      if (p.area === city && (p.cat === '餐厅' || p.cat === '咖啡甜品') && p.foodType) set[p.foodType] = 1;
    });
    return Object.keys(set);
  }

  function foodPageHTML() {
    var cities = ['札幌市', '小樽市'].filter(function (c) { return citiesWithFood().indexOf(c) >= 0; });
    if (cities.indexOf(state.city) < 0) state.city = cities[0];
    var types = foodTypesForCity(state.city);
    if (state.foodCat && types.indexOf(state.foodCat) < 0) state.foodCat = null;

    var list = D.places.filter(function (p) {
      return p.area === state.city &&
        (p.cat === '餐厅' || p.cat === '咖啡甜品') &&
        (!state.foodCat || p.foodType === state.foodCat);
    });

    return topbarHTML('food') +
      '<section class="food-filters"><div class="city-tabs" aria-label="城市">' + cities.map(function (c) {
        return '<button class="city-tab ' + (c === state.city ? 'active' : '') + '" data-city="' + esc(c) + '">' + esc(c.replace('市','')) + '</button>';
      }).join('') + '</div>' +
      '<div class="cats" aria-label="餐饮分类">' +
        '<button class="cat-pill ' + (!state.foodCat ? 'active' : '') + '" data-cat="">全部</button>' +
        types.map(function (t) {
          return '<button class="cat-pill ' + (t === state.foodCat ? 'active' : '') + '" data-cat="' + esc(t) + '">' + esc(t) + '</button>';
        }).join('') +
      '</div></section>' +
      '<div class="food-list">' + (list.length ? list.map(function (p) {
        return '<div class="food-card" data-pid="' + p.id + '">' +
          '<img class="fimg" data-src="' + esc(p.photo || '') + '" alt="">' +
          '<div class="fi">' +
            '<div class="fn">' + esc(p.name) + '</div>' +
            '<div class="fm">' + esc(p.foodType || p.cat) + ' · ' + esc(p.area.replace('市','')) + '</div>' +
          '</div>' +
        '</div>';
      }).join('') : '<div style="padding:30px;text-align:center;color:var(--ink-3)">该分类暂无地点</div>') + '</div>' +
      tabbarHTML('food');
  }

  /* ---------- 航班页 ---------- */
  function durText(f) {
    function m(t) { var a = t.split(':'); return (+a[0]) * 60 + (+a[1]); }
    var depOffset = f.key === 'me_out' ? 8 : 9;
    var arrOffset = f.key === 'me_back' ? 8 : 9;
    var diff = m(f.arrTime) - arrOffset * 60 - (m(f.depTime) - depOffset * 60);
    if (diff < 0) diff += 1440;
    return Math.floor(diff / 60) + 'h' + (diff % 60 ? (diff % 60) + 'm' : '');
  }
  function detailFlightHTML(f) {
    var date = f.date.split('-');
    var dateText = Number(date[1]) + '月' + Number(date[2]) + '日 ' + (f.dateLabel.split(' ')[1] || '');
    var direction = f.key.indexOf('out') !== -1 ? '去程' : '返程';
    var carrier = f.iata.indexOf('HB') === 0 ? '大湾区航空' : '北海道航空';
    var icon = transitIcon('航班');
    return '<section class="detail-flight-card '+(f.who==='我'?'mine':'piggy')+'" aria-label="航班信息">'+
      '<div class="df-header"><div class="df-identity"><span class="df-carrier">'+esc(carrier)+'</span><strong>'+esc(f.iata)+'</strong></div>'+
      '<div class="df-meta"><span class="df-person">'+esc(f.who)+'</span><span>'+esc(dateText)+' · '+direction+'</span></div></div>'+
      '<div class="df-route"><div class="df-end df-depart"><span class="df-end-label">出发</span><strong>'+esc(f.depTime)+'</strong><span class="df-station">'+ticketPointText(f.dep)+'</span></div>'+
      '<div class="df-middle"><span>'+esc(durText(f))+'</span><div class="df-line"><i></i>'+icon+'<i></i></div><span>直飞</span></div>'+
      '<div class="df-end df-arrive"><span class="df-end-label">抵达</span><strong>'+esc(f.arrTime)+'</strong><span class="df-station">'+ticketPointText(f.arr)+'</span></div></div>'+
      '</section>';
  }
  function flightCardHTML(f) {
    var mine = f.who === '我';
    var date = f.date.split('-');
    var weekday = f.dateLabel.split(' ')[1] || '';
    var dateText = Number(date[1]) + '月' + Number(date[2]) + '日 ' + weekday;
    var isOut = f.key.indexOf('out') !== -1;
    return '<div class="flight-card new-flight ' + (mine ? 'mine' : 'piggy') + '">' +
      '<div class="new-fc-header"><span class="new-flight-who">' + esc(f.who) + '</span><strong>' + esc(f.iata) + '</strong>' +
      '<span class="new-flight-date">' + esc(dateText) + '</span><span class="new-flight-direction">' + (isOut ? '去程' : '返程') + '</span></div>' +
      '<div class="new-fc-route"><div class="new-fc-end"><strong>' + esc(f.depTime) + '</strong><span>' + esc(f.dep) + '</span></div>' +
      '<div class="new-fc-middle"><span>' + durText(f) + '</span><div class="new-fc-line"><i></i><b aria-hidden="true">✈</b></div><span>直飞</span></div>' +
      '<div class="new-fc-end"><strong>' + esc(f.arrTime) + '</strong><span>' + esc(f.arr) + '</span></div></div></div>';
  }

  function flightPageHTML() {
    var groups = ['我', '小猪'].map(function (who) {
      var flights = D.flights.filter(function (f) { return f.who === who; })
        .sort(function (a, b) { return a.date.localeCompare(b.date); });
      return '<section class="flight-deck ' + (who === '小猪' ? 'piggy' : 'mine') + '">' +
        '<h2>' + esc(who) + '</h2>' + flights.map(flightCardHTML).join('') + '</section>';
    }).join('');
    return topbarHTML('flight') + '<div class="flight-list new-flight-list">' + groups + '</div><section id="jr-guide" class="jr-guide"></section>' + tabbarHTML('flight');
  }

  /* ---------- 路由 & 渲染 ---------- */
  function parseHash() {
    var h = location.hash.replace(/^#\/?/, '');
    if (h.indexOf('detail/') === 0) {
      var uid = decodeURIComponent(h.slice(7));
      return { page: 'detail', uid: uid };
    }
    if (h === 'food') return { page: 'food' };
    if (h === 'flight') return { page: 'flight' };
    return { page: 'trip' };
  }

  function render() {
    var r = parseHash();
    var html, scrollTop = 0;
    if (r.page !== 'detail') state.feed = null;

    if (r.page === 'detail') {
      var item = findItemByUid(r.uid);
      var place = item ? placeById(item.placeId) : null;
      if (!item && /^place-\d+$/.test(r.uid)) {
        place = placeById(Number(r.uid.slice(6)));
        if (place) item = { title: place.name, cat: place.cat, photo: place.photo, note: place.note, placeId: place.id };
      }
      if (!item) { location.hash = 'trip'; return; }
      state.detail = { item: item, place: place };
      html = detailPageHTML();
    } else if (r.page === 'food') {
      html = foodPageHTML();
    } else if (r.page === 'flight') {
      html = flightPageHTML();
    } else {
      html = tripPageHTML();
      scrollTop = state.scrollY; // 返回行程页恢复滚动
    }

    app.innerHTML = html;
    app.classList.toggle('is-detail', r.page === 'detail');
    bindAllImages(app);
    if (r.page === 'flight' && window.renderJRGuide) window.renderJRGuide();
    if (r.page === 'detail') {
      initPhotoCarousel();
      var saved = history.state && history.state.nearbyReturn;
      if (saved && saved.hash === location.hash) {
        var week = app.querySelector('.week');
        if (week && saved.weekOpen) week.open = true;
        scrollTop = saved.scrollY;
      }
    }
    if (r.page === 'food') {
      var selected = app.querySelector('.cats .active');
      if (selected) {
        var cats = selected.parentElement;
        cats.scrollLeft = Math.max(0, selected.offsetLeft - cats.offsetLeft - (cats.clientWidth - selected.offsetWidth) / 2);
      }
    }
    window.scrollTo(0, scrollTop);
  }

  // 记住行程页滚动位置
  window.addEventListener('scroll', function () {
    if (parseHash().page === 'trip') state.scrollY = window.scrollY;
  }, { passive: true });

  /* ---------- 事件委托 ---------- */
  document.addEventListener('click', function (e) {
    var t;


    if (e.target.closest('[data-theme-toggle]')) {
      var nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      try { localStorage.setItem('theme', nextTheme); } catch (err) {}
      return;
    }

    // 底部标签
    t = e.target.closest('[data-tab]');
    if (t) { state.scrollY = 0; location.hash = t.dataset.tab; return; }

    // 日期
    t = e.target.closest('[data-day]');
    if (t) { state.day = t.dataset.day; state.scrollY = 0; location.hash = ''; render(); return; }

    // 天气分支
    t = e.target.closest('[data-branch]');
    if (t) { state.branch = t.dataset.branch; state.scrollY = 0; render(); return; }

    // 城市
    t = e.target.closest('[data-city]');
    if (t) { var cityY = window.scrollY; state.city = t.dataset.city; state.foodCat = null; render(); window.scrollTo(0, cityY); return; }

    // 餐饮分类
    t = e.target.closest('[data-cat]');
    if (t) { var foodY = window.scrollY; state.foodCat = t.dataset.cat || null; render(); window.scrollTo(0, foodY); return; }

    // 行程项进详情
    t = e.target.closest('[data-uid]');
    if (t) {
      state.feed = getDayItems(state.day).map(function (x) { return x.uid; });
      location.hash = 'detail/' + encodeURIComponent(t.dataset.uid);
      return;
    }

    // 从附近美食进入餐厅，并在返回时恢复当前地点阅读位置。
    t = e.target.closest('[data-nearby-pid]');
    if (t) {
      var week = app.querySelector('.week');
      history.replaceState(Object.assign({}, history.state, {
        nearbyReturn: { hash: location.hash, scrollY: window.scrollY, weekOpen: Boolean(week && week.open) }
      }), '', location.href);
      state.feed = Array.from(app.querySelectorAll('[data-nearby-pid]'), function (button) {
        return 'place-' + button.dataset.nearbyPid;
      });
      location.hash = 'detail/place-' + t.dataset.nearbyPid;
      return;
    }

    // 餐饮卡片进详情（用第一个关联地点或按名字找）
    t = e.target.closest('[data-pid]');
    if (t) {
      var p = placeById(+t.dataset.pid);
      state.feed = foodFeed();
      var synthUid = 'place-' + p.id;
      state.detail = { item: { title: p.name, cat: p.cat, photo: p.photo, note: p.note, placeId: p.id }, place: p };
      location.hash = 'detail/' + synthUid;
      return;
    }

    // 返回
    if (e.target.closest('#btnBack')) { history.back(); return; }

    // 以普通链接交给地图或浏览器，保存当前详情用于返回恢复。
    if (e.target.closest('#btnNav')) {
      var week = app.querySelector('.week');
      var snapshot = { hash:location.hash, scrollY:window.scrollY, weekOpen:Boolean(week && week.open), day:state.day, branch:state.branch, city:state.city, foodCat:state.foodCat, feed:state.feed, tripScroll:state.scrollY };
      try { sessionStorage.setItem('travel-map-return', JSON.stringify(snapshot)); } catch (err) {}
      history.replaceState(Object.assign({},history.state,{mapReturn:snapshot}), '', location.href);
      return;
    }

    // 复制地址
    var copyName = e.target.closest('[data-copy-name]');
    if (e.target.closest('#btnCopy') || copyName) {
      var addr = copyName ? copyName.dataset.copyName : (state.detail.place ? state.detail.place.address : '');
      if (!addr) return;
      var done = function () {
        if (copyName) {
          copyName.classList.add('copied');
          setTimeout(function () { copyName.classList.remove('copied'); }, 1500);
          return;
        }
        var b = document.querySelector('#btnCopy .copy-hint');
        if (b) { b.textContent = '已复制'; setTimeout(function () { b.textContent = ''; }, 1500); }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).then(done, fallbackCopy);
      } else fallbackCopy();
      function fallbackCopy() {
        var ta = document.createElement('textarea');
        ta.value = addr; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (err) {}
        document.body.removeChild(ta);
      }
      return;
    }
  });

  // 横向滑动切换详情，保留纵向阅读和屏幕边缘返回手势。
  var touchStart = null;
  document.addEventListener('touchstart', function (e) {
    if (parseHash().page !== 'detail' || document.querySelector('.photo-dialog[open]') || e.touches.length !== 1 ||
        e.target.closest('button, a, input, textarea, .photo-carousel')) { touchStart = null; return; }
    var t = e.touches[0];
    if (t.clientX < 24 || t.clientX > window.innerWidth - 24) { touchStart = null; return; }
    touchStart = { x: t.clientX, y: t.clientY };
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (!touchStart || !e.changedTouches.length) return;
    var t = e.changedTouches[0];
    var dx = t.clientX - touchStart.x, dy = t.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) moveDetail(dx < 0 ? 1 : -1);
  }, { passive: true });
  document.addEventListener('touchcancel', function () { touchStart = null; }, { passive: true });
  document.addEventListener('keydown', function (e) {
    if (parseHash().page !== 'detail' || document.querySelector('.photo-dialog[open]') ||
        /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      moveDetail(e.key === 'ArrowLeft' ? -1 : 1);
    }
  });

  window.addEventListener('hashchange', render);

  /* ---------- 主题切换 ---------- */
  function initTheme() {
    var saved;
    try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (saved) document.documentElement.setAttribute('data-theme', saved);
    else {
      var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
      document.documentElement.setAttribute('data-theme', prefersLight ? 'light' : 'dark');
    }
  }

  function restoreMapReturn() {
    var saved = history.state && history.state.mapReturn;
    if (!saved) { try { saved = JSON.parse(sessionStorage.getItem('travel-map-return')); } catch (err) {} }
    if (!saved || saved.hash !== location.hash) return false;
    var restored = Object.assign({}, history.state); delete restored.mapReturn;
    history.replaceState(restored, '', location.href);
    try { sessionStorage.removeItem('travel-map-return'); } catch (err) {}
    state.day = saved.day; state.branch = saved.branch; state.city = saved.city; state.foodCat = saved.foodCat; state.feed = saved.feed; state.scrollY = saved.tripScroll;
    render();
    var week = app.querySelector('.week'); if (week && saved.weekOpen) week.open = true;
    requestAnimationFrame(function () { window.scrollTo(0, saved.scrollY); });
    return true;
  }
  function restoreVisiblePage() {
    if (!restoreMapReturn() && !app.firstElementChild) render();
  }
  window.addEventListener('pageshow', restoreVisiblePage);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) restoreVisiblePage(); });
  initTheme();
  if (!restoreMapReturn()) render();
})();
