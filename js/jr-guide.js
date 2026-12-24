(()=>{
const official='https://www.jrhokkaido.co.jp/global/cn/ticket/railpass/';
const reserve='https://www.jrhokkaido.co.jp/global/cn/ticket/reservation/index.html';
const airport='https://www.jrhokkaido.co.jp/global/cn/travel/airport.html';
const icons={train:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="3" width="14" height="15" rx="4"/><path d="M5 11h14M8 18l-2 3m10-3 2 3M8 15h1m6 0h1"/></svg>'};
const photos={1:'周游券、指定席券与说明书',2:'指定席车票：日期、车次、车厢、座位',3:'机场到地下一层，沿 JR Train 指示',4:'沿 JR 标识继续前进',5:'前往 JR 外籍旅客服务处',6:'抵达外国旅客服务窗口',7:'机场机器办理区域参考',8:'札幌站西口兑换路线',9:'已持实体券：指定席售票机操作参考（旧版界面）',10:'在线预订后领取票券参考（旧版界面）'};
const guidePhotos=(label,ids)=>`<section class="jr-photo-group"><h4>${label}</h4>${ids.map(id=>`<figure><img src="images/jr-guide/${id}.jpg" alt="${photos[id]}" data-jr-img="${id}" width="${id===2?1491:id===8?1440:1080}" height="${id===2?1080:id===8?1920:1440}" loading="lazy"><figcaption>${photos[id]}</figcaption></figure>`).join('')}</section>`;
const passes={furano:'札幌—富良野区域券（4日）',nobori:'札幌—登别区域券（4日）'};
let panel='home', pass='furano', buyWay='', pickupTab='', bookingStage='reserve', locationChoice='airport', voucher='official';
const root=()=>document.getElementById('jr-guide');
const entry=(id,icon,title,sub)=>`<button class="jr-entry" data-jr-panel="${id}"><span class="jr-icon">${icons[icon]}</span><div><strong>${title}</strong><small>${sub}</small></div><span>›</span></button>`;
const escapeText=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tabs=(group,items,active)=>`<div class="jr-tabs">${items.map(([k,label])=>`<button data-jr-tab="${group}:${k}" class="${k===active?'active':''}" aria-pressed="${k===active}">${label}</button>`).join('')}</div>`;
const choices=()=>tabs('pass',[['furano','札幌—富良野'],['nobori','札幌—登别']],pass);
const pic=(file,caption)=>`<figure><img src="images/jr-guide/${file}" alt="${escapeText(caption)}" data-jr-img="${file}" ${file.endsWith('-map.png')?`width="500" height="${file.startsWith('furano')?906:892}"`:'loading="lazy"'}><figcaption>${caption}</figcaption></figure>`;
// Coverage maps: https://www.jrhokkaido.co.jp/global/cn/ticket/railpass/index.html
const map=()=>`<section class="jr-map">${pic(pass+'-map.png','点击放大官方覆盖地图')}</section>`;
function stepText(value){
 const text=String(value);const end=text.match(/[\u3400-\u9fff]{2}[。！？；，、）”」]*$/u);
 return end?escapeText(text.slice(0,-end[0].length))+`<span class="jr-text-tail">${escapeText(end[0])}</span>`:escapeText(text);
}
const list=items=>`<ol class="jr-summary">${items.map(x=>`<li>${stepText(x)}</li>`).join('')}</ol>`;
const onlineSteps=[['选择语言','在机器右上角选择简体中文。'],['领取预订车票','点击「领取预订的车票」。'],['选择预订系统','选择 JR东日本在线预订系统。'],['选择领取方式','按订单指示使用购票信用卡、二维码或取票代码。'],['核对预订内容','找到要领取的铁路周游券指定席订单，核对日期、时刻、列车。'],['确认并领取','核对详情，按照机器提示放入相关旅客的实体周游券，确认出票。'],['领取指定席券','拿回周游券及指定席券，确认车厢与座位号。']];
const onsiteSteps=[['选择语言','在售票机右上角选择简体中文。'],['选择指定座席','点击「指定座席」。'],['用优惠票券预订','选择「使用优惠车票・回数券预订指定座席」。'],['放入实体周游券','按照机器指示逐张插入周游券；官方操作图中单次最多4张，请以机器提示为准。'],['输入乘车信息','选择出发站、到达站、乘车日期、时刻和人数。'],['选择车次与座位','核对区间、车次，选择有空位的指定席并确认。'],['领取指定席券','取回周游券和新签发的指定席券，核对票面。']];
// Machine diagrams: https://www.jrhokkaido.co.jp/global/pdf/cn-railpass-machine.pdf
function machineSteps(kind){const steps=kind==='online'?onlineSteps:onsiteSteps;return `<p class="jr-note">以下为 JR 北海道官方售票机操作图；不同车站的界面略有差异。实体周游券须先领取。</p><div class="jr-machine-steps">${steps.map(([title,desc],n)=>`<article><h4><span>${n+1}</span>${title}</h4>${pic(kind+'-'+(n+1)+'.png',desc)}</article>`).join('')}</div>`;}
function buy(){
 const price=pass==='furano'?'¥11,000':'¥10,000';
 const selectedWay=buyWay||'official';
 const bookingLink='<a class="jr-action-link jr-book-link" href="https://www.eki-net.com/en/jreast-train-reservation/Top/Index" target="_blank" rel="noopener">打开 JR 官方订票系统 ↗</a>';
 const description=pass==='furano'?'覆盖新千岁机场、札幌、小樽及旭川，适合1月11日旭岳行程中的JR路段。':'覆盖新千岁机场、札幌、小樽与登别方向；札幌—旭川区间需另购车票。';
 const steps=selectedWay==='official'?['进入 JR 东日本在线预订系统，注册账号或登录。','选择当前区域券、2位成人、使用开始日1月9日，确认1月12日到期。按护照填写旅客资料。','用系统支持的信用卡完成付款，保存预约邮件及取票凭证。','需要指定席时，选择实际乘车日、区间、班次及座位；乘车前一个月10:00起开放，最晚发车前6分钟。','抵达后领取实体周游券及预约的指定席票，留出取票时间。']:['在 Klook、携程等平台选择当前区域4日券，确认2位成人及1月9日开始使用。','按两人的护照姓名填写资料并付款，保存电子或纸质兑换证。','需要指定席时，可在 JR 在线系统使用其他渠道购买的周游券预约；最迟乘车前两日23:50预约、前一日21:00前领取。','抵达后凭有效护照和兑换证换取实体周游券，必要时现场免费划位。'];
 return `<h3>购买周游券</h3><section class="jr-buy-stage"><h4>选择券种</h4>${choices()}<div class="jr-pass-info jr-buy-card"><div class="jr-buy-summary"><strong>${passes[pass]}</strong><span class="jr-price">${price} / 成人</span><p>${description}</p><div class="jr-date-range"><span>1月9日启用</span><span aria-hidden="true">→</span><span>1月12日到期</span></div></div>${map()}</div></section><section class="jr-buy-stage"><h4>选择购买渠道</h4>${tabs('buy',[['official','官网购买'],['agency','第三方购买']],selectedWay)}${selectedWay==='official'?bookingLink:''}<div class="jr-buy-steps"><h4>${selectedWay==='official'?'官网购买步骤':'第三方购买步骤'}</h4>${list(steps)}</div></section>`;
}
function pickup(){
 const tab=pickupTab||'pass';
 const orderTabs=tabs('voucher',[['official','官网订单'],['agency','第三方订单']],voucher);
 const isOfficial=voucher==='official';
 const stepsHeader=(number,title)=>`<h4 class="jr-step-title"><span>${number}</span>${title}</h4>`;
 const airportLocation=locationChoice==='airport';
 let content;
 if(tab==='pass'){
  const locationTabs=tabs('loc',[['airport','新千岁机场'],['sapporo','札幌站']],locationChoice);
  const hours=airportLocation?'JR外籍旅客服务处 8:30–19:00 · 护照读取机 7:00–22:00。':'JR札幌站西口外籍旅客服务处；护照读取机 5:30–23:50（官网订单取票至23:30）。';
  const materials=isOfficial?['两位旅客的有效护照原件','官网预约确认邮件、会员号码或取票凭证']:['两位旅客的有效护照原件','平台发行的电子或纸质兑换证'];
  content=`<section class="jr-pickup-stage">${stepsHeader(1,'确认订单渠道')}${orderTabs}<div class="jr-pickup-materials"><strong>取票前准备</strong><ul>${materials.map(text=>`<li>${text}</li>`).join('')}</ul></div></section><section class="jr-pickup-stage">${stepsHeader(2,'选择办理地点')}${locationTabs}<div class="jr-place-hours">${hours}</div></section><section class="jr-pickup-stage">${stepsHeader(3,'领取实体周游券')}<div class="jr-pickup-method"><strong>人工柜台</strong><p>${isOfficial?'出示护照、官网预约凭证，由工作人员领取实体周游券。':'出示护照和第三方兑换证，工作人员核对后兑换实体周游券。'}</p></div><div class="jr-pickup-method"><strong>护照读取机器</strong><p>${isOfficial?'携带护照及官网订单，在支持的机器按提示领取实体券。':'仅适用于2026年10月20日起发行并带日本旅行 Logo 的电子证；其他凭证到人工柜台办理。'}</p></div>${guidePhotos(airportLocation?'新千岁机场取票路线':'札幌站取票路线',airportLocation?[3,4,5,6,7]:[8])}</section><section class="jr-pickup-stage">${stepsHeader(4,'核对已领取的票券')}<p>确认两人的周游券有效期均为1月9日至1月12日。若同时取得指定席券，核对乘车日期、车次及座号。</p>${guidePhotos('周游券及指定席券',[1,2])}</section>`;
 }else if(tab==='online'){
  const bookingLink='<a class="jr-action-link jr-book-link" href="https://www.eki-net.com/en/jreast-train-reservation/Top/Index" target="_blank" rel="noopener">打开 JR 官方预约系统 ↗</a>';
  const reservation=`<section class="jr-pickup-stage">${stepsHeader(1,'确认购买渠道')}${orderTabs}<div class="jr-pickup-materials"><strong>网上预约期限（日本时间）</strong><p>${isOfficial?'乘车日前一个月10:00至发车前6分钟。':'乘车日前一个月10:00至乘车日前两天23:50。'}</p>${!isOfficial?'<p>预约后必须在乘车前一天21:00前到指定人工窗口领取指定席券，落地当天乘车可改为现场预约。</p>':''}</div></section><section class="jr-pickup-stage">${stepsHeader(2,'预约指定席')}${bookingLink}${list([isOfficial?'登录 JR 在线预订系统，从已购买的周游券进入指定席预约。':'登录 JR 在线预订系统，选择在其他渠道购买的周游券类型。','输入实际日期、起终点及人数，选择班次、座位并确认预约。','保存预约确认信息。'])}<button class="jr-task-link" data-jr-tab="booking:collect">已预约，查看指定席取票流程 <span>›</span></button></section>`;
  const collection=`<section class="jr-pickup-stage">${stepsHeader(1,'准备订单和实体周游券')}${orderTabs}<div class="jr-pickup-materials"><strong>${isOfficial?'官网订单：乘车当天也能领取':'第三方订单：前一天21:00前领取'}</strong><p>${isOfficial?'先领取两人的实体周游券，携带预约信息，在发车前完成指定席券领取。':'携带两人的实体周游券及预约确认邮件，在每趟车乘车前一天21:00前到指定人工窗口领取。逾期预约自动取消。'}</p></div><button class="jr-task-link" data-jr-tab="pickup:pass">还没有实体券？查看周游券取票 <span>›</span></button></section><section class="jr-pickup-stage">${stepsHeader(2,'领取已预约的指定席券')}${isOfficial?'<div class="jr-pickup-method"><strong>人工窗口或支持的指定席售票机</strong><p>可请工作人员办理，或按下方机器步骤取票。</p></div>'+machineSteps('online'):list(['出示两人的实体周游券及预约确认邮件。','请工作人员领取符合条件的指定席车票。','核对车票后带同周游券乘车。'])}</section><section class="jr-pickup-stage">${stepsHeader(3,'核对指定席券')}${guidePhotos('指定席车票信息怎么看',[2])}</section>`;
  content=`<div class="jr-online-phase"><h4>你进行到哪一步了？</h4>${tabs('booking',[['reserve','准备线上预约'],['collect','已预约，领取车票']],bookingStage)}</div>${bookingStage==='reserve'?reservation:collection}`;
 }else{
  content=`<section class="jr-pickup-stage">${stepsHeader(1,'准备实体周游券')}<p>先领取两人的周游券，再准备本次乘车日期、出发站、到达站和计划班次。</p><div class="jr-pickup-materials"><strong>主要需要划位的路段</strong><p>1月11日札幌 ↔ 旭川 Kamui / Lilac 特急。持覆盖旭川的富良野区域券可免费办理普通车指定席。</p></div></section><section class="jr-pickup-stage">${stepsHeader(2,'选择现场办理方式')}<div class="jr-pickup-method"><strong>人工柜台</strong><p>出示全员周游券，并告诉工作人员要乘坐的日期、时间与班次。</p></div><div class="jr-pickup-method"><strong>指定席售票机</strong><p>使用实体周游券按以下图片指引现场选择座位。</p></div>${machineSteps('onsite')}</section><section class="jr-pickup-stage">${stepsHeader(3,'核对车票并乘车')}${guidePhotos('指定席车票信息怎么看',[2])}</section>`;
 }
 const task=(key,title,sub)=>`<button class="jr-operation${tab===key?' active':''}" data-jr-tab="pickup:${key}" aria-pressed="${tab===key}"><span class="jr-operation-copy"><strong>${title}</strong><small>${sub}</small></span><span aria-hidden="true">${tab===key?'✓':'›'}</span></button>`;
 return `<h3>取票及预约</h3><div class="jr-operation-nav">${task('pass','周游券取票','抵达后兑换 · 可一并领取预约车票')}<div class="jr-seat-section"><h4>指定席预约</h4>${task('online','指定席预约（线上）','出发前也能提前预约')}${task('onsite','指定席预约（线下）','领取实体周游券后办理')}</div></div><div class="jr-operation-detail"><h3>${{pass:'周游券取票',online:'指定席预约（线上）',onsite:'指定席预约（线下）'}[tab]}</h3>${content}</div>`;
}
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
  ['实际操作','抵达后建议在JR人工窗口一次领取符合条件的后续预约，避免临出发才排队。']],[['JR预约及取票规则',eastReceive],['北海道在线预订',reserve]]],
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
  ['普通列车','沿途停站较多，如札幌—钱函—小樽，通常无需预约。']],[['Airport 指南',airport],['列车类型与乘车规则','https://www.jrhokkaido.co.jp/global/cn/ticket/usage/index.html']]],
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
  ['办理方式','按购买渠道的网上预约期限办理，也可领取实体周游券后，在指定席售票机或人工窗口选择乘车日期、班次及座位。'],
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
const faqGroups=[
 ['购买与支付',['官网和第三方怎么选？','没有信用卡可以买JR Pass吗？']],
 ['预约指定席',['第三方买的JR Pass可以在官网预约指定席吗？','提前多久预约指定席比较合适？','一个账号可以预约两个人的指定席吗？','指定席收费、预约次数或机器张数有限制吗？','本次哪些列车建议提前预约指定席？']],
 ['兑换与取票',['预约的指定席什么时候取票？','现场的取票流程怎么走？','只坐自由席要取票吗？抵达当天可以直接用吗？']],
 ['进站与乘车',['进站应该刷哪张票？','快速 Airport、道内特急和普通车是什么？','本次哪些JR线路无需预约指定席？','不预约指定席，能直接持周游券上车吗？','中途下车再上车可以吗？','地铁、巴士可以用这两种券吗？']],
 ['变更与异常情况',['约了不去或错过列车怎么办？','遇到暴雪停运，改签要另外付费吗？','周游券丢失、取消或退票怎么办？']]
];
function faq(){
 const questions=new Map(faqItems.map(item=>[item[0],item[1]]));
 const groups=faqGroups.map(([title,items])=>{
  const rows=items.map(q=>{
   const answer=questions.get(q).map(([heading,body])=>`<section class="jr-faq-part"><h4>${heading}</h4><p>${stepText(body)}</p></section>`).join('');
   return `<details class="jr-faq-question"><summary><span>${stepText(q)}</span><i class="jr-faq-chevron" aria-hidden="true"></i></summary><div class="jr-faq-answer">${answer}</div></details>`;
  }).join('');
  return `<section class="jr-faq-group"><h4 class="jr-faq-label"><span>${title}</span><small>${items.length} 个问题</small></h4><div class="jr-faq-items">${rows}</div></section>`;
 }).join('');
 return `<h3>常见问题与注意事项</h3><div class="jr-faq">${groups}</div>`;
}
function render(scroll=false){const container=root();if(!container)return;let html;if(panel==='home')html=`<div class="jr-intro"><div class="jr-kicker">RAIL PASS</div><h2>JR PASS 使用指南</h2><p>札幌—富良野 / 札幌—登别 · 4日区域券</p>${entry('buy','train','购买周游券','官网与第三方购买步骤')}${entry('pickup','train','取票及预约','实体券领取、网上预约和现场划位')}${entry('faq','train','常见问题与注意事项','乘车、预约、退改与交通线路')}</div>`;else{const body={buy,pickup,faq}[panel]();html=`<div class="jr-panel"><div class="jr-top"><button class="jr-back-button" data-jr-panel="home" aria-label="返回 JR PASS 使用指南"><span class="jr-back-icon"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg></span><span>返回</span></button><span class="jr-wordmark"><span class="jr-wordmark-icon">${icons.train}</span><span class="jr-wordmark-text"><b>JR</b><small>PASS</small></span></span></div>${body}</div>`;}container.innerHTML=html;container.querySelectorAll('p,li,summary,figcaption,.jr-place-hours').forEach(el=>{if(el.childNodes.length===1&&el.firstChild.nodeType===Node.TEXT_NODE)el.innerHTML=stepText(el.textContent);});if(scroll)container.scrollIntoView({behavior:'smooth',block:'start'});}
window.renderJRGuide=render;
document.addEventListener('click',e=>{const b=e.target.closest('#jr-guide [data-jr-panel],#jr-guide [data-jr-tab],#jr-guide [data-jr-img]');if(!b)return;if(b.dataset.jrImg){const d=document.createElement('dialog');d.innerHTML=`<button aria-label="关闭">×</button><img src="${b.src}" alt="${escapeText(b.alt)}">`;const y=window.scrollY;root().appendChild(d);d.showModal();d.onclick=()=>d.close();d.onclose=()=>{d.remove();window.scrollTo(0,y);};return;}if(b.dataset.jrPanel){panel=b.dataset.jrPanel;render(true);return;}if(b.dataset.jrTab){const [key,value]=b.dataset.jrTab.split(':');if(key==='pass')pass=value;else if(key==='buy')buyWay=value;else if(key==='pickup')pickupTab=value;else if(key==='booking')bookingStage=value;else if(key==='loc')locationChoice=value;else if(key==='voucher')voucher=value;render();if(key==='pickup'||key==='booking'){const detail=root().querySelector('.jr-operation-detail');if(detail&&detail.getBoundingClientRect().top<0)detail.scrollIntoView({block:'start',behavior:'smooth'});}}});
})();
