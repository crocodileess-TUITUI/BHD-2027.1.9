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
    carousel.addEventListener('click', function (e) {
      var button = e.target.closest('[data-photo-index]');
      if (button) { step(Number(button.dataset.photoIndex) - index); return; }
      if (e.target.closest('.photo-zoom, .photo-slide img')) {
        var img = track.children[index].querySelector('img');
        if (!img || !img.getAttribute('data-src')) return;
        var dialog = document.createElement('dialog');
        dialog.className = 'photo-dialog';
        dialog.innerHTML = '<button aria-label="关闭照片">×</button><img alt="放大照片">';
        var large = dialog.querySelector('img');
        large.setAttribute('data-src', img.getAttribute('data-src'));
        document.body.appendChild(dialog);
        bindImg(large);
        if (dialog.showModal) dialog.showModal();
        else dialog.setAttribute('open', '');
        function closePhoto() { if (dialog.close) dialog.close(); else dialog.remove(); }
        dialog.querySelector('button').addEventListener('click', closePhoto);
        dialog.addEventListener('click', function (event) { if (event.target === dialog) closePhoto(); });
        dialog.addEventListener('close', function () { dialog.remove(); });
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
      return arr;
    }
    return [];
  }

  /* ---------- 顶部 + 日期条 ---------- */
  function headerArt(tab) {
    if (tab === 'food') {
      return '<div class="winter-landscape theme-art" aria-hidden="true"><svg viewBox="0 0 400 90" preserveAspectRatio="xMidYMid slice">' +
        '<path fill="#b8cddd" d="M0 68Q70 44 150 62T310 50T400 56V90H0Z"/>' +
        '<g fill="none" stroke="#779ab4" stroke-width="2.5" stroke-linecap="round">' +
        '<path d="M208 45q4-12 0-20 M228 43q5-13 0-23 M248 45q4-10 0-18"/>' +
        '<path d="M181 52h91q-8 25-45 25t-46-25z M265 46l39-22 M271 49l41-18"/></g>' +
        '<path fill="#d8e5ef" d="M0 80Q95 68 170 81T320 76T400 72V90H0Z"/></svg></div>';
    }
    if (tab === 'flight') {
      return '<div class="winter-landscape theme-art" aria-hidden="true"><svg viewBox="0 0 400 90" preserveAspectRatio="xMidYMid slice">' +
        '<path fill="#b8cddd" d="M0 66Q75 43 152 65T300 54T400 50V90H0Z"/>' +
        '<path d="M20 71Q125 16 257 38" stroke="#779ab4" stroke-width="2" stroke-dasharray="5 6" fill="none"/>' +
        '<path fill="#779ab4" d="M270 31l-21 8-13-10-6 2 9 12-14 6-9-5-4 2 10 10 23-6 12 13 6-2-7-15 16-9q6-5-2-6z"/>' +
        '<path fill="#d8e5ef" d="M0 81Q95 68 170 81T320 76T400 72V90H0Z"/></svg></div>';
    }
    return '';
  }
  function topbarHTML(activeTab) {
    var titles = { trip: '北海道手记', food: '餐饮', flight: '航班' };
    var t = titles[activeTab] || '行程';
    return '' +
      '<div class="topbar">' +
        '<button class="theme-toggle" data-theme-toggle aria-label="切换日间夜间模式">◐</button>' +
        '<div class="eyebrow">HOKKAIDO · 2027</div>' +
        '<h1>' + t + '</h1>' +
        '<div class="sub">札幌 / 小樽　2027.01.09 - 01.12</div>' +
        (activeTab === 'trip' ? '<div class="winter-landscape" aria-hidden="true"><svg viewBox="0 0 400 90" preserveAspectRatio="none"><path fill="#b8cddd" d="M0 72L45 43 69 58 122 12 159 51 194 29 239 62 285 18 333 52 370 32 400 49V90H0Z"/><path fill="#f4f8fb" d="M82 47L122 12 159 51 133 39 121 27 108 40Z M253 48L285 18 320 44 296 37 283 29Z"/><path fill="#90aec5" d="M0 75Q55 59 105 69T216 67T325 65T400 58V90H0Z"/><path fill="#d8e5ef" d="M0 80Q60 70 125 78T255 74T400 72V90H0Z"/></svg></div>' : '') +
        headerArt(activeTab) +
      '</div>';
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
      { k: 'flight', ic: '✈', lb: '航班' }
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

  function timelineItemHTML(item, idx) {
    var key = item.cat && /景点|餐厅|酒店/.test(item.cat);
    var dot = '<span class="tl-dot"></span>';
    var inner;

    if (item.photo) {
      if (isTransit(item)) {
        inner = '<div class="card-transit" data-uid="' + item.uid + '">' +
          '<img class="thumb" data-src="' + esc(item.photo) + '" alt="">' +
          '<div class="ti">' +
            '<div class="route">' + esc(item.title) + '</div>' +
            '<div class="way">' + esc(item.transport || '') + '</div>' +
            '<div class="act">' + esc(item.action || '') + '</div>' +
          '</div>' +
          '<span class="arrow">›</span>' +
        '</div>';
      } else {
        inner = '<div class="card-photo" data-uid="' + item.uid + '">' +
          '<div class="frame"><img data-src="' + esc(item.photo) + '" alt=""></div>' +
          '<div class="cap">' +
            '<div class="ttl">' + esc(item.title) + '</div>' +
            (item.transport && item.transport !== '-' ? '<div class="meta">' + esc(item.transport) + '</div>' : '') +
          '</div>' +
        '</div>';
      }
    } else {
      inner = '<div class="card-line" data-uid="' + item.uid + '">' +
        '<div class="ttl">' + esc(item.title) + '</div>' +
        (item.transport && item.transport !== '-' ? '<div class="meta">' + esc(item.transport) + '</div>' : '') +
      '</div>';
    }

    return '<div class="tl-item ' + (key ? 'key' : '') + '">' + dot + inner + '</div>';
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
    var rows = [];
    function row(label, value) {
      if (value && value !== '-') rows.push('<div class="info-row"><span class="k">' + label + '</span><span class="v">' + esc(value) + '</span></div>');
    }
    row('Tips', note);
    if (transit || !place) row('安排', item.action);
    if (transit || !place) row('交通', item.transport);
    if (place) { row('营业', place.hours); row('费用', place.price); }
    else { row('时间', item.hours); row('费用', item.price); }
    var credit = photo ? '<p class="photo-credit"><a href="' + esc(photo.source) + '" target="_blank" rel="noopener noreferrer">' + esc(photo.author + ' · ' + photo.license + ' · Wikimedia Commons') + '</a></p>' : '';
    var links = [];
    var externalIcon = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 5h6v6 M19 5l-9 9 M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/></svg>';
    if (place) {
      if (place.websiteUrl) links.push('<a href="' + esc(place.websiteUrl) + '" target="_blank" rel="noopener noreferrer">商家官网 ' + externalIcon + '</a>');
      if (place.bookingUrl) links.push('<a href="' + esc(place.bookingUrl) + '" target="_blank" rel="noopener noreferrer">购票 / 预约 ' + externalIcon + '</a>');
    }
    return '<div class="detail-page">' +
      '<div class="detail-hero">' + heroHTML(src) +
        '<button class="back" id="btnBack" aria-label="返回"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '</div>' +
      '<div class="detail-paper"><div class="eyebrow">HOKKAIDO · 2027</div>' +
        '<h2 class="d-title">' + esc(title) + '</h2>' +
        (place && place.orig && place.orig !== title ? '<button class="d-orig copy-name" data-copy-name="' + esc(place.orig) + '" aria-label="复制原名">' + esc(place.orig) + '</button>' : '') +
        (address ? '<button class="address-copy" id="btnCopy" aria-label="点击复制地址"><span class="address-icon">⌖</span><span>' + esc(address) + '</span><span class="copy-hint" aria-live="polite"></span></button>' : '') +
        (transit && item.title.indexOf('→') >= 0 || place && (place.lat && place.lng || address) ? '<div class="detail-actions"><button class="btn-main" id="btnNav">' + (transit ? '导航至出发点' : '导航前往') + '</button></div>' : '') +
        (rows.length ? '<div class="info-grid">' + rows.join('') + '</div>' : '') +
        (links.length ? '<div class="detail-resources">' + links.join('') + '</div>' : '') + credit +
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
  function flightCardHTML(f) {
    var mine = f.who === '我';
    var date = f.date.split('-');
    var weekday = f.dateLabel.split(' ')[1] || '';
    var fullDate = date[0] + '年' + Number(date[1]) + '月' + Number(date[2]) + '日';
    return '<div class="flight-card ' + (mine ? 'mine' : 'piggy') + '">' +
      '<div class="fc-header"><strong class="fc-number">' + esc(f.iata) + '</strong>' +
        '<div class="fc-meta"><span class="fc-date">' + esc(fullDate) + '</span><span class="fc-week">' + esc(weekday) + '</span></div></div>' +
      '<div class="fc-times">' +
        '<div class="fc-time"><div class="t">' + f.depTime + '</div><div class="code">' + esc(f.dep) + '</div></div>' +
        '<div class="fc-mid"><div class="dur">' + durText(f) + '</div><div class="line"></div><div class="dur">直飞</div></div>' +
        '<div class="fc-time"><div class="t">' + f.arrTime + '</div><div class="code">' + esc(f.arr) + '</div></div>' +
      '</div>' +
    '</div>';
  }
  function flightPageHTML() {
    return topbarHTML('flight') +
      '<div class="flight-list">' +
        ['我', '小猪'].map(function (who) {
          return '<div class="flight-group ' + (who === '我' ? 'mine' : 'piggy') + '" role="group" aria-label="' + (who === '我' ? '旅客一' : '小猪') + '">' +
            D.flights.filter(function (f) { return f.who === who; }).sort(function (a,b) { return a.date.localeCompare(b.date); }).map(flightCardHTML).join('') +
          '</div>';
        }).join('') +
      '</div>' +
      tabbarHTML('flight');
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
    if (r.page === 'detail') initPhotoCarousel();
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
    if (t) { var foodY = window.scrollY; var catsX = t.parentElement.scrollLeft; state.foodCat = t.dataset.cat || null; render(); var cats = document.querySelector('.cats'); if (cats) cats.scrollLeft = catsX; window.scrollTo(0, foodY); return; }

    // 行程项进详情
    t = e.target.closest('[data-uid]');
    if (t) {
      state.feed = getDayItems(state.day).map(function (x) { return x.uid; });
      location.hash = 'detail/' + encodeURIComponent(t.dataset.uid);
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

    // 导航
    if (e.target.closest('#btnNav')) {
      var pl = state.detail.place;
      var detailItem = state.detail.item;
      if (isTransit(detailItem) && detailItem.title.indexOf('→') >= 0) {
        var departure = detailItem.title.split('→')[0].trim();
        var origin = D.places.find(function (p) { return p.name === departure || p.name.replace(/（.*?）/g, '') === departure; });
        var map = origin && origin.mapUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(departure);
        window.open(map, '_blank', 'noopener');
        return;
      }
      if (pl && pl.mapUrl) {
        window.open(pl.mapUrl, '_blank', 'noopener');
      } else if (pl && pl.lat && pl.lng) {
        var url = 'https://www.google.com/maps/search/?api=1&query=' + pl.lat + ',' + pl.lng;
        window.open(url, '_blank');
      } else if (pl && pl.address) {
        window.open('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(pl.address), '_blank');
      }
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

  initTheme();
  render();
})();
