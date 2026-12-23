(()=>{
const official='https://www.jrhokkaido.co.jp/global/cn/ticket/railpass/';
const reserve='https://www.jrhokkaido.co.jp/global/cn/ticket/reservation/index.html';
const fare='https://www.jrhokkaido.co.jp/global/cn/ticket/regular/index.html';
const airport='https://www.jrhokkaido.co.jp/global/cn/travel/airport.html';
const sources=`<div class="jr-source">官方资料 · <a href="${official}">券种与使用规则</a> · <a href="${reserve}">在线预约与取票</a> · <a href="https://www.eki-net.com/en/jreast-train-reservation/Top/Index">JR 在线预订</a></div>`;
const icons={train:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="3" width="14" height="15" rx="4"/><path d="M5 11h14M8 18l-2 3m10-3 2 3M8 15h1m6 0h1"/></svg>',map:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 5l6-2 6 3 6-2v15l-6 2-6-3-6 2zM9 3v15m6-12v15"/></svg>'};
const photos={1:'周游券、指定席券与说明书',2:'指定席车票：日期、车次、车厢、座位',3:'机场到地下一层，沿 JR Train 指示',4:'沿 JR 标识继续前进',5:'前往 JR 外籍旅客服务处',6:'抵达外国旅客服务窗口',7:'机场机器办理区域参考',8:'札幌站西口兑换路线',9:'已持实体券：指定席售票机操作参考（旧版界面）',10:'在线预订后领取票券参考（旧版界面）'};
const guidePhotos=(label,ids)=>`<section class="jr-photo-group"><h4>${label}</h4>${ids.map(id=>`<figure><img src="images/jr-guide/${id}.jpg" alt="${photos[id]}" data-jr-img="${id}" width="${id===2?1491:id===8?1440:1080}" height="${id===2?1080:id===8?1920:1440}" loading="lazy"><figcaption>${photos[id]}</figcaption></figure>`).join('')}</section>`;
const passes={furano:'札幌—富良野区域券（4日）',nobori:'札幌—登别区域券（4日）'};
const metro='https://www.city.sapporo.jp/st/s109/23591.html';
const bus='https://www.jrhokkaidobus.com/timetable/time/';
const routes=[
 {type:'JR',name:'Airport 快速',stops:['新千岁机场','南千岁','札幌','小樽'],desc:'机场联络快速列车，部分班次通往小樽。自由席无需预约，4号车厢指定席。',valid:['furano','nobori'],url:airport},
 {type:'JR',name:'函馆本线普通列车',stops:['札幌','手稻','钱函','小樽'],desc:'钱函请选择确认停靠的普通车；自由席无需预约。',valid:['furano','nobori'],url:airport},
 {type:'JR',name:'Kamui / Lilac 道内特急',stops:['札幌','岩见泽','泷川','深川','旭川'],desc:'札幌—旭川长途特急；全部指定席，乘车前划位。',valid:['furano'],partial:{nobori:['札幌','岩见泽']},url:official},
 {type:'JR',name:'函馆本线 札幌—岩见泽',stops:['札幌','白石','岩见泽'],desc:'札幌—岩见泽区间位于两种区域券范围。',valid:['furano','nobori'],url:official},
 {type:'JR',name:'千岁线 / 室兰本线',stops:['札幌','白石','南千岁','苫小牧','白老','登别'],desc:'札幌—登别区域券覆盖全区间，富良野区域券到南千岁；特急须预约。',valid:['nobori'],partial:{furano:['札幌','白石','南千岁']},url:official},
 {type:'JR',name:'富良野线普通列车',stops:['旭川','美瑛','富良野'],desc:'富良野区域券覆盖；普通列车自由席。',valid:['furano'],url:official},
 {type:'JR',name:'根室本线 泷川—富良野',stops:['泷川','富良野'],desc:'富良野区域券覆盖本区间。',valid:['furano'],url:official},
 {type:'JR',name:'札沼线',stops:['札幌','桑园','北海道医疗大学'],desc:'登别区域券覆盖札沼线指定区域。',valid:['nobori'],url:official},
 {type:'公交',name:'JR北海道巴士 55 / 57 / 61',stops:['札幌','宫之泽'],desc:'宫之泽站下车可步行前往白色恋人公园。两种4日区域券均不覆盖JR北海道巴士。',valid:[],url:'https://www.jrhokkaidobus.com/timetable/terminal/miyanosawa/'},
 {type:'公交',name:'高速小樽号',stops:['札幌','小樽'],desc:'JR北海道巴士或中央巴士运营，需单独付费。',valid:[],url:'https://www.jrhokkaidobus.com/timetable/highway01/'},
 {type:'公交',name:'JR北海道巴士 手65',stops:['手稻','钱函','小樽'],desc:'查当日时刻及停靠站。',valid:[],url:bus},
 {type:'地铁',name:'南北线',stops:['北12条','札幌','大通','薄野','中岛公园','幌平桥'],desc:'北12条近北海道大学；中岛公园、薄野均可乘坐。',valid:[],url:metro},
 {type:'地铁',name:'东西线',stops:['宫之泽','圆山公园','大通'],desc:'宫之泽近白色恋人公园，圆山公园近北海道神宫。',valid:[],url:metro},
 {type:'地铁',name:'东丰线',stops:['札幌','大通','丰水薄野'],desc:'札幌、大通、丰水薄野之间可乘坐。',valid:[],url:metro},
 {type:'公交',name:'中央巴士 9路',stops:['小樽','天狗山'],desc:'公交和缆车套票可单独购买。',valid:[],url:'https://tenguyama.ckk.chuo-bus.co.jp/access/'},
 {type:'公交',name:'中央巴士 10 / 11路',stops:['小樽','祝津 / 水族馆'],desc:'小樽站至祝津与水族馆。',valid:[],url:'https://www.chuo-bus.co.jp/city_route/bus_route/pdf/otaru_noriba.pdf'},
 {type:'公交',name:'旭川电气轨道 66路',stops:['旭川','旭岳'],desc:'いで湯号，巴士与旭岳缆车均另购；确认班次与天气。',valid:[],url:'https://www.asahikawa-denkikidou.jp/asahidaek_line/'}
];
let panel='home', pass='furano', buyWay='', pickupTab='', locationChoice='airport', voucher='official', mode='rail', from='', to='', query=false;
const root=()=>document.getElementById('jr-guide');
const entry=(id,icon,title,sub)=>`<button class="jr-entry" data-jr-panel="${id}"><span class="jr-icon">${icons[icon]}</span><div><strong>${title}</strong><small>${sub}</small></div><span>›</span></button>`;
const escapeText=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tabs=(group,items,active)=>`<div class="jr-tabs">${items.map(([k,label])=>`<button data-jr-tab="${group}:${k}" class="${k===active?'active':''}" aria-pressed="${k===active}">${label}</button>`).join('')}</div>`;
const choices=()=>tabs('pass',[['furano','札幌—富良野'],['nobori','札幌—登别']],pass);
const pic=(file,caption)=>`<figure><img src="images/jr-guide/${file}" alt="${escapeText(caption)}" data-jr-img="${file}" loading="lazy"><figcaption>${caption}</figcaption></figure>`;
const map=()=>`<details class="jr-map"><summary>查看${passes[pass]}覆盖地图</summary>${pic(pass+'-map.png',passes[pass]+'官方范围图（用户提供）')}</details>`;
const list=items=>`<ol class="jr-summary">${items.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const onlineSteps=[['选择语言','在机器右上角选择简体中文。'],['领取预订车票','点击「领取预订的车票」。'],['选择预订系统','选择 JR东日本在线预订系统。'],['选择领取方式','按订单指示使用购票信用卡、二维码或取票代码。'],['核对预订内容','找到要领取的铁路周游券指定席订单，核对日期、时刻、列车。'],['确认并领取','核对详情，按照机器提示放入相关旅客的实体周游券，确认出票。'],['领取指定席券','拿回周游券及指定席券，确认车厢与座位号。']];
const onsiteSteps=[['选择语言','在售票机右上角选择简体中文。'],['选择指定座席','点击「指定座席」。'],['用优惠票券预订','选择「使用优惠车票・回数券预订指定座席」。'],['放入实体周游券','按照机器指示逐张插入周游券；旧图中单次最多4张，实际以机器提示为准。'],['输入乘车信息','选择出发站、到达站、乘车日期、时刻和人数。'],['选择车次与座位','核对区间、车次，选择有空位的指定席并确认。'],['领取指定席券','取回周游券和新签发的指定席券，核对票面。']];
function machineSteps(kind){const steps=kind==='online'?onlineSteps:onsiteSteps;return `<p class="jr-note">以下为 2021 年版机器操作照片，按钮位置可能随设备更新。实体周游券须先领取；指定席机器用于领取或预约座位票。</p><div class="jr-machine-steps">${steps.map(([title,desc],n)=>`<article><h4><span>${n+1}</span>${title}</h4>${pic(kind+'-'+(n+1)+'.png',desc)}</article>`).join('')}</div>`;}
function buy(){let price=pass==='furano'?'¥11,000':'¥10,000';return `<h3>购买周游券</h3>${choices()}<div class="jr-pass-info"><strong>${passes[pass]}</strong><span class="jr-price">${price} / 成人</span><p>${pass==='furano'?'覆盖机场、札幌、小樽与旭川，适合1月11日旭岳行程中的JR部分。':'覆盖机场、札幌、小樽和登别方向；旭川段不适用。'}连续4日，可选1月9日启用，至1月12日。</p>${map()}</div>${tabs('buy',[['official','官网购买'],['agency','第三方购买']],buyWay||'official')}${(buyWay||'official')==='official'?`<h4>JR-EAST Train Reservation（官方）</h4>${list(['进入 JR 东日本面向海外游客的在线预订系统，注册账户。','选定所需4日区域券、人数、使用开始日期，按护照填写旅客资料。','确认订单并用系统接受的信用卡付款，保存会员号码、预约邮件及取票凭证。','如乘坐札幌—旭川 Kamui / Lilac 特急，购买后可在线选择指定席。每班车的预约自乘车日前一个月10点起至发车前6分钟开放；取纸票要预留时间。','抵达后到 JR 指定柜台或合适的护照读取机领取实体券。'])}<a class="jr-action-link" href="https://www.eki-net.com/en/jreast-train-reservation/Top/Index" target="_blank" rel="noopener">打开 JR 官方订票系统 ↗</a>`:`<h4>第三方旅行平台</h4>${list(['在 Klook、携程等平台选择正确的区域4日券，确认成人/儿童人数及使用日期规则。','姓名必须与护照一致。按平台支持的付款方式完成订单，保存电子或纸质兑换证。','可按 JR 在线系统规则预约指定席，但最迟乘车前两日23:50预约，并于乘车前一日21:00前领取。落地当天需要乘车时，可兑换周游券后在车站划位。','赴日后凭有效护照原件及兑换证领取实体券；第三方兑换证的退款、改期和有效期按平台规定核对。'])}` }<button class="jr-choice" data-jr-panel="pickup">查看取票流程 ›</button>`;}
function pickup(){const tab=pickupTab||'pass';return `<h3>取票与指定席</h3>${tabs('pickup',[['pass','周游券实体票'],['online','已预约指定席'],['onsite','现场预约指定席']],tab)}${tab==='pass'?`<h4>选择取票地点</h4>${tabs('loc',[['airport','新千岁机场'],['sapporo','札幌站']],locationChoice)}<p>${locationChoice==='airport'?'JR外籍旅客服务处 8:30–19:00，旁边护照读取机 7:00–22:00。':'札幌站西口JR外籍旅客服务处；护照读取机 5:30–23:50（官网订单至23:30）。'}</p><h4>你持有什么订单？</h4>${tabs('voucher',[['official','官网订单'],['agency','第三方订单']],voucher)}<div class="jr-pass-info">${voucher==='official'?'<strong>人工柜台 / 护照读取机器</strong><p>携带护照原件、会员号码或预约邮件，按指示领取实体周游券。</p>':'<strong>人工柜台 / 符合条件的护照读取机器</strong><p>携带全部旅客的护照原件及兑换凭证。2026年10月20日起发行并带日本旅行 Logo 的电子证可以使用护照读取机。其他兑换证或不确定类型时，请到人工柜台办理。</p>'}</div>${guidePhotos(locationChoice==='airport'?'机场取票路线实拍':'札幌站取票路线实拍',locationChoice==='airport'?[3,4,5,6,7]:[8])}${guidePhotos('领取后的两种车票',[1,2])}`:tab==='online'?`<h4>领取网上预约的指定席券</h4><p>先领实体周游券，再按预订系统要求取票。官网订单可使用下方指定席售票机流程。第三方兑换证网上预约的指定席须到人工窗口，在乘车日前一天21:00前领取。</p>${machineSteps('online')}`:`<h4>使用实体周游券现场预约指定席</h4><p>可到指定席券售票机或 JR 窗口办理。札幌—旭川的 Kamui / Lilac 特急应先预约指定席。</p>${machineSteps('onsite')}`}${tab!=='pass'?guidePhotos('指定席车票信息怎么看',[2]):''}`;}
const eastFAQ='https://www.eki-net.com/top/tr/guide/faq/answer.html';
const eastSeat='https://www.eki-net.com/top/tr/guide/reserve/seat_ticket.html';
const eastReceive='https://www.eki-net.com/top/tr/guide/receive/index.html';
const hokkaidoPickup='https://www.jrhokkaido.co.jp/global/pdf/cn-reservation.pdf';
const faqItems=[
 ['官网和第三方怎么选？',[
  ['官网购买','可预订指定席，并于落地当天在指定地点领票。实体周游券已领取且在有效期内，当天即可使用。新千岁机场人工窗口 8:30–19:00，护照读取机 7:00–22:00。'],
  ['第三方购买','网上预约座位须在相应乘车日的前一天21:00前领取，逾期自动取消。若落地当天乘车，先兑换实体周游券，再在窗口或机器现场划位（有座时）。'],
  ['当天没有指定席','Airport 可乘自由席；札幌—旭川 Kamui / Lilac 特急均为全车指定席，可改约后续车次；满座时亦可持适用周游券站立或暂坐空位。']],[['预约规则',reserve],['兑换及乘车规则',official]]],
 ['没有信用卡可以买JR Pass吗？',[
  ['官网','JR-EAST Train Reservation 的购票规则要求使用支持的本人信用卡（如 Visa、Mastercard、JCB）。官网未确认招商银行万事达蓝色借记卡可用，学生办卡和付款能否通过需向银行及交易页面确认。'],
  ['第三方','可通过 Klook 等平台采用其支持的付款方式。付款后保留电子或纸质兑换证；能否使用护照读取机取实体券，取决于凭证发行机构和类型。']],[['官网支付说明',eastFAQ],['兑换规则',official]]],
 ['第三方买的JR Pass可以在官网预约指定席吗？',[
  ['可以','登录 JR-EAST Train Reservation，进入使用周游券预约座位，选择在其他渠道购买的区域券类型，再选择车站、日期、人数、列车与座位。'],
  ['确认凭证','保存账号会员号码、预约成功邮件及页面显示的取票凭证；第三方的周游券兑换证也需保留。'],
  ['领票','第三方周游券对应的网上预约指定席需到人工窗口领取，必须满足预约及取票期限。']],[['在线预约教程',eastSeat],['JR北海道取票地点',hokkaidoPickup]]],
 ['提前多久预约指定席比较合适？',[
  ['官网购买周游券','各乘车日前一个月10:00开始预约，最晚发车前6分钟。'],
  ['第三方购买周游券','各乘车日前一个月10:00开始预约，最晚乘车日前两天23:50。'],
  ['建议','热门车次尽量提前订；本次1月11日的札幌—旭川特急如已确定出行，可尽早预约。以上均为日本时间。Airport 与普通列车自由席无需预约。']],[['JR在线预约期限',reserve]]],
 ['预约的指定席什么时候取票？',[
  ['官网购买周游券','乘车当天也可领取当日座位券，需在发车前完成实体券及指定席券的领取，并预留进站和找站台的时间。'],
  ['第三方购买周游券','在相应班次乘车日前一天21:00前领取，逾期座位预约自动取消且不收取取消手续费；实体周游券的资格不因此取消。多趟行程应在最早一趟的截止时间前取齐，并核对后续各趟预约。'],
  ['实际操作','抵达后建议在JR人工窗口把符合条件的后续预约一并领出，避免临近出发才排队。']],[['JR预约及取票规则',eastReceive],['北海道在线预订',reserve]]],
 ['现场的取票流程怎么走？',[
  ['人工窗口','同行者一同前往，出示全员有效护照原件、周游券兑换证或官网订单、指定席预约确认邮件/取票信息。工作人员先办理实体周游券，再核对预约并领取指定席券。'],
  ['官网订单的机器领取','在机场或札幌站合适的护照读取机领取实体周游券；使用支持预订取票的指定席售票机，再领取官网购买的周游券附随座位券。'],
  ['第三方订单的机器领取','符合条件的日本旅行电子兑换证可在护照读取机兑换周游券。此前网上预订的指定席须走人工窗口；实体券到手后，仍可以在指定席售票机现场新划位。'],
  ['核对车票','检查所有人的有效期、日期、车次、起终点、车厢、座号。一次领取后续车次的流程符合官网规定，具体发放数量取决于柜台情况。']],[['JR北海道取票地点与设备',hokkaidoPickup],['周游券兑换规则',official]]],
 ['一个账号可以预约两个人的指定席吗？',[
  ['官网购买','可以，同一订单内全员按同一路线预约，系统会自动填写旅客人数。'],
  ['第三方购买','可以，选择外部购买的周游券并填写实际人数，所有乘客都需有各自有效的周游券；领票时带齐全员的实体周游券。']],[['官方多人预约操作',eastSeat],['领取要求',hokkaidoPickup]]],
 ['指定席收费、预约次数或机器张数有限制吗？',[
  ['费用','在区域券覆盖范围内使用普通车指定席通常无需另付费用；个别列车座位配额有限。'],
  ['网上预约数量','官网购买的周游券每份有15笔未领取订单上限（含周游券本身）；外部购买的周游券每个账号有30笔未领取订单上限。领取后仍可继续预约，官方另列累计追加座位订单最多98次的规定（含取消的预约）。'],
  ['自助机及窗口','指定席机器的旧版指南显示一次最多受理4张周游券，实际以机器提示为准。繁忙期间人工窗口也可能限制单次出票数量。']],[['JR东日本官方常见问题',eastFAQ],['追加预约规则',eastSeat],['北海道售票机说明','https://www.jrhokkaido.co.jp/global/pdf/cn-railpass-machine.pdf']]],
 ['只坐自由席要取票吗？抵达当天可以直接用吗？',[
  ['需要先领周游券','不论官网或第三方购买，先兑换实体周游券，启用日当天即可在有效范围内进站乘车，无需提前一天领取周游券。'],
  ['当日自由席','已启用的实体周游券可直接乘坐覆盖区间内的普通列车或 Airport 快速自由席，无需另外预约。具体行程见下方线路说明。'],
  ['当日指定席','第三方购买的网上预约座位有前一日21:00取票限制，但落地后可到车站现场划位。官网购买也需在发车前拿到预约的指定席券。']],[['周游券及进站规则',official],['Airport 乘车指南',airport],['预约规则',reserve]]],
 ['快速 Airport、道内特急和普通车是什么？',[
  ['Airport 快速','主要往返新千岁机场—札幌，部分班次延伸至小樽。4号车厢指定席，其余自由席。'],
  ['道内特急','本次主要是札幌—旭川 Kamui / Lilac，全车指定席，应先划位。'],
  ['普通列车','停站较多，例如札幌—钱函—小樽，一般无需预约。']],[['Airport 指南',airport],['列车类型与乘车规则','https://www.jrhokkaido.co.jp/global/cn/ticket/usage/index.html']]],
 ['不预约指定席，能直接持周游券上车吗？',[
  ['自由席列车','在周游券有效区域内，普通列车及快速 Airport 自由席可直接进站乘坐。'],
  ['全车指定席特急','自2026年3月14日起，北海道内特急全部采用指定席。札幌—旭川的 Kamui / Lilac 应在乘车前办理普通车指定席，适用的富良野区域券可免费划位。'],
  ['特急满座怎么办','可以改约后续班次。Kamui / Lilac 等JR明确允许的特急满座时，仅持有效、覆盖该区间的周游券也可乘普通车厢站立或暂坐空位，预约旅客到达时需让座。']],[['全车指定席规定','https://www.jrhokkaido.co.jp/global/cn/ticket/usage/usage03.html'],['区域券规则',official]]],
 ['本次哪些JR线路无需预约指定席？',[
  ['1月9日 / 12日 · 新千岁机场 ↔ 札幌','乘坐 Airport 快速号自由席（1、2、3、5、6号车厢），富良野券及登别券均覆盖；4号车厢需另领指定席券。'],
  ['1月10日 · 札幌 → 钱函 → 小樽','搭乘确认停靠钱函站的函馆本线普通列车，无需预约。可在钱函出站游玩，然后再次进站；两种区域券均覆盖。'],
  ['1月10日 · 小樽 → 札幌','普通列车或有自由席的 Airport 快速号可直接乘坐，两种券都覆盖。'],
  ['1月11日 · 旭川 → 旭岳','这一段没有可乘的JR列车或免费JR接驳巴士。应乘旭川电气轨道66路巴士，经东神乐町、旭川机场及东川町前往旭岳，车费和缆车费另付。']],[['Airport 及停靠站',airport],['旭岳66路','https://www.asahikawa-denkikidou.jp/asahidaek_line/'],['区域券规则',official]]],
 ['本次哪些列车建议提前预约指定席？',[
  ['1月11日 · 札幌 ↔ 旭川','去旭岳分支时，Kamui（カムイ）/ Lilac（ライラック）特急往返均建议提前划位。札幌—富良野区域券覆盖该段，可以免费预约普通车指定席；札幌—登别区域券不能覆盖旭川。'],
  ['办理方式','可按购买渠道对应的网上预约期限操作；也可在实体周游券领取后到指定席售票机或人工窗口选择日期、班次及座位。'],
  ['机场及小樽','本次 Airport 快速的4号车厢仅在希望乘坐指定席时预约；普通列车和快速自由席不需要。']],[['道内特急乘车规则','https://www.jrhokkaido.co.jp/global/cn/ticket/usage/usage03.html'],['区域券覆盖范围',official],['网上预约',reserve]]],
 ['遇到暴雪停运，改签要另外付费吗？',[
  ['区域券有效期及范围内','如果原车停运，可持周游券与原指定席券到JR窗口询问后续班次，普通车指定席重新预约通常无需另外付费，具体座位要看余量。'],
  ['额外费用','周游券使用后即使延误或停运也不延长有效期、不因此退款。超出有效日期、有效区间及另行选择的巴士、住宿等费用应自行承担。']],[['JR北海道周游券规则',official],['延误及停运问答','https://www.jrhokkaido.co.jp/global/cn/faq/faq03.html']]],
 ['约了不去或错过列车怎么办？',[
  ['未领取指定席券','官网预约的不需要时，应及时取消该笔座位预约；网站规定未领取指定席不收手续费。第三方座位预约过取票期限也会自动取消。'],
  ['已领取指定席券','如需改车次请在出发前到JR售票处办理；错过列车后原指定席券失效。有效周游券仍可按适用规则乘车或重新划位。']],[['取票与未使用规则',eastReceive],['指定席变更',official]]],
 ['中途下车再上车可以吗？',[
  ['周游券','有效期及覆盖的JR线路内可以反复进出站，中途下车游玩后继续乘车。'],
  ['指定席','座位券对应指定车次及区间，改变车次或再次搭乘其他列车时，按新车次办理指定席。']],[['JR周游券规则',official]]],
 ['进站应该刷哪张票？',[
  ['自动闸机','插入实体周游券，通过后记得取回。'],
  ['指定席券','随身携带，作为对应车次与座位的凭证。没有自动闸机时将周游券出示给工作人员。']],[['JR北海道进站规则','https://www.jrhokkaido.co.jp/global/cn/ticket/usage/usage04.html']]],
 ['周游券丢失、取消或退票怎么办？',[
  ['遗失或被盗','实体周游券不能补发。'],
  ['尚未兑换的第三方凭证','联系原购买平台核对退票条件。'],
  ['已兑换但尚未使用','符合官方退票条件时，到原售票处办理。官网订单实体券手续费为560日元，其他渠道通常扣票价10%；开始使用后不因天气延误而延长或退费。']],[['退票条件',official]]],
 ['地铁、巴士可以用这两种券吗？',[
  ['JR铁路','两种区域券覆盖各自指定JR铁路区间。'],
  ['札幌市区','地下铁南北线、东西线、东丰线及市区巴士均不在两种4日区域券内，支持Suica的班次可直接刷卡。'],
  ['小樽','天狗山9路、祝津/水族馆10及11路（北海道中央巴士）需另付。市内线路支持Suica等交通IC卡，也可按需要买巴士及缆车套票。'],
  ['旭岳','旭川站往返旭岳的66路需另外购票或按运营方提供的方式支付车费，不要假设全国通用Suica可用；备好日元现金。旭岳缆车另购。'],
  ['JR北海道巴士','即使车身标有JR北海道バス，两种4日区域铁路周游券也不能使用。']],[['区域券覆盖范围',official],['札幌交通IC卡','https://www.city.sapporo.jp/st/s109/23564.html'],['中央巴士支付方式','https://sirius.chuo-bus.co.jp/support/faq/'],['旭岳66路','https://www.asahikawa-denkikidou.jp/asahidaek_line/']]]
];
function faq(){return `<h3>常见问题与注意事项</h3><div class="jr-faq">${faqItems.map(([q,sections,links])=>`<details><summary>${q}</summary><div class="jr-faq-answer">${sections.map(([title,body])=>`<section class="jr-faq-part"><h4>${title}</h4><p>${body}</p></section>`).join('')}</div><div class="jr-source jr-faq-links">${links.map(([label,url])=>`<a href="${url}">${label} ↗</a>`).join(' · ')}</div></details>`).join('')}</div>`;}
const stations=[...new Set(routes.flatMap(r=>r.stops))];
const stationAliases={'札幌站':'札幌','新千岁机场站':'新千岁机场','钱函站':'钱函','小樽站':'小樽','旭川站':'旭川','旭岳温泉':'旭岳','旭岳缆车':'旭岳','白色恋人公园':'宫之泽','北海道神宫':'圆山公园','北海道大学':'北12条','天狗山缆车站':'天狗山','小樽水族馆':'祝津 / 水族馆','祝津':'祝津 / 水族馆','円山公园':'圆山公园'};
const normalize=value=>stationAliases[value.trim()]||value.trim();
function status(r,a,b){if(r.valid.includes(pass))return '可使用';const part=r.partial?.[pass];if(!part)return '另付';if(!a||!b)return '部分覆盖';if(part.includes(a)&&part.includes(b))return '可使用';if(part.includes(a)||part.includes(b))return '部分覆盖';return '另付';}
function routeCard(r,a,b){const st=status(r,a,b);return `<div class="jr-route"><span class="jr-status ${st==='可使用'?'':'no'}">${st}</span><strong>${a&&b?a+' → '+b:r.stops.join(' ↔ ')}</strong><div class="jr-route-name">${r.type} · ${r.name}</div><div class="jr-meta">${r.desc}</div><div class="jr-source"><a href="${r.url}">线路 / 官方说明 ↗</a></div></div>`;}
function pathsBetween(a,b){const direct=routes.filter(r=>r.stops.includes(a)&&r.stops.includes(b));if(direct.length)return direct.map(r=>[{r,a,b}]);const queue=[{at:a,path:[],seen:new Set([a])}],results=[];let depth=0;while(queue.length){const {at,path,seen}=queue.shift();if(depth&&path.length>=depth)continue;if(path.length>=4)continue;for(const r of routes.filter(x=>x.stops.includes(at))){if(path.some(x=>x.r===r))continue;for(const stop of r.stops){if(seen.has(stop))continue;const next=[...path,{r,a:at,b:stop}];if(stop===b){depth=next.length;results.push(next);}else queue.push({at:stop,path:next,seen:new Set([...seen,stop])});}}}return results.filter(p=>p.length===depth).sort((x,y)=>y.filter(e=>status(e.r,e.a,e.b)==='可使用').length-x.filter(e=>status(e.r,e.a,e.b)==='可使用').length).slice(0,3);}
function searchResults(){if(!query){return `<p>${mode==='bus'?'两种区域券均不适用于巴士，以下列出本次可能乘坐的巴士。':'铁路以JR为主；札幌地下铁亦列出供查询，均需另付。'}</p>${routes.filter(r=>mode==='bus'?r.type==='公交':r.type!=='公交').map(r=>routeCard(r)).join('')}`;}const a=normalize(from),b=normalize(to);if(!stations.includes(a)||!stations.includes(b))return '<p>请选择已收录的出发点和终点。</p>';if(a===b)return '<p>出发点与终点相同，请重新选择。</p>';const plans=pathsBetween(a,b);if(!plans.length)return '<p>这组起终点暂未核对，需查询实际交通班次。</p>';return `<h4 class="jr-result-title">${a} → ${b}</h4>${plans.map((path,i)=>{const statuses=path.map(e=>status(e.r,e.a,e.b));const st=statuses.every(x=>x==='可使用')?'全程覆盖':statuses.every(x=>x==='另付')?'全程另付':'部分覆盖';return `<section class="jr-plan"><div class="jr-plan-head"><strong>${plans.length>1?'方案 '+(i+1):'参考线路'}</strong><span class="jr-status ${st==='全程覆盖'?'':'no'}">${st}</span></div>${['铁路','巴士'].map(kind=>{const segment=path.filter(x=>kind==='巴士'?x.r.type==='公交':x.r.type!=='公交');return segment.length?`<h4 class="jr-leg-kind">${kind}</h4>${segment.map(x=>routeCard(x.r,x.a,x.b)).join('')}`:'';}).join('')}</section>`}).join('')}<p class="jr-source">根据已核对线路匹配，乘车日需确认具体班次、停站及换乘。</p>`;}
function coverage(){const stationsList=[...new Set([...stations,...Object.keys(stationAliases)])].map(v=>`<option value="${v}"></option>`).join('');return `<h3>周游券线路查询</h3>${choices()}${map()}<form id="jr-search"><label class="jr-label">出发点<input type="search" id="jr-from" list="jr-stations" value="${escapeText(from)}" placeholder="搜索地点或车站" autocomplete="off"></label><label class="jr-label">终点<input type="search" id="jr-to" list="jr-stations" value="${escapeText(to)}" placeholder="搜索地点或车站" autocomplete="off"></label><datalist id="jr-stations">${stationsList}</datalist><button class="jr-search-submit" type="submit">查询线路</button><button class="jr-mini" type="button" data-jr-clear>清空 · 查看全部</button></form>${tabs('mode',[['rail','铁路'],['bus','巴士']],mode)}<div id="jr-results" aria-live="polite">${searchResults()}</div>`;}
function render(scroll=false){const container=root();if(!container)return;let html;if(panel==='home')html=`<div class="jr-intro"><div class="jr-kicker">RAIL PASS</div><h2>JR PASS 使用指南</h2><p>札幌—富良野 / 札幌—登别 · 4日区域券</p>${entry('buy','train','购买周游券','官网与第三方购买步骤')}${entry('pickup','train','取票与指定席','实体券领取、网上预约和现场划位')}${entry('faq','train','常见问题与注意事项','乘车、预约、退改与交通线路')}${entry('routes','map','周游券线路查询','分别查询铁路与巴士')}</div>`;else{const body={buy,pickup,faq,routes:coverage}[panel]();html=`<div class="jr-panel"><div class="jr-top"><button data-jr-panel="home">〈 返回</button><span>JR PASS</span></div>${body}${sources}</div>`;}container.innerHTML=html;if(scroll)container.scrollIntoView({behavior:'smooth',block:'start'});}
window.renderJRGuide=render;
document.addEventListener('click',e=>{const b=e.target.closest('#jr-guide [data-jr-panel],#jr-guide [data-jr-tab],#jr-guide [data-jr-img],#jr-guide [data-jr-clear]');if(!b)return;if(b.dataset.jrImg){const d=document.createElement('dialog');d.innerHTML=`<button aria-label="关闭">×</button><img src="${b.src}" alt="${escapeText(b.alt)}">`;root().appendChild(d);d.showModal();d.onclick=()=>d.close();d.onclose=()=>d.remove();return;}if(b.hasAttribute('data-jr-clear')){from=to='';query=false;render();return;}if(b.dataset.jrPanel){panel=b.dataset.jrPanel;render(true);return;}if(b.dataset.jrTab){const [key,value]=b.dataset.jrTab.split(':');if(key==='pass')pass=value;else if(key==='buy')buyWay=value;else if(key==='pickup')pickupTab=value;else if(key==='loc')locationChoice=value;else if(key==='voucher')voucher=value;else if(key==='mode'){mode=value;query=false;}render();}});
document.addEventListener('input',e=>{if(e.target.id==='jr-from')from=e.target.value;if(e.target.id==='jr-to')to=e.target.value;});
document.addEventListener('submit',e=>{if(e.target.id!=='jr-search')return;e.preventDefault();query=true;document.getElementById('jr-results').innerHTML=searchResults();});
})();
