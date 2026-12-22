/* 数据文件：由旧小程序 mp_*.js 转换而来，只读取不改原文件。
   改行程/地点/航班/天气，只动这个文件。 */
window.TRAVEL_DATA = (function () {
  var config = {
    dates: [
      { key: '1.9', label: '1.9', week: '周六', full: '2027-01-09', title: '抵达 · 札幌' },
      { key: '1.10', label: '1.10', week: '周日', full: '2027-01-10', title: '小樽' },
      { key: '1.11', label: '1.11', week: '周一', full: '2027-01-11', title: '札幌 / 旭岳' },
      { key: '1.12', label: '1.12', week: '周二', full: '2027-01-12', title: '返程' }
    ],
    weatherDay: '1.11',
    weatherBranch: 'B' // 默认分支B（中雪/天气不好）
  };

  // 四条最新备注（XMind 更新为准，覆盖旧数据）
  var notes = {};

  var places = [{"id":2,"name":"旭岳「地狱谷与喷气孔」","orig":"旭岳「地獄谷と噴気孔」","cat":"景点","area":"东川町（旭岳）","price":"","hours":"","note":"","address":"Nokanan, Higashikawa, Kamikawa District, Hokkaido 071-1471日本","lat":43.6162202,"lng":142.8871351,"photo":"images/001.jpg","foodType":"","photoFilename":"001.jpg","mapUrl":"https://www.google.com/maps/place/%E6%97%AD%E5%B2%B3%E3%80%8C%E5%9C%B0%E7%8D%84%E8%B0%B7%E3%81%A8%E5%99%B4%E6%B0%97%E5%AD%94%E3%80%8D/data=!4m2!3m1!1s0x5f0d29006bb5d58f:0xadf99fe4835a51e9","websiteUrl":"","bookingUrl":""},{"id":3,"name":"旭岳游客中心","orig":"Asahidake Visitor Center","cat":"景点","area":"东川町（旭岳）","price":"","hours":"每天 09:00～17:00","note":"游客中心，租大脚板雪鞋","address":"日本〒071-1472 Hokkaido, Kamikawa District, Higashikawa, 旭岳温泉","lat":43.6520253,"lng":142.7995155,"photo":"images/002.jpg","foodType":"","photoFilename":"002.jpg","mapUrl":"https://www.google.com/maps/place/Asahidake+Visitor+Center/data=!4m2!3m1!1s0x5f0cd7e24800463f:0x4c8c3d1203e6a708","websiteUrl":"https://www.asahidake-vc-2291.jp/","bookingUrl":""},{"id":4,"name":"旭岳索道缆车","orig":"旭岳索道缆车","cat":"景点","area":"东川町（旭岳）","price":"美元 $18.56","hours":"星期日 06:00～17:30；星期一 06:30～17:30；星期二 06:30～17:30；星期三 06:30～17:30；星期四 06:30～17:30；星期五 06:30～17:30；星期六 06:00～17:30","note":"走上楼梯有两个队伍，右边是买票的队，左边是上车的队。徒步购买2800円的往返券，支持现金信用卡，不能zfb和vx！","address":"日本〒071-1472 Hokkaido, Kamikawa District, Higashikawa, Yukomanbetsu, 旭岳温泉","lat":43.6546103,"lng":142.8074992,"photo":"images/003.jpg","foodType":"","photoFilename":"003.jpg","mapUrl":"https://www.google.com/maps/place/%E6%97%AD%E5%B2%B3%E7%B4%A2%E9%81%93%E7%BC%86%E8%BD%A6/data=!4m2!3m1!1s0x5f0cd7b3b76be91f:0xc9c4604f25a135c","websiteUrl":"https://asahidake.hokkaido.jp/ja/","bookingUrl":""},{"id":5,"name":"旭岳（北海道最高峰）","orig":"旭岳","cat":"景点","area":"东川町（旭岳）","price":"","hours":"","note":"北海道最高峰","address":"Nokanan, 东川町上川郡北海道 071-1471日本","lat":43.65748,"lng":142.8119293,"photo":"images/004.jpg","foodType":"","photoFilename":"004.jpg","mapUrl":"https://www.google.com/maps/place/%E6%97%AD%E5%B2%B3/data=!4m2!3m1!1s0x5f0d29ae0c0b8e17:0x2a6719c7b9b06367","websiteUrl":"","bookingUrl":""},{"id":6,"name":"澄见站（旭岳缆车下站）","orig":"Sugatami Station","cat":"机场车站","area":"东川町（旭岳）","price":"","hours":"每天 09:00～15:40","note":"上下缆车的站，缆车末班下山时间为15：40","address":"KamikawaHigashikawa, Nokanan, 姿見駅, Higashikawa, Kamikawa District, Hokkaido 071-1471日本","lat":43.6620489,"lng":142.8250911,"photo":"images/005.jpg","foodType":"","photoFilename":"005.jpg","mapUrl":"https://www.google.com/maps/place/Sugatami+Station/data=!4m2!3m1!1s0x5f0d298c292b86bf:0x7537ed6b2439e5ad","websiteUrl":"https://asahidake.hokkaido.jp/","bookingUrl":""},{"id":7,"name":"熊之峰酒店前（公交站）","orig":"ホテルベアモンテ前","cat":"机场车站","area":"东川町（旭岳）","price":"","hours":"","note":"旭岳→旭川：09:55-11:33；11:55-13:33；14:55-16:33；16:55-18:33","address":"Yukomanbetsu, 东川町上川郡北海道 071-1472日本","lat":43.673864,"lng":142.6523482,"photo":"images/006.jpg","foodType":"","photoFilename":"006.jpg","mapUrl":"https://www.google.com/maps/place/%E3%83%9B%E3%83%86%E3%83%AB%E3%83%99%E3%82%A2%E3%83%A2%E3%83%B3%E3%83%86%E5%89%8D/data=!4m2!3m1!1s0x5f0cd62d2401ba1d:0xa993328c39fb94ab","websiteUrl":"","bookingUrl":""},{"id":8,"name":"上川神社","orig":"上川神社","cat":"景点","area":"旭川市","price":"","hours":"每天 09:00～17:00","note":"","address":"2-1 Kaguraokakoen, Asahikawa, Hokkaido 078-8327日本","lat":43.7521943,"lng":142.3646858,"photo":"images/007.jpg","foodType":"","photoFilename":"007.jpg","mapUrl":"https://www.google.com/maps/place/%E4%B8%8A%E5%B7%9D%E7%A5%9E%E7%A4%BE/data=!4m2!3m1!1s0x5f0ce6243ecc6aa1:0xc57c6b86b04a9fb","websiteUrl":"http://www.kamikawajinja.com/","bookingUrl":""},{"id":9,"name":"旭川市外国树种标本林","orig":"Asahikawa City Foreign Tree Species Sample Forest","cat":"景点","area":"旭川市","price":"","hours":"每天 08:30～17:15","note":"外国树种见本林","address":"8 Chome-2 Kagura 7 Jo, Asahikawa, Hokkaido 070-8007日本","lat":43.753436,"lng":142.3474347,"photo":"images/009.jpg","foodType":"","photoFilename":"009.jpg","mapUrl":"https://www.google.com/maps/place/Asahikawa+City+Foreign+Tree+Species+Sample+Forest/data=!4m2!3m1!1s0x5f0ce672b0153e3b:0xaa9527abe1d26fb9","websiteUrl":"","bookingUrl":""},{"id":10,"name":"旭川站前（公交站）","orig":"旭川站前","cat":"机场车站","area":"旭川市","price":"","hours":"","note":"旭川→旭岳：07:15-09:03；09:15-11:03；12:15-14:03；14:15-16:03","address":"9-chōme-2 Miyashitadōri, Asahikawa, Hokkaido 070-0030日本","lat":43.7637444,"lng":142.3590981,"photo":"images/012.jpg","foodType":"","photoFilename":"012.jpg","mapUrl":"https://www.google.com/maps/place/%E6%97%AD%E5%B7%9D%E7%AB%99%E5%89%8D/data=!4m2!3m1!1s0x5f0ce610d9dcd76d:0x275aac6cc506db7f","websiteUrl":"","bookingUrl":""},{"id":11,"name":"Bigban 中古店（旭川宫前）","orig":"Recycle Shop Bigban Asahikawa Miyamae","cat":"购物","area":"旭川市","price":"","hours":"每天 10:00～20:00","note":"中古店，好像可以临时买一点衣服穿，因为很便宜","address":"3 Chome-2-18 Miyamae 1 Jo, Asahikawa, Hokkaido 078-8391日本","lat":43.7586001,"lng":142.3725983,"photo":"images/013.jpg","foodType":"","photoFilename":"013.jpg","mapUrl":"https://www.google.com/maps/place/Recycle+Shop+Bigban+Asahikawa+Miyamae/data=!4m2!3m1!1s0x5f0ce63e912ff137:0x5a33845a61d46d73","websiteUrl":"http://www.bigban.jp/bb-miyamae/","bookingUrl":""},{"id":12,"name":"成吉思汗·大黑屋本店","orig":"Mutton BBQ Daikokuya Main Store","cat":"餐厅","area":"旭川市","price":"日元 ￥3,000～5,000","hours":"每天 17:00～23:30","note":"人很多 提前预约","address":"日本〒070-0034 Hokkaido, Asahikawa, 4 Jodori, 5 Chome−1425 3 4 仲通","lat":43.7694439,"lng":142.3572799,"photo":"images/014.jpg","foodType":"烤肉","photoFilename":"014.jpg","mapUrl":"https://www.google.com/maps/place/Mutton+BBQ+Daikokuya+Main+Store/data=!4m2!3m1!1s0x5f0ce60c32cffe45:0x7d8e2f79c8c7fd9b","websiteUrl":"https://daikoku-jgs.com/","bookingUrl":""},{"id":13,"name":"7-Eleven 小樽钱函店","orig":"7-Eleven Otaru Zenibako","cat":"其他","area":"小樽市","price":"","hours":"24 小时营业","note":"从这里左转从停车场走下海滩","address":"2 Chome-2-15 Zenibako, Otaru, Hokkaido 047-0261日本","lat":43.1432977,"lng":141.1612614,"photo":"images/018.jpg","foodType":"","photoFilename":"018.jpg","mapUrl":"https://www.google.com/maps/place/7-Eleven+Otaru+Zenibako/data=!4m2!3m1!1s0x5f0b28dbf1e11443:0x3fbacde1f43b1484","websiteUrl":"http://www.sej.co.jp/","bookingUrl":""},{"id":14,"name":"小樽自动贩卖机坐标点①（堺町通）","orig":"放置图钉","cat":"其他","area":"小樽市","price":"","hours":"","note":"自动贩卖机","address":"43°11'32.2\"N 141°00'24.7\"E（坐标图钉，无街道地址；Plus Code: 52V4+2PH 小樽市 日本北海道）","lat":43.1432977,"lng":141.1612614,"photo":"images/vending_snow.jpg","foodType":"","photoFilename":"","mapUrl":"https://www.google.com/maps/search/43.1925596,141.0068524","websiteUrl":"","bookingUrl":""},{"id":15,"name":"小樽自动贩卖机坐标点②","orig":"(无标题)","cat":"其他","area":"小樽市","price":"","hours":"","note":"自动贩卖机","address":"43°10'37.0\"N 141°03'52.2\"E（坐标图钉，无街道地址；Plus Code: 53G7+QQQ 小樽市 日本北海道）","lat":43.195209,"lng":141.0049755,"photo":"images/vending_summer.jpg","foodType":"","photoFilename":"","mapUrl":"https://www.google.com/maps/search/43.1769509,141.0644964","websiteUrl":"","bookingUrl":""},{"id":16,"name":"史努比茶屋","orig":"Snoopy Cha-Ya","cat":"咖啡甜品","area":"小樽市","price":"","hours":"每天 09:30～17:30","note":"史努比咖啡馆","address":"日本〒047-0027 Hokkaido, Otaru, Sakaimachi, 6−4 １F","lat":43.1924273,"lng":141.0069046,"photo":"images/021.jpg","foodType":"主题咖啡","photoFilename":"021.jpg","mapUrl":"https://www.google.com/maps/place/Snoopy+Cha-Ya/data=!4m2!3m1!1s0x5f0ae0507450d8b9:0xf9c4ab9e1b4cb7ef","websiteUrl":"https://www.snoopychaya.jp/","bookingUrl":""},{"id":17,"name":"小樽 Hello Kitty 咖啡馆","orig":"Otaru Cafe x Hello Kitty","cat":"咖啡甜品","area":"小樽市","price":"日元 ￥1,000～2,000","hours":"每天 11:00～16:30","note":"三丽鸥周边和小樽限定Kitty","address":"1-6 Sumiyoshicho, Otaru, Hokkaido 047-0015日本","lat":43.1907622,"lng":141.0079205,"photo":"images/022.jpg","foodType":"主题咖啡","photoFilename":"022.jpg","mapUrl":"https://www.google.com/maps/place/Otaru+Cafe+x+Hello+Kitty/data=!4m2!3m1!1s0x5f0ae1048fddf1d5:0x83aaf9eaaf6e252d","websiteUrl":"http://otarucafehellokitty.com/","bookingUrl":""},{"id":18,"name":"米菲厨房","orig":"Miffy Kitchen","cat":"咖啡甜品","area":"小樽市","price":"","hours":"每天 09:30～17:30","note":"米菲","address":"7-31 Sakaimachi, Otaru, Hokkaido 047-0027日本","lat":43.1928629,"lng":141.0070939,"photo":"images/023.jpg","foodType":"主题咖啡","photoFilename":"023.jpg","mapUrl":"https://www.google.com/maps/place/Miffy+Kitchen/data=!4m2!3m1!1s0x5f0ae1005a79d651:0x97423e27909b34d2","websiteUrl":"https://miffykitchenbakery.jp/","bookingUrl":""},{"id":19,"name":"LeTAO 奶酪丹麦卷","orig":"Fromage Danish Dani LeTAO","cat":"咖啡甜品","area":"小樽市","price":"日元 ￥1～1,000","hours":"每天 09:00～18:00","note":"招牌奶酪丹麦卷","address":"6-13 Sakaimachi, Otaru, Hokkaido 047-0027日本","lat":43.1928629,"lng":141.0070939,"photo":"images/024.jpg","foodType":"甜品糕点","photoFilename":"024.jpg","mapUrl":"https://www.google.com/maps/place/Fromage+Danish+Dani+LeTAO/data=!4m2!3m1!1s0x5f0ae05a899a531b:0xb888341146b5865b","websiteUrl":"https://www.letao-brand.jp/shop/daniletao/","bookingUrl":""},{"id":20,"name":"LeTAO 本店","orig":"LeTAO Main Store","cat":"咖啡甜品","area":"小樽市","price":"","hours":"每天 09:00～18:00","note":"坐电梯上三楼看小樽","address":"7-16 Sakaimachi, Otaru, Hokkaido 047-0027日本","lat":43.191311,"lng":141.007433,"photo":"images/025.jpg","foodType":"甜品糕点","photoFilename":"025.jpg","mapUrl":"https://www.google.com/maps/place/LeTAO+Main+Store/data=!4m2!3m1!1s0x5f0ae05a8dc1ff03:0x729fd667601966fe","websiteUrl":"https://www.letao-brand.jp/shop/letao/","bookingUrl":""},{"id":21,"name":"北菓楼小樽本店","orig":"Kitakaro Otaru Main Shop","cat":"咖啡甜品","area":"小樽市","price":"","hours":"每天 10:00～18:00","note":"本店 奶油泡芙","address":"7-22 Sakaimachi, Otaru, Hokkaido 047-0027日本","lat":43.191783,"lng":141.0072925,"photo":"images/026.jpg","foodType":"甜品糕点","photoFilename":"026.jpg","mapUrl":"https://www.google.com/maps/place/Kitakaro+Otaru+Main+Shop/data=!4m2!3m1!1s0x5f0ae05a9a019e6f:0xc3f4e08490b22249","websiteUrl":"https://www.kitakaro.com/ext/tenpo/otaru.html","bookingUrl":""},{"id":22,"name":"小樽 Saint Germain 面包店","orig":"Otaru Saint Germain","cat":"咖啡甜品","area":"小樽市","price":"日元 ￥1～1,000","hours":"每天 07:30～20:00","note":"面包店 3号北海道牛角包","address":"日本〒047-0032 Hokkaido, Otaru, Inaho, 2 Chome−22−15 JR小樽駅構内","lat":43.191783,"lng":141.0072925,"photo":"images/027.jpg","foodType":"甜品糕点","photoFilename":"027.jpg","mapUrl":"https://www.google.com/maps/place/Otaru+Saint+Germain/data=!4m2!3m1!1s0x5f0ae1acc88f5fa5:0x3a05d404cf95c94","websiteUrl":"https://www.lairbon.co.jp/hsg2509/","bookingUrl":""},{"id":23,"name":"柳月（小樽限定冰淇淋）","orig":"Ryugetsu Co.","cat":"咖啡甜品","area":"小樽市","price":"日元 ￥1～1,000","hours":"每天 09:30～18:00","note":"小樽限定冰激凌——あずきバニラMIX","address":"3-18 Sakaimachi, Otaru, Hokkaido 047-0027日本","lat":43.1950904,"lng":141.0052035,"photo":"images/028.jpg","foodType":"甜品糕点","photoFilename":"028.jpg","mapUrl":"https://www.google.com/maps/place/Ryugetsu+Co./data=!4m2!3m1!1s0x5f0ae1a58537c33b:0xea8826c8718cc2f8","websiteUrl":"https://www.ryugetsu.co.jp/","bookingUrl":""},{"id":24,"name":"堺町通商店街","orig":"Sakaimachi Street","cat":"景点","area":"小樽市","price":"","hours":"每天 09:00～18:00","note":"堺町通商业街","address":"6-11 Sakaimachi, Otaru, Hokkaido 047-0027日本","lat":43.1915229,"lng":141.0068248,"photo":"images/029.jpg","foodType":"","photoFilename":"029.jpg","mapUrl":"https://www.google.com/maps/place/Sakaimachi+Street/data=!4m2!3m1!1s0x5f0ae05a859675e9:0x8d1c6c3cb7e4db7f","websiteUrl":"https://otaru-sakaimachi.com/","bookingUrl":""},{"id":25,"name":"天狗山","orig":"天狗山","cat":"景点","area":"小樽市","price":"","hours":"","note":"在小樽站可以买公交+缆车一日套票，这样子就不用排队买缆车票\n15:30-16:00：雪景、粉色晚霞\n16:00-16:30：蓝调时刻\n17:00后：夜景","address":"2 Chome Tenguyama, 小樽市北海道 047-0012日本","lat":43.1510299,"lng":140.9531558,"photo":"images/030.jpg","foodType":"","photoFilename":"030.jpg","mapUrl":"https://www.google.com/maps/place/%E5%A4%A9%E7%8B%97%E5%B1%B1/data=!4m2!3m1!1s0x5f0ae0c81175ce25:0xa01bad54059f5429","websiteUrl":"","bookingUrl":""},{"id":26,"name":"小樽水族馆","orig":"Otaru Aquarium","cat":"景点","area":"小樽市","price":"美元 $8.04","hours":"每天 10:00～16:00","note":"可以近距离看企鹅散步","address":"3 Chome-303 Shukutsu, Otaru, Hokkaido 047-0047日本","lat":43.2369305,"lng":141.0119143,"photo":"images/031.jpg","foodType":"","photoFilename":"031.jpg","mapUrl":"https://www.google.com/maps/place/Otaru+Aquarium/data=!4m2!3m1!1s0x5f0b1e053ca52a85:0x1b305a22d361451","websiteUrl":"http://otaru-aq.jp/","bookingUrl":"https://jp.trip.com/travel-guide/attraction/otaru/otaru-aquarium-25445678?locale=ja-US&poiType=3&allianceid=1076145&sid=4330723&s-productIdTop=84644466&source=maps&curr=USD&funnel=nav&adsource=&s-googlever=MjYxMjE5LjEyMDAwMC4xMC4xMTUuMjkuMTgxLjg4LjU0NTU5OTcyXzEy"},{"id":27,"name":"小樽祝津全景展望台","orig":"小樽祝津全景展望台","cat":"景点","area":"小樽市","price":"","hours":"24 小时营业","note":"海边展望台","address":"3 Chome Shukutsu, Otaru, Hokkaido 047-0047日本","lat":43.2381474,"lng":141.0094517,"photo":"images/032.jpg","foodType":"","photoFilename":"032.jpg","mapUrl":"https://www.google.com/maps/place/%E5%B0%8F%E6%A8%BD%E7%A5%9D%E6%B4%A5%E5%85%A8%E6%99%AF%E5%B1%95%E6%9C%9B%E5%8F%B0/data=!4m2!3m1!1s0x5f0b1e05ac13851f:0xc8f7d77009698769","websiteUrl":"https://otaru-hokkaido.com/shukutsupanoramatembodai/","bookingUrl":"https://jp.trip.com/things-to-do/experiences/Otaru-1daytrip?locale=ja-US&allianceid=1076145&sid=28350764&metaproductid=119552472&utm_medium=meta&source=maps&curr=USD&funnel=nav&adsource=&s-googlever=MjYxMjE5LjEyMDAwMC4xMC45OS4yNDUuNDMuMTA4LjQ5NzUzNjg5XzEy"},{"id":28,"name":"小樽蒸汽钟","orig":"Otaru Steam Clock","cat":"景点","area":"小樽市","price":"","hours":"","note":"蒸汽钟","address":"4 Sumiyoshicho, Otaru, Hokkaido 047-0015日本","lat":43.2381474,"lng":141.0094517,"photo":"images/033.jpg","foodType":"","photoFilename":"033.jpg","mapUrl":"https://www.google.com/maps/place/Otaru+Steam+Clock/data=!4m2!3m1!1s0x5f0ae05af64c3c0f:0x4311ab7ac684dc76","websiteUrl":"https://www.otaru-orgel.co.jp/steam-clock","bookingUrl":""},{"id":29,"name":"小樽运河","orig":"小樽運河","cat":"景点","area":"小樽市","price":"","hours":"","note":"","address":"5 Minatomachi, Otaru, Hokkaido 047-0007日本","lat":43.1995592,"lng":141.0033682,"photo":"images/034.jpg","foodType":"","photoFilename":"034.jpg","mapUrl":"https://www.google.com/maps/place/%E5%B0%8F%E6%A8%BD%E9%81%8B%E6%B2%B3/data=!4m2!3m1!1s0x5f0ae16457554cd1:0x4ee07ad75699721","websiteUrl":"https://www.city.otaru.lg.jp/docs/2020100900367/","bookingUrl":"https://www.klook.com/ja/destination/p50295512/1-things-to-do/?source_channel=googlettd&_language=ja-US&_currency=USD&_activity_id=135910&package_id=759395&google_surface=maps&google_ads_click_source=&google_funnel=nav&feed_product_id=135910&kl_package_id=759395&aid=26991"},{"id":30,"name":"钱函海滩坐标点","orig":"43°08'37.7\"N 141°09'46.6\"E","cat":"景点","area":"小樽市","price":"","hours":"","note":"从这里可以下海滩","address":"43°08'37.7\"N 141°09'46.6\"E（坐标图钉，无街道地址；Plus Code: 45V7+G5F 小樽市 日本北海道）","lat":43.1739405,"lng":141.2159828,"photo":"images/qianhan_beach.jpg","foodType":"","photoFilename":"","mapUrl":"https://www.google.com/maps/search/43.143813,141.162936","websiteUrl":"","bookingUrl":""},{"id":31,"name":"天狗山缆车站","orig":"天狗山缆车","cat":"机场车站","area":"小樽市","price":"美元 $12.37","hours":"每天 09:00～20:00","note":"缆车站","address":"2 Chome-16-15 Mogami, Otaru, Hokkaido 047-0023日本","lat":43.1745855,"lng":140.9720995,"photo":"images/036.jpg","foodType":"","photoFilename":"036.jpg","mapUrl":"https://www.google.com/maps/place/%E5%A4%A9%E7%8B%97%E5%B1%B1%E7%BC%86%E8%BD%A6/data=!4m2!3m1!1s0x5f0ae0c2af8f9435:0xb58329d8b636bafe","websiteUrl":"https://tenguyama.ckk.chuo-bus.co.jp/","bookingUrl":"https://www.klook.com/ja/activity/50815-mt-tengu-ropeway-otaru/?source_channel=googlettd&_language=ja-US&_currency=USD&_activity_id=50815&package_id=157056&google_surface=maps&google_ads_click_source=&google_funnel=nav&feed_product_id=50815&kl_package_id=157056&aid=26991"},{"id":32,"name":"钱函站","orig":"钱函","cat":"机场车站","area":"小樽市","price":"","hours":"","note":"可以下海滩走走，海滩没什么人","address":"2-chōme-2 Zenibako, Otaru, Hokkaido 047-0261日本","lat":43.1436386,"lng":141.1597135,"photo":"images/037.jpg","foodType":"","photoFilename":"037.jpg","mapUrl":"https://www.google.com/maps/place/%E9%92%B1%E5%87%BD/data=!4m2!3m1!1s0x5f0b20ac2754ff27:0xf2c78b074ed5fb3e","websiteUrl":"","bookingUrl":""},{"id":33,"name":"Chiikawa 小樽本店","orig":"ちいかわもぐもぐ本舗 小樽店","cat":"购物","area":"小樽市","price":"","hours":"每天 09:30～17:30","note":"Chiikawa小樽限定","address":"6-1 Sakaimachi, Otaru, Hokkaido 047-0027日本","lat":43.1436386,"lng":141.1597135,"photo":"images/038.jpg","foodType":"","photoFilename":"038.jpg","mapUrl":"https://www.google.com/maps/place/%E3%81%A1%E3%81%84%E3%81%8B%E3%82%8F%E3%82%82%E3%81%90%E3%82%82%E3%81%90%E6%9C%AC%E8%88%97+%E5%B0%8F%E6%A8%BD%E5%BA%97/data=!4m2!3m1!1s0x5f0ae13f54d30def:0xef306214d9b6554b","websiteUrl":"https://www.chiikawamogumogu.jp/","bookingUrl":""},{"id":34,"name":"北一硝子 Outlet","orig":"Kitaichi Glass Outlet","cat":"购物","area":"小樽市","price":"","hours":"每天 09:00～18:00","note":"北一硝子 卖杯子灯具的地方","address":"7-20 Sakaimachi, Otaru, Hokkaido 047-0027日本","lat":43.1915651,"lng":141.0073108,"photo":"images/039.jpg","foodType":"","photoFilename":"039.jpg","mapUrl":"https://www.google.com/maps/place/Kitaichi+Glass+Outlet/data=!4m2!3m1!1s0x5f0ae05a8d3a1999:0xcf8609aea4433f14","websiteUrl":"https://kitaichiglass.co.jp/","bookingUrl":""},{"id":35,"name":"北一硝子三号馆","orig":"Kitaichi Glass III","cat":"购物","area":"小樽市","price":"","hours":"每天 09:00～18:00","note":"北一硝子 玻璃专卖店","address":"7-26 Sakaimachi, Otaru, Hokkaido 047-0027日本","lat":43.1922675,"lng":141.007334,"photo":"images/040.jpg","foodType":"","photoFilename":"040.jpg","mapUrl":"https://www.google.com/maps/place/Kitaichi+Glass+III/data=!4m2!3m1!1s0x5f0ae05a9dc3ffff:0x9fde1cdddbdce4ae","websiteUrl":"","bookingUrl":""},{"id":36,"name":"小樽都通商店街","orig":"Miyako dori Shopping Street","cat":"购物","area":"小樽市","price":"","hours":"每天 10:00～18:00","note":"小樽商业街 下午5点多有很多店已经关门了","address":"11, Otaru, Hokkaido 047-0000日本","lat":43.1977413,"lng":140.9963248,"photo":"images/041.jpg","foodType":"","photoFilename":"041.jpg","mapUrl":"https://www.google.com/maps/place/Miyako+dori+Shopping+Street/data=!4m2!3m1!1s0x5f0ae05320dd55a9:0x8d4aa3df314f5264","websiteUrl":"https://www.otaru-miyakodori.com/","bookingUrl":""},{"id":37,"name":"小樽音乐盒堂","orig":"Otaru Music Box Museum","cat":"购物","area":"小樽市","price":"","hours":"每天 09:00～18:00","note":"全日本规模最大的音乐盒专卖店","address":"4-番１号 Sumiyoshicho, Otaru, Hokkaido 047-0015日本","lat":43.193224,"lng":141.0055236,"photo":"images/042.jpg","foodType":"","photoFilename":"042.jpg","mapUrl":"https://www.google.com/maps/place/Otaru+Music+Box+Museum/data=!4m2!3m1!1s0x5f0ae05a5c0c6207:0xb4994e82f592e5c7","websiteUrl":"https://www.otaru-orgel.co.jp/","bookingUrl":""},{"id":38,"name":"三角市场","orig":"Sankaku Market","cat":"餐厅","area":"小樽市","price":"","hours":"每天 07:00～17:00","note":"三角市场 早餐或午餐","address":"日本〒047-0032 Hokkaido, Otaru, Inaho, 3 Chome−10−16 三角市場内","lat":43.1990356,"lng":140.993927,"photo":"images/043.jpg","foodType":"寿司海鲜","photoFilename":"043.jpg","mapUrl":"https://www.google.com/maps/place/Sankaku+Market/data=!4m2!3m1!1s0x5f0ae1acdc5d6be7:0xfdb67ce7ef454872","websiteUrl":"http://otaru-sankaku.com/access.html","bookingUrl":"https://www.klook.com/ja/activity/234229-sapporo-otaru-canal-sakaimachi-street-full-day-tour-with-supermarket-stop/?source_channel=googlettd&_language=ja-US&_currency=USD&_activity_id=234229&package_id=757282&google_surface=maps&google_ads_click_source=&google_funnel=nav&feed_product_id=234229&kl_package_id=757282&aid=26991"},{"id":39,"name":"东海屋拉面","orig":"Ramen Tokaiya","cat":"餐厅","area":"小樽市","price":"日元 ￥1,000～2,000","hours":"每天 12:00～15:00","note":"小店 日式叉烧拉面","address":"3 Chome-7-14 Inaho, Otaru, Hokkaido 047-0032日本","lat":43.1986846,"lng":140.9957857,"photo":"images/044.jpg","foodType":"拉面","photoFilename":"044.jpg","mapUrl":"https://www.google.com/maps/place/Ramen+Tokaiya/data=!4m2!3m1!1s0x5f0ae1ad2fded2e1:0x3a99af461c8ffa4e","websiteUrl":"","bookingUrl":""},{"id":40,"name":"和牛黑泽本店","orig":"Wagyu Kurosawa Main Store","cat":"餐厅","area":"小樽市","price":"","hours":"每天 11:00～21:00","note":"和牛黑泽本店 牛肉店 只有小樽有","address":"1 Chome-11-10 Ironai, Otaru, Hokkaido 047-0031日本","lat":43.1986846,"lng":140.9957857,"photo":"images/045.jpg","foodType":"烤肉","photoFilename":"045.jpg","mapUrl":"https://www.google.com/maps/place/Wagyu+Kurosawa+Main+Store/data=!4m2!3m1!1s0x5f0ae13d9ea5ad27:0x4ae4ad21f551b8ce","websiteUrl":"https://wagyu-kurosawa.com/","bookingUrl":""},{"id":41,"name":"面屋 Unga 拉面","orig":"Menya Unga","cat":"餐厅","area":"小樽市","price":"日元 ￥1,000～2,000","hours":"每天 12:00～19:00","note":"拉面 注意看关门时间","address":"1 Chome-1-1 Ironai, Otaru, Hokkaido 047-0031日本","lat":43.1973508,"lng":141.0030096,"photo":"images/046.jpg","foodType":"拉面","photoFilename":"046.jpg","mapUrl":"https://www.google.com/maps/place/Menya+Unga/data=!4m2!3m1!1s0x5f0ae1917bd2dd07:0xef7c448242c5951d","websiteUrl":"","bookingUrl":""},{"id":42,"name":"MaShu 神宫之杜（咖啡）","orig":"MaShu 神宮の杜","cat":"咖啡甜品","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"每天 10:00～18:00","note":"坐窗边看雪的咖啡店","address":"日本〒064-0821 Hokkaido, Sapporo, Chuo Ward, Kita 1 Jonishi, 28 Chome−3−5 一般 北海道教育文化協会","lat":43.0566945,"lng":141.3138513,"photo":"images/047.jpg","foodType":"咖啡","photoFilename":"047.jpg","mapUrl":"https://www.google.com/maps/place/MaShu+%E7%A5%9E%E5%AE%AE%E3%81%AE%E6%9D%9C/data=!4m2!3m1!1s0x5f0b293ccf28165f:0xabcd362603cbf3c5","websiteUrl":"https://www.instagram.com/mashu_sweetstea?igsh=MjFmaDJpcHJ6OHl6&utm_source=qr","bookingUrl":""},{"id":43,"name":"Café Kanon 窗边咖啡厅","orig":"Café Kanon","cat":"咖啡甜品","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"每天 11:00～18:30","note":"窗边咖啡厅","address":"日本〒060-0061 Hokkaido, Sapporo, Chuo Ward, Minami 1 Jonishi, 2 Chome Odori Building, 7階 Marui Imai Sapporo Main Store","lat":43.0604011,"lng":141.3550695,"photo":"images/048.jpg","foodType":"咖啡","photoFilename":"048.jpg","mapUrl":"https://www.google.com/maps/place/Caf%C3%A9+Kanon/data=!4m2!3m1!1s0x5f0b2922f8e72fbb:0x9c1008d087151242","websiteUrl":"https://www.instagram.com/cafe__kanon/","bookingUrl":""},{"id":44,"name":"Espresso D'Works 吐司店","orig":"Espresso D'Works","cat":"咖啡甜品","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"每天 08:00～00:00","note":"北海道最好吃的吐司店","address":"4 Chome-1 Minami 4 Jonishi, Chuo Ward, Sapporo, Hokkaido 064-0804日本","lat":43.0553947,"lng":141.3529296,"photo":"images/049.jpg","foodType":"咖啡","photoFilename":"049.jpg","mapUrl":"https://www.google.com/maps/place/Espresso+D'Works/data=!4m2!3m1!1s0x5f0b29ecc4fc4e5f:0xa4dbbcfa90395db3","websiteUrl":"https://edw-dra7-coconosusukino.net/","bookingUrl":""},{"id":45,"name":"Smooch 咖啡","orig":"Smooch cafe","cat":"咖啡甜品","area":"札幌市","price":"日元 ￥1～1,000","hours":"每天 08:00～18:00","note":"中岛公园对面的小咖啡店","address":"1 Chome-4-12 Minami 11 Jonishi, Chuo Ward, Sapporo, Hokkaido 064-0811日本","lat":43.0462102,"lng":141.3562142,"photo":"images/050.jpg","foodType":"咖啡","photoFilename":"050.jpg","mapUrl":"https://www.google.com/maps/place/Smooch+cafe/data=!4m2!3m1!1s0x5f0b2a268f97b8db:0x94643c2924ad5c3a","websiteUrl":"http://www.smoochcoffee.com/","bookingUrl":""},{"id":46,"name":"北海道大学 Marche 咖啡实验室","orig":"Hokudai Marche Café & Labo","cat":"咖啡甜品","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"每天 10:00～16:00","note":"北海道大学的牛乳冰激凌","address":"日本〒060-0809 Hokkaido, Sapporo, Kita Ward, Kita 9 Jonishi, 5 Chome 1階 北海道大学","lat":43.0717772,"lng":141.3456933,"photo":"images/051.jpg","foodType":"咖啡","photoFilename":"051.jpg","mapUrl":"https://www.google.com/maps/place/Hokudai+Marche+Caf%C3%A9+%26+Labo/data=!4m2!3m1!1s0x5f0b290bd4434007:0xefdc2082c77edb16","websiteUrl":"http://www.marche-cafelabo.com/","bookingUrl":""},{"id":47,"name":"札幌农学校 JR札幌站店","orig":"Sapporo Agricultural College JR Sapporo Station Store","cat":"咖啡甜品","area":"札幌市","price":"","hours":"每天 09:00～21:00","note":"札幌农学校（北海道大学）的冰激凌店——酪農ミルクソフト","address":"日本〒060-0005 Hokkaido, Sapporo, Chuo Ward, Kita 5 Jonishi, 3 Chome 札幌ステラプレイス CENTER １F","lat":43.0679603,"lng":141.3505367,"photo":"images/052.jpg","foodType":"甜品糕点","photoFilename":"052.jpg","mapUrl":"https://www.google.com/maps/place/Sapporo+Agricultural+College+JR+Sapporo+Station+Store/data=!4m2!3m1!1s0x5f0b29465f0ce2f5:0x3cb05618543d1843","websiteUrl":"https://www.hkiosk.co.jp/shop/sapporonougakkou-jrsapporoekiten/","bookingUrl":""},{"id":48,"name":"札幌农学校 大丸札幌店","orig":"Sapporo Agricultural College Daimaru Sapporo","cat":"咖啡甜品","area":"札幌市","price":"","hours":"每天 10:00～20:00","note":"札幌农学校（北海道大学）的冰激凌店——酪農ミルクソフト","address":"日本〒060-0005 Hokkaido, Sapporo, Chuo Ward, Kita 5 Jonishi, 4 Chome−7 地下1階","lat":43.0677826,"lng":141.3499459,"photo":"images/053.jpg","foodType":"甜品糕点","photoFilename":"053.jpg","mapUrl":"https://www.google.com/maps/place/Sapporo+Agricultural+College+Daimaru+Sapporo/data=!4m2!3m1!1s0x5f0b29bf55bbb0eb:0xecdc159a66d06fc7","websiteUrl":"https://sapporoagriculturalcollege.com/","bookingUrl":""},{"id":49,"name":"町村农场 大通店","orig":"Machimura Nojo Farm Odori","cat":"咖啡甜品","area":"札幌市","price":"","hours":"每天 10:00～20:00","note":"在超市买玻璃杯装的牧场牛奶","address":"日本〒060-0042 Hokkaido, Sapporo, Chuo Ward, Odorinishi, 3 Chome−７−番地 大通ビッセ 1F","lat":43.0615124,"lng":141.3523447,"photo":"images/054.jpg","foodType":"甜品糕点","photoFilename":"054.jpg","mapUrl":"https://www.google.com/maps/place/Machimura+Nojo+Farm+Odori/data=!4m2!3m1!1s0x5f0b299cdfc33293:0xf7b7958afc762829","websiteUrl":"","bookingUrl":""},{"id":50,"name":"白腹蓝山雀可丽饼","orig":"シマエナガ Creperie","cat":"咖啡甜品","area":"札幌市","price":"","hours":"每天 12:00～22:00","note":"小推车可丽饼","address":"日本〒060-0004 Hokkaido, Sapporo, Chuo Ward, Kita 4 Jonishi, 2 Chome−１−3","lat":43.0608548,"lng":141.3513586,"photo":"images/055.jpg","foodType":"甜品糕点","photoFilename":"055.jpg","mapUrl":"https://www.google.com/maps/place/%E3%82%B7%E3%83%9E%E3%82%A8%E3%83%8A%E3%82%AC+Creperie/data=!4m2!3m1!1s0x5f0b2950df9fc713:0x91824ba651f99326","websiteUrl":"https://japoncompany.business/sapporo/547182--creperie","bookingUrl":""},{"id":51,"name":"软冰淇淋屋","orig":"The soft cream house","cat":"咖啡甜品","area":"札幌市","price":"","hours":"每天 13:00～21:00","note":"冰激凌","address":"狸小路大王ビル, 1F, 5 Chome-２３-1 Minami 2 Jonishi, Chuo Ward, Sapporo, Hokkaido 060-0062日本","lat":43.0571489,"lng":141.3512113,"photo":"images/056.jpg","foodType":"甜品糕点","photoFilename":"056.jpg","mapUrl":"https://www.google.com/maps/place/The+soft+cream+house/data=!4m2!3m1!1s0x5f0b2984ea77b327:0x81c6d539fa8ba20e","websiteUrl":"https://www.nissei-com.co.jp/cremia/","bookingUrl":""},{"id":52,"name":"nORIA 摩天轮","orig":"Ferris Wheel nORIA","cat":"景点","area":"札幌市","price":"美元 $6.19","hours":"星期日～星期四 11:00～23:00；星期五、星期六 11:00～次日 01:00","note":"摩天轮","address":"5 Chome-1-1 Minami 3 Jonishi, Chuo Ward, Sapporo, Hokkaido 060-0063日本","lat":43.0560862,"lng":141.3509242,"photo":"images/058.jpg","foodType":"","photoFilename":"058.jpg","mapUrl":"https://www.google.com/maps/place/Ferris+Wheel+nORIA/data=!4m2!3m1!1s0x5f0b2984fde40ad3:0x2cd03607e2b85d72","websiteUrl":"https://www.norbesa.jp/noria/","bookingUrl":"https://www.agoda.com/activities/search?cid=1909882&cityId=3435&selectedActivity=1714807&mseOfferId=2908059&currency=USD&gl=ja-US&gs=maps&gf=nav&gacs="},{"id":53,"name":"中岛公园","orig":"中岛公园","cat":"景点","area":"札幌市","price":"","hours":"","note":"","address":"1 Nakajimakoen, Chuo Ward, Sapporo, Hokkaido 064-0931日本","lat":43.0444888,"lng":141.3544147,"photo":"images/059.jpg","foodType":"","photoFilename":"059.jpg","mapUrl":"https://www.google.com/maps/place/%E4%B8%AD%E5%B2%9B%E5%85%AC%E5%9B%AD/data=!4m2!3m1!1s0x5f0b2a23be780609:0x3ab2ac5a26715d24","websiteUrl":"https://www.sapporo-park.or.jp/nakajima/","bookingUrl":""},{"id":54,"name":"中岛公园日本庭园","orig":"Nakajima Park Japanese Garden","cat":"景点","area":"札幌市","price":"","hours":"每天 08:30～17:00","note":"中岛公园里的庭院","address":"1-1 Nakajimakoen, Chuo Ward, Sapporo, Hokkaido 064-0931日本","lat":43.0465286,"lng":141.3530272,"photo":"images/060.jpg","foodType":"","photoFilename":"060.jpg","mapUrl":"https://www.google.com/maps/place/Nakajima+Park+Japanese+Garden/data=!4m2!3m1!1s0x5f0b2b81c3bd62f1:0x9b2b607d7575abad","websiteUrl":"https://www.sapporo-park.or.jp/nakajima/?page_id=7945","bookingUrl":""},{"id":55,"name":"中岛公园紫藤花架","orig":"Nakajima Park Wisteria trellis","cat":"景点","area":"札幌市","price":"","hours":"","note":"藤棚","address":"日本〒064-0931 Hokkaido, Sapporo, Chuo Ward, Nakajimakoen, 1, 菖蒲池","lat":43.0455087,"lng":141.3537209,"photo":"images/061.jpg","foodType":"","photoFilename":"061.jpg","mapUrl":"https://www.google.com/maps/place/Nakajima+Park+Wisteria+trellis/data=!4m2!3m1!1s0x5f0b2b2aa3a9e999:0x2f13d4bef52b1d8c","websiteUrl":"https://www.sapporo-park.or.jp/nakajima/","bookingUrl":""},{"id":56,"name":"丰平馆","orig":"Hōheikan","cat":"景点","area":"札幌市","price":"美元 $2.16","hours":"","note":"1881年开业的酒店","address":"1-20 Nakajimakoen, Chuo Ward, Sapporo, Hokkaido 064-0931日本","lat":43.0462797,"lng":141.3525643,"photo":"images/062.jpg","foodType":"","photoFilename":"062.jpg","mapUrl":"https://www.google.com/maps/place/H%C5%8Dheikan/data=!4m2!3m1!1s0x5f0b2a272bfa794d:0xdb073304d301f7dc","websiteUrl":"https://www.s-hoheikan.jp/?utm_source=GBP&utm_medium=GBP&utm_term=GBP&utm_content=GBP&utm_campaign=GBP","bookingUrl":"https://jp.trip.com/travel-guide/attraction/sapporo/hoheikan-22950163?locale=ja-US&poiType=3&allianceid=1076145&sid=4330723&s-productIdTop=87803121&source=maps&curr=USD&funnel=nav&adsource=&s-googlever=MjYxMjE5LjEyMDAwMC4xMC4xMTUuMjkuMTgxLjg4LjU0NTU5OTcyXzEy"},{"id":57,"name":"北海道大学","orig":"北海道大学","cat":"景点","area":"札幌市","price":"","hours":"每天 08:30～17:00","note":"","address":"5 Chome Kita 8 Jonishi, Kita Ward, Sapporo, Hokkaido 060-0808日本","lat":43.0779575,"lng":141.340013,"photo":"images/063.jpg","foodType":"","photoFilename":"063.jpg","mapUrl":"https://www.google.com/maps/place/%E5%8C%97%E6%B5%B7%E9%81%93%E5%A4%A7%E5%AD%A6/data=!4m2!3m1!1s0x5f0b290bc5dc9a43:0x425f98023e0b86d5","websiteUrl":"https://www.hokudai.ac.jp/","bookingUrl":""},{"id":58,"name":"北海道大学中央草坪","orig":"Hokkaido University Central Lawn","cat":"景点","area":"札幌市","price":"","hours":"","note":"中央草坪","address":"6 Chome Kita 8 Jonishi, Kita Ward, Sapporo, Hokkaido 060-0809日本","lat":43.0779575,"lng":141.340013,"photo":"images/064.jpg","foodType":"","photoFilename":"064.jpg","mapUrl":"https://www.google.com/maps/place/Hokkaido+University+Central+Lawn/data=!4m2!3m1!1s0x5f0b299178f5d5f3:0x4e2ec01ef7e3a5f5","websiteUrl":"https://www.hokudai.ac.jp/introduction/campus/campusmap/","bookingUrl":""},{"id":59,"name":"北海道大学综合博物馆","orig":"北海道大学综合博物馆","cat":"景点","area":"札幌市","price":"","hours":"每天 10:00～17:00","note":"","address":"8 Chome Kita 10 Jonishi, Kita Ward, Sapporo, Hokkaido 060-0810日本","lat":43.0726371,"lng":141.3421809,"photo":"images/065.jpg","foodType":"","photoFilename":"065.jpg","mapUrl":"https://www.google.com/maps/place/%E5%8C%97%E6%B5%B7%E9%81%93%E5%A4%A7%E5%AD%A6%E7%BB%BC%E5%90%88%E5%8D%9A%E7%89%A9%E9%A6%86/data=!4m2!3m1!1s0x5f0b2909ba0fe407:0x8b08dffb3f947809","websiteUrl":"https://www.museum.hokudai.ac.jp/","bookingUrl":""},{"id":60,"name":"北海道神宫","orig":"北海道神宫","cat":"景点","area":"札幌市","price":"","hours":"每天 07:00～16:00","note":"","address":"474 Miyagaoka, Chuo Ward, Sapporo, Hokkaido 064-0959日本","lat":43.054333,"lng":141.3077928,"photo":"images/066.jpg","foodType":"","photoFilename":"066.jpg","mapUrl":"https://www.google.com/maps/place/%E5%8C%97%E6%B5%B7%E9%81%93%E7%A5%9E%E5%AE%AB/data=!4m2!3m1!1s0x5f0b29dcc4f0a893:0xec8de2355b66d708","websiteUrl":"http://www.hokkaidojingu.or.jp/","bookingUrl":"https://www.klook.com/ja/search/result/?query=Sapporo%20Jozankei&search_scope=main_search&aid=26991&source_channel=googlettd&_language=ja-US&_currency=USD&_activity_id=148089&google_surface=maps&google_ads_click_source=&google_funnel=nav&feed_product_id=148089_2851_anc&feed_option_id=2851"},{"id":61,"name":"北海道红砖厅","orig":"Hokkaido Aka Renga (Red Brick Building)","cat":"景点","area":"札幌市","price":"美元 $1.86","hours":"每天 08:45～21:00","note":"红砖厅，定制冰箱贴","address":"日本〒060-0003 Hokkaido, Sapporo, Chuo Ward, Kita 3 Jonishi, 6 Chome 1番地","lat":43.0639188,"lng":141.3479716,"photo":"images/067.jpg","foodType":"","photoFilename":"067.jpg","mapUrl":"https://www.google.com/maps/place/Hokkaido+Aka+Renga+(Red+Brick+Building)/data=!4m2!3m1!1s0x5f0b299efe971403:0xceea1031d7c2e2a5","websiteUrl":"https://www.hokkaido-redbrick.jp/","bookingUrl":""},{"id":62,"name":"大通公园","orig":"大通公园","cat":"景点","area":"札幌市","price":"","hours":"","note":"","address":"日本〒060-0042 Hokkaido, Sapporo, Chuo Ward, Odorinishi, １〜１２丁目","lat":43.0604715,"lng":141.3560313,"photo":"images/068.jpg","foodType":"","photoFilename":"068.jpg","mapUrl":"https://www.google.com/maps/place/%E5%A4%A7%E9%80%9A%E5%85%AC%E5%9B%AD/data=!4m2!3m1!1s0x5f0b295148c5d329:0xe6cb236ed20e09e","websiteUrl":"https://odori-park.jp/","bookingUrl":"https://www.klook.com/ja/destination/p50163570/1-things-to-do/?source_channel=googlettd&_language=ja-US&_currency=USD&_activity_id=45835&package_id=139303&google_surface=maps&google_ads_click_source=&google_funnel=nav&feed_product_id=45835&kl_package_id=139303&aid=26991"},{"id":63,"name":"札幌市钟楼","orig":"札幌市钟楼","cat":"景点","area":"札幌市","price":"美元 $2.16","hours":"每天 08:45～17:10","note":"","address":"2 Chome Kita 1 Jonishi, Chuo Ward, Sapporo, Hokkaido 060-0001日本","lat":43.0625768,"lng":141.3534928,"photo":"images/069.jpg","foodType":"","photoFilename":"069.jpg","mapUrl":"https://www.google.com/maps/place/%E6%9C%AD%E5%B9%8C%E5%B8%82%E9%92%9F%E6%A5%BC/data=!4m2!3m1!1s0x5f0b297627507247:0x1b9ba84a4b04cdeb","websiteUrl":"http://sapporoshi-tokeidai.jp/","bookingUrl":"https://jp.trip.com/travel-guide/attraction/sapporo/sapporo-olympic-museum-13822249?locale=ja-US&poiType=3&allianceid=1076145&sid=4330723&s-productIdTop=53990292&source=maps&curr=USD&funnel=nav&adsource=&s-googlever=MjYxMjE5LjEyMDAwMC4xMC4xMTUuMjkuMTgxLjg4LjU0NTU5OTcyXzEy"},{"id":64,"name":"札幌电视塔","orig":"札幌电视塔","cat":"景点","area":"札幌市","price":"美元 $7.42","hours":"每天 09:00～22:00","note":"","address":"1 Chome Odorinishi, Chuo Ward, Sapporo, Hokkaido 060-0042日本","lat":43.0611047,"lng":141.3564246,"photo":"images/070.jpg","foodType":"","photoFilename":"070.jpg","mapUrl":"https://www.google.com/maps/place/%E6%9C%AD%E5%B9%8C%E7%94%B5%E8%A7%86%E5%A1%94/data=!4m2!3m1!1s0x5f0b299d5f87648d:0xe2041a78c3222031","websiteUrl":"https://www.tv-tower.co.jp/","bookingUrl":"https://www.agoda.com/activities/search?cid=1909882&cityId=3435&selectedActivity=1036950&mseOfferId=1015660&currency=USD&gl=ja-US&gs=maps&gf=nav&gacs="},{"id":65,"name":"白色恋人公园","orig":"Shiroi Koibito Park","cat":"景点","area":"札幌市","price":"美元 $7.42","hours":"每天 10:00～19:00","note":"点灯时间：每天16点00分～19点00分","address":"2 Chome-11-36 Miyanosawa 2 Jo, Nishi Ward, Sapporo, Hokkaido 063-0052日本","lat":43.0888751,"lng":141.2717042,"photo":"images/071.jpg","foodType":"","photoFilename":"071.jpg","mapUrl":"https://www.google.com/maps/place/Shiroi+Koibito+Park/data=!4m2!3m1!1s0x5f0b281264c7cb53:0xc21e3cb8d40a0191","websiteUrl":"https://www.shiroikoibitopark.jp/?utm_source=google&utm_medium=maps","bookingUrl":"https://jp.trip.com/travel-guide/attraction/sapporo/shiroi-koibito-park-10758631?locale=ja-US&poiType=3&allianceid=1076145&sid=4330723&s-productIdTop=61577296&source=maps&curr=USD&funnel=nav&adsource=&s-googlever=MjYxMjE5LjEyMDAwMC4xMC4xMTUuMjkuMTgxLjg4LjU0NTU5OTcyXzEy"},{"id":66,"name":"薄野","orig":"薄野","cat":"景点","area":"札幌市","price":"","hours":"","note":"NIKKA屏幕","address":"4 Chome-1 Minami 4 Jonishi, Chuo Ward, 札幌市 北海道 064-0804日本","lat":43.0557916,"lng":141.3543538,"photo":"images/072.jpg","foodType":"","photoFilename":"072.jpg","mapUrl":"https://www.google.com/maps/place/%E8%96%84%E9%87%8E/data=!4m2!3m1!1s0x5f0b29844f69e073:0xd5dd7c4e96e02f85","websiteUrl":"","bookingUrl":""},{"id":67,"name":"札幌站","orig":"札幌站","cat":"机场车站","area":"札幌市","price":"","hours":"","note":"","address":"4 Chome Kita 6 Jonishi, Kita Ward, Sapporo, Hokkaido 060-0806日本","lat":43.0690346,"lng":141.3524293,"photo":"images/073.jpg","foodType":"","photoFilename":"073.jpg","mapUrl":"https://www.google.com/maps/place/%E6%9C%AD%E5%B9%8C%E7%AB%99/data=!4m2!3m1!1s0x5f0b2974d2c3f903:0xa5e2b18cdd4a47a5","websiteUrl":"https://www.jrhokkaido.co.jp/network/station/station.html","bookingUrl":""},{"id":68,"name":"始祖鸟札幌品牌店","orig":"ARC'TERYX Sapporo Brand Store","cat":"购物","area":"札幌市","price":"","hours":"每天 11:00～20:00","note":"始祖鸟","address":"日本〒060-0061 Hokkaido, Sapporo, Chuo Ward, Minami 1 Jonishi, 4 Chome 1番地1","lat":43.0585979,"lng":141.3521771,"photo":"images/074.jpg","foodType":"","photoFilename":"074.jpg","mapUrl":"https://www.google.com/maps/place/ARC'TERYX+Sapporo+Brand+Store/data=!4m2!3m1!1s0x5f0b2976ffa74f7d:0xf30a155b5a5c04c4","websiteUrl":"https://arcteryx.jp/?utm_source=google&utm_medium=organic&utm_campaign=store_gmb&utm_content=sapporo-arcteryx-013","bookingUrl":""},{"id":69,"name":"札幌东急百货","orig":"Tokyu Department Store Sapporo Store","cat":"购物","area":"札幌市","price":"","hours":"每天 10:00～20:00","note":"东急百货","address":"2 Chome Kita 4 Jonishi, Chuo Ward, Sapporo, Hokkaido 060-8619日本","lat":43.0662644,"lng":141.3529538,"photo":"images/075.jpg","foodType":"","photoFilename":"075.jpg","mapUrl":"https://www.google.com/maps/place/Tokyu+Department+Store+Sapporo+Store/data=!4m2!3m1!1s0x5f0b29f9bb0adccf:0x45715bd80baa3218","websiteUrl":"https://www.tokyu-dept.co.jp/sapporo/index.html","bookingUrl":""},{"id":70,"name":"札幌大丸百货","orig":"Daimaru Sapporo","cat":"购物","area":"札幌市","price":"","hours":"每天 10:00～20:00","note":"大丸百货","address":"4 Chome-7 Kita 5 Jonishi, Chuo Ward, Sapporo, Hokkaido 060-0005日本","lat":43.0675864,"lng":141.3493125,"photo":"images/076.jpg","foodType":"","photoFilename":"076.jpg","mapUrl":"https://www.google.com/maps/place/Daimaru+Sapporo/data=!4m2!3m1!1s0x5f0b2953dff59731:0x6bf74cb37f50c042","websiteUrl":"https://www.daimaru.co.jp/sapporo/?utm_source=google_map&utm_medium=social&utm_campaign=info&utm_content=07","bookingUrl":""},{"id":71,"name":"狸小路商店街","orig":"狸小路商店街","cat":"购物","area":"札幌市","price":"","hours":"","note":"","address":"日本〒060-0062 Hokkaido, Sapporo, Chuo Ward, 南2・3条西1～7丁目","lat":43.0569639,"lng":141.3511058,"photo":"images/077.jpg","foodType":"","photoFilename":"077.jpg","mapUrl":"https://www.google.com/maps/place/%E7%8B%B8%E5%B0%8F%E8%B7%AF%E5%95%86%E5%BA%97%E8%A1%97/data=!4m2!3m1!1s0x5f0b298314dc68c9:0x3e09837aece117a1","websiteUrl":"http://www.tanukikoji.or.jp/","bookingUrl":"https://www.getyourguide.com/sapporo-l32644/sapporo-private-night-walk-susukino-city-lights-t1344985/?locale=ja-US&currency=USD&surface=maps&funnel=nav&google_ads_click_source=&product_id=1344985&option_id=2053460&partner_id=CD951"},{"id":72,"name":"三井花园饭店札幌","orig":"三井花园饭店札幌","cat":"酒店","area":"札幌市","price":"","hours":"","note":"","address":"6 Chome-18-3 Kita 5 Jonishi, Chuo Ward, Sapporo, Hokkaido 060-0005日本","lat":43.066523,"lng":141.347013,"photo":"images/078.jpg","foodType":"","photoFilename":"078.jpg","mapUrl":"https://www.google.com/maps/place/%E4%B8%89%E4%BA%95%E8%8A%B1%E5%9B%AD%E9%A5%AD%E5%BA%97%E6%9C%AD%E5%B9%8C/data=!4m2!3m1!1s0x5f0b299fee303157:0x5a6d0f9ab914b559","websiteUrl":"https://www.gardenhotels.co.jp/sapporo/?utm_source=googlebusinessprofile&utm_medium=google&utm_campaign=maps","bookingUrl":""},{"id":73,"name":"札幌华盛顿广场酒店","orig":"Sapporo Washington Hotel Plaza","cat":"酒店","area":"札幌市","price":"","hours":"","note":"华盛顿酒店","address":"1 Chome-3-9 Kita 6 Jonishi, Kita Ward, Sapporo, Hokkaido 060-0806日本","lat":43.0694177,"lng":141.3538677,"photo":"images/079.jpg","foodType":"","photoFilename":"079.jpg","mapUrl":"https://www.google.com/maps/place/Sapporo+Washington+Hotel+Plaza/data=!4m2!3m1!1s0x5f0b290df17226b3:0x8989a49e23ce997c","websiteUrl":"https://www.washingtonhotel.co.jp/whp/sapporo/?utm_source=Google&utm_medium=map&utm_campaign=gbp","bookingUrl":""},{"id":74,"name":"GARAKU 汤咖喱 sitatte札幌店","orig":"スープカレーGARAKU sitatte sapporo店","cat":"餐厅","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"星期日 11:30～15:00；星期一 17:00～20:30；星期二 11:30～15:00；星期三 17:00～20:30；星期四 11:30～15:00；星期五 17:00～20:30；星期六 11:30～15:00","note":"汤咖喱","address":"日本〒060-0002 Hokkaido, Sapporo, Chuo Ward, Kita 2 Jonishi, 3 Chome−1−20 B1F","lat":43.0642081,"lng":141.3516307,"photo":"images/080.jpg","foodType":"汤咖喱","photoFilename":"080.jpg","mapUrl":"https://www.google.com/maps/place/%E3%82%B9%E3%83%BC%E3%83%97%E3%82%AB%E3%83%AC%E3%83%BCGARAKU+sitatte+sapporo%E5%BA%97/data=!4m2!3m1!1s0x5f0b29828bada8c1:0x8679e3a0036494f9","websiteUrl":"https://s-garaku.com/","bookingUrl":""},{"id":75,"name":"GARAKU 汤咖喱 札幌本店","orig":"Soup Curry GARAKU Sapporo Main Restaurant","cat":"餐厅","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"星期日 11:30～15:00；星期一 17:00～20:30；星期二 11:30～15:00；星期三 17:00～20:30；星期四 11:30～15:00；星期五 17:00～20:30；星期六 11:30～15:00","note":"汤咖喱","address":"日本〒060-0053 Hokkaido, Sapporo, Chuo Ward, Minami 3 Johigashi, 2 Chome−6−1 プレサント南３東２ B1F","lat":43.0583997,"lng":141.3588997,"photo":"images/081.jpg","foodType":"汤咖喱","photoFilename":"081.jpg","mapUrl":"https://www.google.com/maps/place/Soup+Curry+GARAKU+Sapporo+Main+Restaurant/data=!4m2!3m1!1s0x5f0b2983866b6d43:0xe8ce13d29d5f389b","websiteUrl":"http://www.s-garaku.com/","bookingUrl":""},{"id":76,"name":"Picante 汤咖喱","orig":"Picante Soup curry","cat":"餐厅","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"每天 11:30～22:00","note":"汤咖喱","address":"日本〒001-0013 Hokkaido, Sapporo, Kita Ward, Kita 13 Jonishi, 3 Chome−2−23 アクロビュー北大前 1F ＡＣＲＯ ＶＩＥＷ ＨＯＫＵＤＡＩＭＡＥ","lat":43.070474,"lng":141.351691,"photo":"images/082.jpg","foodType":"汤咖喱","photoFilename":"082.jpg","mapUrl":"https://www.google.com/maps/place/Picante+Soup+curry/data=!4m2!3m1!1s0x5f0b290fbfc69e13:0x5565b22a579a1093","websiteUrl":"","bookingUrl":""},{"id":77,"name":"Picante 汤咖喱 札幌站前店","orig":"Picante Sapporo Eki-mae Shop","cat":"餐厅","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"星期日 11:00～15:30；星期一 11:00～19:30；星期二 11:00～15:30；星期三 11:00～19:30；星期四 11:00～19:30；星期五 11:00～19:30","note":"汤咖喱","address":"日本〒060-0002 Hokkaido, Sapporo, Chuo Ward, Kita 2 Jonishi, 1 Chome−８番地４","lat":43.070474,"lng":141.351691,"photo":"images/083.jpg","foodType":"汤咖喱","photoFilename":"083.jpg","mapUrl":"https://www.google.com/maps/place/Picante+Sapporo+Eki-mae+Shop/data=!4m2!3m1!1s0x5f0b2976145f0001:0xa17c0e2f328313ce","websiteUrl":"http://www.picante2009.com/","bookingUrl":""},{"id":78,"name":"SAMA 汤咖喱 札幌店","orig":"Soup Curry SAMA Sapporo restaurant","cat":"餐厅","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"星期日 11:30～15:00；星期一 17:00～21:30；星期二 11:30～15:00；星期三 17:00～21:30；星期四 11:30～15:00；星期五 17:00～21:30；星期六 11:30～15:00","note":"汤咖喱","address":"日本〒060-0063 Hokkaido, Sapporo, Chuo Ward, Minami 3 Jonishi, 5 Chome−33 エリオ狸小路 2Ｆ","lat":43.0563457,"lng":141.3277242,"photo":"images/084.jpg","foodType":"汤咖喱","photoFilename":"084.jpg","mapUrl":"https://www.google.com/maps/place/Soup+Curry+SAMA+Sapporo+restaurant/data=!4m2!3m1!1s0x5f0b2900328d21f9:0x44540a0c34d6cbce","websiteUrl":"https://hb-sama.com/shop/1781/","bookingUrl":""},{"id":79,"name":"SOUP CURRY KING Gateway 店","orig":"SOUP CURRY KING ゲートウェイ店","cat":"餐厅","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"星期日 11:30～21:30；星期一 11:30～15:30；星期二 11:30～15:30；星期三 17:30～21:30；星期四 11:30～15:30；星期五 17:30～21:30；星期六 11:30～15:30","note":"汤咖喱 说是很好吃","address":"日本〒060-0806 Hokkaido, Sapporo, Kita Ward, Kita 6 Jonishi, 6 Chome−2−4 にしろくビル 1F","lat":43.0632139,"lng":141.3501534,"photo":"images/085.jpg","foodType":"汤咖喱","photoFilename":"085.jpg","mapUrl":"https://www.google.com/maps/place/SOUP+CURRY+KING+%E3%82%B2%E3%83%BC%E3%83%88%E3%82%A6%E3%82%A7%E3%82%A4%E5%BA%97/data=!4m2!3m1!1s0x5f0b29f4a23cb067:0xe0f266772bcdb398","websiteUrl":"http://www.soupcurry-king.shop/","bookingUrl":""},{"id":80,"name":"SOUP CURRY KING 汤咖喱","orig":"SOUP CURRY KING","cat":"餐厅","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"星期日 11:30～21:30；星期一 11:30～15:30；星期二 17:30～21:30；星期三 11:30～15:30；星期四 17:30～21:30；星期五 15:30～17:30；星期六 11:30～15:30","note":"汤咖喱 说是很好吃","address":"日本〒060-0062 Hokkaido, Sapporo, Chuo Ward, Minami 2 Jonishi, 3 Chome−13-4 カタオカビルB1","lat":43.046381,"lng":141.3572777,"photo":"images/086.jpg","foodType":"汤咖喱","photoFilename":"086.jpg","mapUrl":"https://www.google.com/maps/place/SOUP+CURRY+KING/data=!4m2!3m1!1s0x5f0b298367f69093:0x9ca8cff6d9f20b3c","websiteUrl":"https://www.soupcurry-king.shop/","bookingUrl":""},{"id":81,"name":"Sama 汤咖喱","orig":"Sama","cat":"餐厅","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"星期日 11:00～15:00；星期一 17:00～22:00；星期二 11:00～15:00；星期三 17:00～22:00；星期四 11:00～15:00；星期五 17:00～22:00；星期六 11:00～15:00","note":"汤咖喱","address":"日本〒001-0016 Hokkaido, Sapporo, Kita Ward, Kita 16 Jonishi, 3 Chome−1−20 メゾンにれの樹 1F","lat":43.0680757,"lng":141.3277242,"photo":"images/087.jpg","foodType":"汤咖喱","photoFilename":"087.jpg","mapUrl":"https://www.google.com/maps/place/Sama/data=!4m2!3m1!1s0x5f0b291ace291a9d:0x6d9b93309da2af90","websiteUrl":"https://hb-sama.com/","bookingUrl":""},{"id":82,"name":"Suage+ 汤咖喱","orig":"Suage+ Soup Curry","cat":"餐厅","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"星期日 11:00～21:00；星期一 11:30～21:00；星期二 11:30～21:00；星期三 11:30～21:00；星期四 11:30～21:00；星期五 11:00～21:00","note":"汤咖喱","address":"日本〒064-0804 Hokkaido, Sapporo, Chuo Ward, Minami 4 Jonishi, 5 Chome−6-1 都志松ビル ２階","lat":43.055691,"lng":141.3510616,"photo":"images/088.jpg","foodType":"汤咖喱","photoFilename":"088.jpg","mapUrl":"https://www.google.com/maps/place/Suage%2B+Soup+Curry/data=!4m2!3m1!1s0x5f0b298454c641bf:0x91c019c2cebc6973","websiteUrl":"http://www.suage.info/","bookingUrl":""},{"id":83,"name":"curry&cafe sama 汤咖喱","orig":"curry&cafe sama","cat":"餐厅","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"星期日 11:30～15:00；星期一 17:00～21:30；星期二 11:30～15:00；星期三 17:00～21:30；星期四 11:30～15:00；星期五 17:00～21:30；星期六 11:30～15:00","note":"汤咖喱","address":"日本〒064-0951 Hokkaido, Sapporo, Chuo Ward, Miyanomori 1 Jo, 11 Chome−2−11 アンクレール宮の森","lat":43.056335,"lng":141.3044467,"photo":"images/089.jpg","foodType":"汤咖喱","photoFilename":"089.jpg","mapUrl":"https://www.google.com/maps/place/curry%26cafe+sama/data=!4m2!3m1!1s0x5f0b29db69e1f707:0x913353d7a5574d0b","websiteUrl":"https://hb-sama.com/shop/335/","bookingUrl":""},{"id":84,"name":"丸山 Picante 汤咖喱","orig":"Maruyama Picante","cat":"餐厅","area":"札幌市","price":"日元 ￥1,000～2,000","hours":"每天 11:00～19:30","note":"汤咖喱","address":"28 Chome-1-2 Odorinishi, Chuo Ward, Sapporo, Hokkaido 064-0820日本","lat":43.0554656,"lng":141.3154176,"photo":"images/090.jpg","foodType":"汤咖喱","photoFilename":"090.jpg","mapUrl":"https://www.google.com/maps/place/Maruyama+Picante/data=!4m2!3m1!1s0x5f0b29b184938785:0xe5d284b5f3285689","websiteUrl":"https://www.picante-curry.com/","bookingUrl":""},{"id":85,"name":"十胜猪肉饭·一品（札幌站店）","orig":"Tokachi Butadon Ippin (Stellar Place -Sapporo Station)","cat":"餐厅","area":"札幌市","price":"","hours":"每天 11:00～22:00","note":"烤肉饭","address":"6 階, 3 Chome-５番地 Kita 5 Jonishi, Chuo Ward, Sapporo, Hokkaido 060-0035日本","lat":43.0554656,"lng":141.3154176,"photo":"images/091.jpg","foodType":"猪肉盖饭","photoFilename":"091.jpg","mapUrl":"https://www.google.com/maps/place/Tokachi+Butadon+Ippin+(Stellar+Place+-Sapporo+Station)/data=!4m2!3m1!1s0x5f0b2974d9aaaaab:0x5abba00bc791c8ad","websiteUrl":"","bookingUrl":""},{"id":86,"name":"四季花丸 时计台店","orig":"Shikihanamaru Tokeidai","cat":"餐厅","area":"札幌市","price":"日元 ￥2,000～6,000","hours":"星期日 11:00～22:00；星期一 11:00～22:00；星期二 11:00～22:00；星期三 11:00～22:00；星期四 11:00～22:00；星期五 11:00～23:00；星期六 11:00～23:00","note":"四季花丸 时计台店 可以线上预约","address":"1F, 2 Chome Kita 1 Jonishi, Chuo Ward, Sapporo, Hokkaido 060-0001日本","lat":43.0630226,"lng":141.3534393,"photo":"images/092.jpg","foodType":"寿司海鲜","photoFilename":"092.jpg","mapUrl":"https://www.google.com/maps/place/Shikihanamaru+Tokeidai/data=!4m2!3m1!1s0x5f0b29465b77b19f:0x4675cffe6b4dd2b4","websiteUrl":"https://www.sushi-hanamaru.com/store/details/s05.html?p=b","bookingUrl":""},{"id":87,"name":"四季花丸 札幌站北口店","orig":"Sushi & Robatayaki SHIKI HANAMARU Kitaguchi Shop","cat":"餐厅","area":"札幌市","price":"日元 ￥1,000～6,000","hours":"星期日 11:00～20:30；星期一 11:00～14:50；星期二 17:00～21:30；星期三 11:00～14:50；星期四 17:00～21:30；星期五 11:00～14:50；星期六 17:00～21:30","note":"四季花丸 札幌站北口店 炉瑞烧","address":"日本〒060-0807 Hokkaido, Sapporo, Kita Ward, Kita 7 Jonishi, 1 Chome−2−6 Nco札幌 B1","lat":43.0698434,"lng":141.3534038,"photo":"images/093.jpg","foodType":"寿司海鲜","photoFilename":"093.jpg","mapUrl":"https://www.google.com/maps/place/Sushi+%26+Robatayaki+SHIKI+HANAMARU+Kitaguchi+Shop/data=!4m2!3m1!1s0x5f0b290cab39d4d7:0x86885e55c101d6a3","websiteUrl":"https://www.sushi-hanamaru.com/store/details/s14.html","bookingUrl":""},{"id":88,"name":"德寿 K-plac 烤肉","orig":"德寿 K-plac","cat":"餐厅","area":"札幌市","price":"","hours":"星期日 11:30～22:30；星期一 11:30～15:00；星期二 17:00～23:00；星期三 11:30～15:00；星期四 17:00～23:00；星期五 11:30～15:00；星期六 17:00～23:00","note":"烤肉","address":"日本〒060-0004 Hokkaido, Sapporo, Chuo Ward, Kita 4 Jonishi, 2 Chome カメイ札幌駅前ビル 10F","lat":43.0661521,"lng":141.3536456,"photo":"images/094.jpg","foodType":"烤肉","photoFilename":"094.jpg","mapUrl":"https://www.google.com/maps/place/%E5%BE%B7%E5%AF%BF+K-plac/data=!4m2!3m1!1s0x5f0b2975ba415b45:0xbae00cc7caa4d8e4","websiteUrl":"https://www.tokuju.com/shop/k-place/","bookingUrl":""},{"id":89,"name":"成吉思汗·达摩本店","orig":"Jingisukan Daruma Main Shop","cat":"餐厅","area":"札幌市","price":"日元 ￥2,000～6,000","hours":"每天 17:00～次日 05:00","note":"成吉思汗烤肉本店 烤羊肉","address":"日本〒064-0805 Hokkaido, Sapporo, Chuo Ward, Minami 5 Jonishi, 4 1F","lat":43.0536012,"lng":141.3535055,"photo":"images/095.jpg","foodType":"烤肉","photoFilename":"095.jpg","mapUrl":"https://www.google.com/maps/place/Jingisukan+Daruma+Main+Shop/data=!4m2!3m1!1s0x5f0b2985df15046d:0x589f2834ed083483","websiteUrl":"https://sapporo-jingisukan.info/","bookingUrl":""},{"id":90,"name":"根室花丸 COCONO 薄野店","orig":"Nemuro Hanamaru Cocono Susukino","cat":"餐厅","area":"札幌市","price":"日元 ￥2,000～3,000","hours":"每天 11:00～21:00","note":"根室花丸 COCONO薄野店\n现场10：00起取号，11：00开门\n回转寿司","address":"日本〒064-0804 Hokkaido, Sapporo, Chuo Ward, Minami 4 Jonishi, 4 Chome−1番1 ココノススキノ地下 1階","lat":43.0553516,"lng":141.3542266,"photo":"images/096.jpg","foodType":"寿司海鲜","photoFilename":"096.jpg","mapUrl":"https://www.google.com/maps/place/Nemuro+Hanamaru+Cocono+Susukino/data=!4m2!3m1!1s0x5f0b29f63b26085b:0x39461fd068164b33","websiteUrl":"https://www.sushi-hanamaru.com/store/details/cocono.html?p=a","bookingUrl":""},{"id":91,"name":"根室花丸 大同生命 Miredo 店","orig":"根室花丸","cat":"餐厅","area":"札幌市","price":"日元 ￥2,000～4,000","hours":"每天 11:00～22:00","note":"根室花丸 大同生命miredo店\n现场10：00起取号，11：00开门\n回转寿司","address":"日本〒060-0003 Hokkaido, Sapporo, Chuo Ward, Kita 3 Jonishi, 3 Chome−1−番地 大同生命札幌ビル B1F","lat":43.0647259,"lng":141.3517014,"photo":"images/097.jpg","foodType":"寿司海鲜","photoFilename":"097.jpg","mapUrl":"https://www.google.com/maps/place/%E6%A0%B9%E5%AE%A4%E8%8A%B1%E4%B8%B8/data=!4m2!3m1!1s0x5f0b29cc8846271f:0x83d3d1a83b0a274f","websiteUrl":"https://www.sushi-hanamaru.com/store/details/_miredo.html?p=b","bookingUrl":""},{"id":92,"name":"根室花丸 札幌站店","orig":"Nemuro Hanamaru at Sapporo Station","cat":"餐厅","area":"札幌市","price":"日元 ￥2,000～4,000","hours":"每天 11:00～22:00","note":"根室花丸 札幌站店\n现场10：00起取号，11：00开门\n回转寿司","address":"日本〒060-0005 Hokkaido, Sapporo, Chuo Ward, Kita 5 Jonishi, 4 Chome JRタワーステラプレイス ６階","lat":43.066327,"lng":141.350923,"photo":"images/098.jpg","foodType":"寿司海鲜","photoFilename":"098.jpg","mapUrl":"https://www.google.com/maps/place/Nemuro+Hanamaru+at+Sapporo+Station/data=!4m2!3m1!1s0x5f0b2974d87584a3:0x47acc148423e5232","websiteUrl":"https://www.sushi-hanamaru.com/store/details/s03.html?p=b","bookingUrl":""},{"id":93,"name":"花丸 薄野店","orig":"Hanamaru Susukino branch","cat":"餐厅","area":"札幌市","price":"日元 ￥2,000～6,000","hours":"星期日 11:00～22:00；星期一～星期四 11:00～15:00、17:00～22:00；星期五 11:00～15:00、17:00～23:00；星期六 11:00～23:00","note":"四季花丸 薄野店 可以线上预约","address":"日本〒064-0804 Hokkaido, Sapporo, Chuo Ward, Minami 4 Jonishi, 2 Chome−2−4 レコルトサッポロ 2F","lat":43.0555707,"lng":141.3557522,"photo":"images/099.jpg","foodType":"寿司海鲜","photoFilename":"099.jpg","mapUrl":"https://www.google.com/maps/place/Hanamaru+Susukino+branch/data=!4m2!3m1!1s0x5f0b298405efa9c1:0x2606684fc19d8855","websiteUrl":"https://www.sushi-hanamaru.com/store/details/s07.html","bookingUrl":""},{"id":94,"name":"新千岁机场","orig":"新千岁机场","cat":"机场车站","area":"千岁市","price":"","hours":"","note":"","address":"987-22 Bibi, Chitose, Hokkaido 066-0012日本","lat":42.7897788,"lng":141.6877411,"photo":"images/100.jpg","foodType":"","photoFilename":"100.jpg","mapUrl":"https://www.google.com/maps/place/%E6%96%B0%E5%8D%83%E5%B2%81%E6%9C%BA%E5%9C%BA/data=!4m2!3m1!1s0x5f7520459d5c1add:0x1aba607ce5f681f6","websiteUrl":"https://www.hokkaido-airports.com/ja/new-chitose/","bookingUrl":""}];
  var itinerary = {"1.9":[{"title":"香港T2 → 新千岁机场","cat":"航班","action":"你乘大湾区航空 HB2886 飞抵新千岁（当地时间07:00落地）","transport":"国际航班","hours":"-","price":"-","note":"红眼航班，落地后较累；入境+取行李约需40-60分钟","placeId":94,"photo":"/images/airport_hongkong.jpg","uid":"1.9-0"},{"title":"新千岁机场（等小猪）","cat":"机场","action":"在机场用餐/休息，等小猪09:45落地后会合","transport":"原地等待","hours":"机场商店多06:00后陆续开门","price":"-","note":"你落地早，在机场等女朋友","placeId":94,"photo":"/images/100.jpg","uid":"1.9-1"},{"title":"东京羽田T2 → 新千岁机场","cat":"航班","action":"小猪乘北海道航空 HD15 抵达（当地时间09:45落地）","transport":"国内航班","hours":"-","price":"-","note":"两人09:45在到达口会合（已修正为国内航班）","placeId":94,"photo":"/images/airport_haneda.jpg","uid":"1.9-2"},{"title":"新千岁机场 → 札幌站","cat":"交通","action":"乘JR快速机场线进城","transport":"JR约37分钟","hours":"-","price":"约￥1,150/人","note":"可用IC卡；行李多可坐指定席","placeId":94,"photo":"/images/100.jpg","uid":"1.9-3"},{"title":"札幌华盛顿广场酒店","cat":"酒店","action":"寄存行李（1.9-1.11入住），晚上再办理入住","transport":"步行","hours":"酒店前台","price":"-","note":"取消下午回酒店休息，晚上玩完直接回来办入住","placeId":73,"photo":"/images/079.jpg","uid":"1.9-4"},{"title":"北海道厅旧本厅舍（红砖厅舍）","cat":"景点","action":"参观历史建筑，定制冰箱贴","transport":"酒店出发步行15分（1.1km）","hours":"08:45-21:00","price":"美元 $1.86（照抄地图）","note":"由北向南顺路第一站；备注：定制冰箱贴","placeId":61,"photo":"/images/067.jpg","uid":"1.9-5"},{"title":"札幌市钟楼","cat":"景点","action":"打卡日本著名钟楼","transport":"步行9分（600m）","hours":"08:45-17:10","price":"美元 $2.16（照抄地图）","note":"17:10关门，下午前往时间充裕","placeId":63,"photo":"/images/069.jpg","uid":"1.9-6"},{"title":"大通公园","cat":"景点","action":"大通公园散步并登电视塔俯瞰市区","transport":"步行6分（350m）","hours":"公园24小时；电视塔09:00-22:00","price":"电视塔美元 $7.42（照抄地图）","note":"公园东端即电视塔；1月约16:15日落前视野佳","placeId":62,"photo":"/images/068.jpg","uid":"1.9-7"},{"title":"札幌电视塔","cat":"景点","action":"大通公园散步并登电视塔俯瞰市区","transport":"步行6分（350m）","hours":"公园24小时；电视塔09:00-22:00","price":"电视塔美元 $7.42（照抄地图）","note":"公园东端即电视塔；1月约16:15日落前视野佳","placeId":64,"photo":"/images/070.jpg","uid":"1.9-8"},{"title":"狸小路商店街","cat":"购物/景点","action":"逛有顶棚商店街，避寒购物","transport":"步行10分（750m）","hours":"店铺多至20:00","price":"免费逛","note":"室内顶棚适合傍晚降温时逛","placeId":71,"photo":"/images/077.jpg","uid":"1.9-9"},{"title":"薄野 Nikka Whisky 广告牌","cat":"景点","action":"拍摄薄野标志性霓虹夜景","transport":"步行4分（270m）","hours":"全天（夜景推荐天黑后）","price":"免费","note":"1月17:30已全黑，正好拍夜景","placeId":66,"photo":"/images/nikka_billboard.jpg","uid":"1.9-10"},{"title":"返回华盛顿酒店办理入住","cat":"酒店","action":"拿行李办理入住，洗漱休息","transport":"地铁南北线2站+步行约15分（1.9km）","hours":"酒店前台","price":"-","note":"薄野站→札幌站直达，无需换乘","placeId":73,"photo":"/images/079.jpg","uid":"1.9-11"}],"1.10":[{"title":"札幌站 → 钱函站","cat":"交通","action":"乘JR前往小樽方向，天气好就在钱函下车看海","transport":"JR约25-35分钟","hours":"-","price":"约￥500/人","note":"钱函是去小樽路上第一站","placeId":67,"photo":"/images/073.jpg","uid":"1.10-0"},{"title":"钱函海滩","cat":"景点","action":"从7-Eleven左转、停车场走下海滩；看海拍照","transport":"步行2分（150m）","hours":"7-Eleven 24小时","price":"免费","note":"就在钱函站旁；天气好来拍照，人少景美","placeId":30,"photo":"/images/qianhan_beach.jpg","uid":"1.10-1"},{"title":"7-Eleven","cat":"景点","action":"从7-Eleven左转、停车场走下海滩；看海拍照","transport":"步行2分（150m）","hours":"7-Eleven 24小时","price":"免费","note":"就在钱函站旁；天气好来拍照，人少景美","placeId":13,"photo":"/images/018.jpg","uid":"1.10-2"},{"title":"钱函站 → 小樽站","cat":"交通","action":"继续乘JR函馆本线到小樽站","transport":"步行4分+JR4站共约24分","hours":"-","price":"约￥250/人","note":"到小樽站后先买天狗山公交+缆车一日套票","placeId":32,"photo":"/images/037.jpg","uid":"1.10-3"},{"title":"小樽运河","cat":"景点","action":"运河边散步拍照（白天风景）","transport":"步行13分（900m）","hours":"24小时","price":"免费","note":"经典打卡点","placeId":29,"photo":"/images/034.jpg","uid":"1.10-4"},{"title":"堺町通商店街","cat":"景点/购物","action":"沿堺町通向东南一路逛完玻璃、Chiikawa限定、音乐盒堂","transport":"运河步行14分（1km）；街内步行衔接","hours":"堺町通/北一/音乐盒09:00-18:00；Chiikawa09:30-17:30","price":"各自不同","note":"北一硝子→音乐盒堂本馆步行仅2分（120m）","placeId":24,"photo":"/images/029.jpg","uid":"1.10-5"},{"title":"北一硝子","cat":"景点/购物","action":"沿堺町通向东南一路逛完玻璃、Chiikawa限定、音乐盒堂","transport":"运河步行14分（1km）；街内步行衔接","hours":"堺町通/北一/音乐盒09:00-18:00；Chiikawa09:30-17:30","price":"各自不同","note":"北一硝子→音乐盒堂本馆步行仅2分（120m）","placeId":34,"photo":"/images/039.jpg","uid":"1.10-6"},{"title":"Chiikawa","cat":"景点/购物","action":"沿堺町通向东南一路逛完玻璃、Chiikawa限定、音乐盒堂","transport":"运河步行14分（1km）；街内步行衔接","hours":"堺町通/北一/音乐盒09:00-18:00；Chiikawa09:30-17:30","price":"各自不同","note":"北一硝子→音乐盒堂本馆步行仅2分（120m）","placeId":33,"photo":"/images/038.jpg","uid":"1.10-7"},{"title":"音乐盒堂本馆","cat":"景点/购物","action":"沿堺町通向东南一路逛完玻璃、Chiikawa限定、音乐盒堂","transport":"运河步行14分（1km）；街内步行衔接","hours":"堺町通/北一/音乐盒09:00-18:00；Chiikawa09:30-17:30","price":"各自不同","note":"北一硝子→音乐盒堂本馆步行仅2分（120m）","placeId":37,"photo":"/images/042.jpg","uid":"1.10-8"},{"title":"小樽都通商店街","cat":"购物","action":"逛更本地化的都通商店街","transport":"西口距小樽站步行6分（400m）","hours":"10:00-18:00","price":"免费逛","note":"紧邻小樽站，逛完无缝衔接去天狗山巴士","placeId":36,"photo":"/images/041.jpg","uid":"1.10-9"},{"title":"小樽站 → 天狗山缆车站","cat":"交通","action":"乘中央巴士9路前往天狗山脚缆车站（用一日套票）","transport":"巴士约12-15分（含候车预留）","hours":"-","price":"含在一日套票","note":"小樽站买套票免排队；巴士直达山脚无需爬山","placeId":31,"photo":"/images/037.jpg","uid":"1.10-10"},{"title":"天狗山","cat":"景点","action":"15:30-16:00雪景+粉晚霞；16:00-16:30蓝调时刻；17:00后夜景","transport":"缆车","hours":"09:00-20:00（末班以现场为准）","price":"含在一日套票","note":"山顶看小樽夜景是精华","placeId":25,"photo":"/images/030.jpg","uid":"1.10-11"},{"title":"天狗山 → 小樽站 → 札幌站","cat":"交通","action":"下山乘巴士转JR返回札幌（已加宽换乘缓冲）","transport":"巴士+JR（预留约1小时更稳）","hours":"-","price":"含套票+JR约￥500","note":"天黑注意保暖与雪地防滑","placeId":25,"photo":"/images/030.jpg","uid":"1.10-12"}],"1.11":{"before":[{"title":"华盛顿酒店退房","cat":"酒店","action":"早上退房，行李寄存在酒店（或分支B直接挪至三井花园）","transport":"步行","hours":"-","price":"-","note":"2027-01-11为日本法定假日「成人の日」","placeId":73,"photo":"/images/079.jpg","uid":"1.11-before-0"},{"title":"寄存行李","cat":"酒店","action":"早上退房，行李寄存在酒店（或分支B直接挪至三井花园）","transport":"步行","hours":"-","price":"-","note":"2027-01-11为日本法定假日「成人の日」","placeId":72,"photo":"/images/078.jpg","uid":"1.11-before-1"}],"A":[{"title":"札幌站 → 旭川站","cat":"交通(分支A)","action":"乘JR特快前往旭川站（注：此段为JR特快，非地铁）","transport":"JR特快1h28m","hours":"-","price":"约￥2,400/人","note":"已按最新要求调整为07:30-08:58；冬季关注是否晚点","placeId":67,"photo":"/images/073.jpg","uid":"1.11-A-0"},{"title":"旭川站前 → 旭岳","cat":"交通(分支A)","action":"乘巴士上山前往旭岳温泉/缆车站","transport":"巴士1h39m","hours":"-","price":"往返约￥2,100","note":"换乘窗口仅17分钟，下车后直奔公交站候车","placeId":10,"photo":"/images/012.jpg","uid":"1.11-A-1"},{"title":"旭岳游客中心","cat":"景点(分支A)","action":"租大脚板雪鞋、做登山准备","transport":"步行","hours":"09:00-17:00","price":"-","note":"提前9分钟抵达，准备时间更充足","placeId":3,"photo":"/images/002.jpg","uid":"1.11-A-2"},{"title":"旭岳索道","cat":"景点(分支A)","action":"缆车上山→徒步地狱谷喷气孔→视体力登顶","transport":"缆车+徒步","hours":"缆车周一06:30-17:30；末班下山15:40","price":"徒步往返券2800円","note":"右队买票左队上车；仅收现金/信用卡，不能支付宝微信","placeId":4,"photo":"/images/003.jpg","uid":"1.11-A-3"},{"title":"地狱谷与喷气孔","cat":"景点(分支A)","action":"缆车上山→徒步地狱谷喷气孔→视体力登顶","transport":"缆车+徒步","hours":"缆车周一06:30-17:30；末班下山15:40","price":"徒步往返券2800円","note":"右队买票左队上车；仅收现金/信用卡，不能支付宝微信","placeId":2,"photo":"/images/001.jpg","uid":"1.11-A-4"},{"title":"旭岳徒步","cat":"景点(分支A)","action":"缆车上山→徒步地狱谷喷气孔→视体力登顶","transport":"缆车+徒步","hours":"缆车周一06:30-17:30；末班下山15:40","price":"徒步往返券2800円","note":"右队买票左队上车；仅收现金/信用卡，不能支付宝微信","placeId":5,"photo":"/images/004.jpg","uid":"1.11-A-5"},{"title":"缆车下山","cat":"交通(分支A)","action":"务必赶末班下山缆车15:40","transport":"缆车","hours":"末班15:40","price":"含往返券","note":"错过末班只能徒步下山，非常危险","placeId":4,"photo":"/images/003.jpg","uid":"1.11-A-6"},{"title":"旭岳 → 旭川站","cat":"交通(分支A)","action":"乘巴士下山","transport":"巴士1h38m","hours":"-","price":"含往返","note":"班次：09:55/11:55/14:55/16:55","placeId":5,"photo":"/images/001.jpg","uid":"1.11-A-7"},{"title":"旭川站 → 札幌站","cat":"交通(分支A)","action":"乘JR特快返回札幌","transport":"JR约1h25m","hours":"-","price":"约￥2,400/人","note":"抵达札幌后取行李去三井花园酒店入住","placeId":10,"photo":"/images/012.jpg","uid":"1.11-A-8"}],"B":[{"title":"华盛顿退房 → 行李直接寄存三井花园","cat":"酒店(分支B)","action":"提前把行李挪到三井花园饭店札幌寄存","transport":"步行12分（850m）","hours":"酒店前台","price":"-","note":"晚上从白色恋人回来无需再折返华盛顿取行李","placeId":73,"photo":"/images/079.jpg","uid":"1.11-B-0"},{"title":"北海道大学","cat":"景点(分支B)","action":"校园散步、中央草坪；逛综合博物馆","transport":"步行15-18分（1.3km）","hours":"博物馆10:00-17:00（冬季或16:00闭馆）","price":"博物馆免费","note":"平日周一休馆，但1.11逢成人节假日照常开馆；出发前复核公告","placeId":57,"photo":"/images/063.jpg","uid":"1.11-B-1"},{"title":"中央草坪","cat":"景点(分支B)","action":"校园散步、中央草坪；逛综合博物馆","transport":"步行15-18分（1.3km）","hours":"博物馆10:00-17:00（冬季或16:00闭馆）","price":"博物馆免费","note":"平日周一休馆，但1.11逢成人节假日照常开馆；出发前复核公告","placeId":58,"photo":"/images/064.jpg","uid":"1.11-B-2"},{"title":"综合博物馆","cat":"景点(分支B)","action":"校园散步、中央草坪；逛综合博物馆","transport":"步行15-18分（1.3km）","hours":"博物馆10:00-17:00（冬季或16:00闭馆）","price":"博物馆免费","note":"平日周一休馆，但1.11逢成人节假日照常开馆；出发前复核公告","placeId":59,"photo":"/images/065.jpg","uid":"1.11-B-3"},{"title":"北海道大学 → 中岛公园","cat":"交通(分支B)","action":"北12条站乘地铁南北线至幌平桥站（或中岛公园站）","transport":"南北线5站+步行共约26分","hours":"-","price":"-","note":"若先看北侧丰平馆，在中岛公园站下车更近","placeId":53,"photo":"/images/063.jpg","uid":"1.11-B-4"},{"title":"中岛公园","cat":"景点(分支B)","action":"公园散步、参观丰平馆与日本庭园","transport":"园内步行","hours":"公园24h；丰平馆09:00-17:00","price":"丰平馆美元 $2.16","note":"都在中岛公园内，一次逛完","placeId":53,"photo":"/images/059.jpg","uid":"1.11-B-5"},{"title":"日本庭园","cat":"景点(分支B)","action":"公园散步、参观丰平馆与日本庭园","transport":"园内步行","hours":"公园24h；丰平馆09:00-17:00","price":"丰平馆美元 $2.16","note":"都在中岛公园内，一次逛完","placeId":54,"photo":"/images/060.jpg","uid":"1.11-B-6"},{"title":"丰平馆","cat":"景点(分支B)","action":"公园散步、参观丰平馆与日本庭园","transport":"园内步行","hours":"公园24h；丰平馆09:00-17:00","price":"丰平馆美元 $2.16","note":"都在中岛公园内，一次逛完","placeId":56,"photo":"/images/062.jpg","uid":"1.11-B-7"},{"title":"中岛公园 → 白色恋人公园","cat":"交通(分支B)","action":"南北线到大通换东西线到宫之泽站+步行","transport":"地铁换乘+步行共约44分","hours":"-","price":"-","note":"预留充足换乘缓冲，稳赶16:00点灯","placeId":53,"photo":"/images/059.jpg","uid":"1.11-B-8"},{"title":"白色恋人公园","cat":"景点(分支B)","action":"欣赏点灯夜景与巧克力工厂","transport":"园内","hours":"10:00-19:00；点灯16:00-19:00","price":"美元 $7.42（照抄地图）","note":"分支B的傍晚核心亮点","placeId":65,"photo":"/images/071.jpg","uid":"1.11-B-9"}],"after":[{"title":"白色恋人公园 → 三井花园饭店入住","cat":"酒店","action":"东西线到大通换东丰线到札幌站+步行回三井花园","transport":"地铁换乘+步行共约40分","hours":"酒店前台","price":"-","note":"直接入住休息（分支A则在20:10回札幌后取行李入住）","placeId":65,"photo":"/images/071.jpg","uid":"1.11-after-0"}]},"1.12":[{"title":"收拾行李","cat":"酒店","action":"整理行李","transport":"酒店内","hours":"-","price":"-","note":"最后一天","placeId":73,"photo":"/images/079.jpg","uid":"1.12-0"},{"title":"札幌站周边轻松逛 / 补买伴手礼","cat":"购物","action":"退房并逛站前商场（东急/大丸10:00开门）","transport":"步行","hours":"东急/大丸10:00-20:00","price":"自定","note":"不要走远，随时准备去机场","placeId":67,"photo":"/images/073.jpg","uid":"1.12-1"},{"title":"取行李前往札幌站JR站台","cat":"酒店","action":"集合准备出发","transport":"步行","hours":"-","price":"-","note":"-","placeId":67,"photo":"/images/073.jpg","uid":"1.12-2"},{"title":"札幌站 → 新千岁机场","cat":"交通","action":"乘JR快速机场线前往机场","transport":"JR约37分钟","hours":"-","price":"约￥1,150/人","note":"视天气决定是否提前去机场，防暴雪致JR停运","placeId":94,"photo":"/images/073.jpg","uid":"1.12-3"},{"title":"新千岁机场（值机+候机+午餐）","cat":"机场","action":"国际航班提前2-3小时到，办理值机/退税/安检","transport":"机场内","hours":"-","price":"-","note":"两人同乘15:00起飞；暴雪预警时提前至10:00前出发","placeId":94,"photo":"/images/100.jpg","uid":"1.12-4"},{"title":"新千岁 → 东京羽田T2","cat":"航班","action":"小猪乘北海道航空 HD26 起飞","transport":"国内航班","hours":"-","price":"-","note":"小猪16:40到羽田（已修正为国内航班）","placeId":94,"photo":"/images/100.jpg","uid":"1.12-5"},{"title":"新千岁 → 香港T1","cat":"航班","action":"你乘大湾区航空 HB2883 起飞","transport":"国际航班","hours":"-","price":"-","note":"你20:30到香港T1","placeId":94,"photo":"/images/100.jpg","uid":"1.12-6"}]};
  var flights = [{"key":"me_out","iata":"HB2886","who":"我","date":"2027-01-09","dateLabel":"1.9 周六","dep":"香港T2","arr":"新千岁","time":"01:15 – 07:00","depTime":"01:15","arrTime":"07:00","note":"红眼，落地后要在机场等小猪"},{"key":"pig_out","iata":"HD15","who":"小猪","date":"2027-01-09","dateLabel":"1.9 周六","dep":"东京羽田T2","arr":"新千岁","time":"08:15 – 09:45","depTime":"08:15","arrTime":"09:45","note":"日本国内航班"},{"key":"me_back","iata":"HB2883","who":"我","date":"2027-01-12","dateLabel":"1.12 周二","dep":"新千岁","arr":"香港T1","time":"15:00 – 20:30","depTime":"15:00","arrTime":"20:30","note":"国际航班"},{"key":"pig_back","iata":"HD26","who":"小猪","date":"2027-01-12","dateLabel":"1.12 周二","dep":"新千岁","arr":"东京羽田T2","time":"15:00 – 16:40","depTime":"15:00","arrTime":"16:40","note":"日本国内航班"}];

  // 覆盖备注
  places.forEach(function (p) {
    if (notes[p.id]) p.note = notes[p.id];
    // 图片路径改为相对路径，保证 GitHub Pages 子目录可用
    if (p.photo) p.photo = p.photo.replace(/^\//, '');
  });
  // 行程项图片路径同样处理
  Object.keys(itinerary).forEach(function (day) {
    var d = itinerary[day];
    var fix = function (item) { if (item.photo) item.photo = item.photo.replace(/^\//, ''); };
    if (Array.isArray(d)) d.forEach(fix);
    else if (d && typeof d === 'object') {
      if (Array.isArray(d.before)) d.before.forEach(fix);
      if (Array.isArray(d.A)) d.A.forEach(fix);
      if (Array.isArray(d.B)) d.B.forEach(fix);
    }
  });

  return {
    config: config,
    places: places,
    itinerary: itinerary,
    flights: flights,
    notes: notes
  };
})();

// 详情页高清照片及署名，列表继续使用原始照片。
window.TRAVEL_PHOTOS = {
  "26": {
    "photo": "images/hd-26.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Otaru_aquarium_201909.jpg",
    "license": "CC BY-SA 4.0",
    "title": "Otaru_aquarium_201909.jpg",
    "author": "切干大根"
  },
  "37": {
    "photo": "images/hd-37.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Otaru-orgel-do%2CMusical_box_museum%2C%E5%B0%8F%E6%A8%BD%E3%82%AA%E3%83%AB%E3%82%B4%E3%83%BC%E3%83%AB%E5%A0%826180194.JPG",
    "license": "CC BY-SA 3.0",
    "title": "Otaru-orgel-do,Musical_box_museum,小樽オルゴール堂6180194.JPG",
    "author": "松岡明芳"
  },
  "53": {
    "photo": "images/hd-53.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Nakajima_Park_Sapporo04n4272.jpg",
    "license": "CC BY 2.5",
    "title": "Nakajima_Park_Sapporo04n4272.jpg",
    "author": "663highland"
  },
  "60": {
    "photo": "images/hd-60.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%28JPN-Hokkaido%29_Hokkaido_Shrine_2026-06-06.jpg",
    "license": "CC BY 4.0",
    "title": "(JPN-Hokkaido)_Hokkaido_Shrine_2026-06-06.jpg",
    "author": "S5A-0043"
  },
  "66": {
    "photo": "images/hd-66.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Spectaculars_of_Susukino-Sapporo.jpg",
    "license": "CC BY-SA 4.0",
    "title": "Spectaculars_of_Susukino-Sapporo.jpg",
    "author": "Chatama"
  },
  "29": {
    "photo": "images/hd-29.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Otaru_Canal_Night.jpg",
    "license": "CC BY-SA 4.0",
    "title": "Otaru Canal Night.jpg",
    "author": "Haha169"
  }
};


window.GUIDE = {
  "2": {
    "body": "约三千至两千年前，旭岳山体崩塌，在西侧留下马蹄形的地狱谷火口。今天看到的白色喷气，就在这片火山地形中升起。如果从远处看，先找峰顶下一片向外敞开的凹地，再沿着谷壁找喷气口。雪地上白雾和云层很难分辨，连续从同一处岩缝升起的才是火山喷气。",
    "links": [
      "https://www.data.jma.go.jp/vois/data/sapporo/107_Taisetusan/107_index.html"
    ]
  },
  "3": {
    "body": "游客中心于2019年重新开放。馆内从火山地貌讲起，串起大雪山的高山植物、野生动物和人类活动。冬天从索道下站望过去，山坡几乎只有一片白色。馆里的地形展示却能帮你看清林线、山脊和火口的位置，理解为什么同一座山上会有森林、矮灌丛和大片裸岩。",
    "links": [
      "https://www.visit-hokkaido.jp/spot/detail_12568.html"
    ]
  },
  "5": {
    "body": "旭岳属于大雪山火山群。山顶西侧缺了一角的轮廓，记录着数千年前的一次山体崩塌。海拔2291米的旭岳是北海道最高峰。从山脚到姿见一带，树木逐渐低矮，山坡留下大面积裸露的岩石。晴天可以把眼前的山脊和地图上的火口边缘对照着看。",
    "links": [
      "https://www.data.jma.go.jp/vois/data/sapporo/107_Taisetusan/107_index.html"
    ]
  },
  "8": {
    "body": "1893年，旭川市街还在规划时，当地人在预定的市区内奉祀天照大神。上川神社后来随城市发展数次迁移。今天的神社坐落在神乐冈公园一带。参道穿过树林，一路从街道走向更高的社殿。参拜后回望来路，便能体会这片林地与周围街区之间的高差。",
    "links": [
      "https://hokkaidojinjacho.jp/%E4%B8%8A%E5%B7%9D%E7%A5%9E%E7%A4%BE/"
    ]
  },
  "9": {
    "body": "1898年，这里开始试种北美白松和欧洲落叶松等外来树种。今日林间并排生长的不同树木，最初是为了观察它们能否适应北海道。从林缘向里看，笔直的树列保留了试验林的布局。冬天尤其容易看出区别，落叶松已经落针，常绿的松树仍有浓密的树冠，积雪也在枝间形成不同的轮廓。",
    "links": [
      "https://www.city.asahikawa.hokkaido.jp/kurashi/329/348/353/p000204.html"
    ]
  },
  "11": {
    "body": "2023年10月，宫前店扩建一楼的工具区，开设工具专馆。这家二手店也因此留下了旭川旧工具流转的一个窗口。在北海道，冬季除雪、庭院养护和户外旅行都需要专门的器具。逛店时不妨留意工具区和户外用品区，看看不同季节的生活需求如何反映在货架上。",
    "links": [
      "https://www.bigban.jp/kk-miyamae/"
    ]
  },
  "12": {
    "menu": [
      [
        "大黑拼盘·四种部位",
        "2915",
        "大黒セット"
      ],
      [
        "厚切羊排",
        "1650",
        "厚切りチョップ"
      ],
      [
        "生羊肩里脊",
        "935",
        "生ラム肩ロース"
      ]
    ],
    "note": "品牌报道，分店供货可能不同。",
    "links": [
      "https://sasaru.media/article/gourmet/20251031_004/"
    ]
  },
  "13": {
    "body": "这家钱函分店所属的便利店品牌于1978年进入北海道。道内第一家店开在札幌北33条，靠近刚通车的地铁站。从札幌往小樽走，铁路在钱函附近贴近海岸。1880年手宫至札幌的铁路通车时，钱函便设有车站。如今这段沿海通道依然把札幌市区和小樽港连在一起。",
    "links": [
      "https://sapporo-sokuho.com/archives/post-40338.html"
    ]
  },
  "14": {
    "body": "这枚图钉位于堺町一带。街上的木骨石造仓库曾服务于港口贸易，1983年北一硝子将旧仓库改作店铺，街区逐渐转向观光。沿街不妨抬头看店招上方。屋檐、石墙和二楼窗框往往比一楼橱窗更能看出旧建筑的尺度。把这些细节和现代售货机放在同一个画面里，年代差异格外明显。",
    "links": [
      "https://otaru-sakaimachi.com/greeting/"
    ]
  },
  "15": {
    "body": "小樽开港后的货物转运，长期依靠往返于大船和岸边仓库之间的驳船。1923年建成的运河缩短了驳船到仓库的距离。后来港口装卸逐渐转向码头，旧仓库有了新的用途。沿街步行拍摄时，可以留意日常街景与旧港建筑的对比。",
    "links": [
      "https://www.city.otaru.lg.jp/docs/2020100900367/"
    ]
  },
  "16": {
    "menu": [
      [
        "苦巧克力史努比烧·堂食",
        "356",
        "スヌーピーやき ビターチョコ"
      ],
      [
        "和栗奶油史努比烧",
        "350",
        "スヌーピーやき 和栗クリーム"
      ],
      [
        "卡仕达史努比烧",
        "",
        "スヌーピーやき カスタード"
      ]
    ],
    "note": "访客记录，栗子口味可能为季节限定。",
    "links": [
      "https://tabelog.com/hokkaido/A0106/A010601/1074663/",
      "https://tabelog.com/hokkaido/A0106/A010601/1074663/dtlrvwlst/B537345100/"
    ]
  },
  "17": {
    "menu": [
      [
        "意式肉酱面",
        "1000",
        "ミートソースパスタ"
      ],
      [
        "松饼",
        "900",
        "パンケーキ"
      ],
      [
        "焦糖拿铁",
        "600",
        "キャラメルラテ"
      ]
    ],
    "links": [
      "https://map.yahoo.co.jp/v3/place/3An-BaltB8g/menu"
    ]
  },
  "18": {
    "menu": [
      [
        "酱油米果",
        "378",
        "しょうゆせんべい"
      ],
      [
        "米菲铜锣烧",
        "",
        "みっふぃーどらやき"
      ],
      [
        "琥珀糖",
        "",
        "こはく糖"
      ]
    ],
    "note": "原坐标是点心铺，烘焙店在同街另一门牌。后两款请到港町面包店选购。",
    "links": [
      "https://map.yahoo.co.jp/v3/place/HUsHlFzfqug/menu"
    ]
  },
  "19": {
    "menu": [
      [
        "芝士丹麦酥",
        "400",
        "フロマージュデニッシュ"
      ],
      [
        "北海道苹果芝士派",
        "590",
        "アップルパイ 北海道りんご"
      ],
      [
        "香肠芝士派",
        "690",
        "ソーセージチーズパイ"
      ]
    ],
    "links": [
      "https://tabelog.com/hokkaido/A0106/A010601/1009176/dtlmenu/"
    ]
  },
  "20": {
    "menu": [
      [
        "奇迹口溶双拼蛋糕配饮品",
        "1700",
        "奇跡の口どけセット"
      ],
      [
        "巧克力诱惑配饮品",
        "1700",
        "ショコラの誘惑セット"
      ],
      [
        "黄金牛奶蒙布朗配饮品",
        "1870",
        "黄金のミルクモンブランセット"
      ]
    ],
    "links": [
      "https://www.letao-brand.jp/wp-content/themes/letaobrand/assets/images/page/letao_cafemenu.pdf?2605=#page=3",
      "https://tabelog.com/hokkaido/A0106/A010601/1000304/dtlmenu/"
    ]
  },
  "21": {
    "menu": [
      [
        "北菓楼原味软冰淇淋",
        "540",
        "北菓楼ソフトクリーム"
      ],
      [
        "皮斯科特泡芙",
        "324",
        "ピスコット"
      ],
      [
        "咖啡漂浮冰淇淋",
        "540",
        "コーヒーフロート"
      ]
    ],
    "links": [
      "https://sitakke.jp/post/21830/2/",
      "https://tabelog.com/hokkaido/A0106/A010601/1006906/dtlrvwlst/B522167381/"
    ]
  },
  "22": {
    "menu": [
      [
        "小樽炸鸡盐面包",
        "367",
        "小樽ザンギ塩パン"
      ],
      [
        "经典盐面包",
        "194",
        "塩パン"
      ],
      [
        "小樽红豆面包·粹",
        "201",
        "小樽あんぱん 粋"
      ]
    ],
    "note": "品牌价，部分门店有差异。",
    "links": [
      "https://www.lairbon.co.jp/hsg2509/menu/%E4%BA%BA%E6%B0%97%E5%95%86%E5%93%81/"
    ]
  },
  "23": {
    "menu": [
      [
        "十胜红豆软冰淇淋",
        "386",
        "十勝あずきのソフトクリーム"
      ],
      [
        "红豆挞配香草软冰淇淋",
        "500",
        "あんタルトとバニラソフト"
      ],
      [
        "红豆黄油夹心酥",
        "",
        "あんバタサン"
      ]
    ],
    "links": [
      "https://www.jalan.net/news/article/811227/",
      "https://tabelog.com/hokkaido/A0106/A010601/1071045/dtlrvwlst/B512257383/"
    ]
  },
  "24": {
    "body": "明治到昭和年间的商铺、仓库构成了堺町的街景。1983年，北一硝子将旧仓库改成三号馆，带动了这条老街的观光生意。看老街时很容易被橱窗吸引，不妨先从街对面看二楼。旧商铺常有整排窗户，仓库则更强调厚重的墙体和宽阔的出入口，两者至今仍在街面上交替出现。",
    "links": [
      "https://otaru-sakaimachi.com/greeting/"
    ]
  },
  "25": {
    "body": "早在1913年，小樽商科大学前身的滑雪部就曾集体滑雪登山。1952年，天狗山又成为日本冬季国体滑雪赛场。从山顶向海面看，坡道从脚下一路伸向港湾，市区被夹在海与山之间。入夜后，港口的弧线和山坡上密集的街灯把这种地形勾勒得尤其清楚。",
    "links": [
      "https://www.city.otaru.lg.jp/docs/2020102700255/"
    ]
  },
  "26": {
    "body": "1958年，北海道大博览会在这里设立海洋会场。博览会落幕后，展示北海道近海生物的水族馆延续了下来。馆址就在祝津海岸，外面是渔港和礁石，馆里则能近看冷水海域的生物。冬季企鹅在雪地上行走时，可以仔细看它们怎样张开短翅，在起伏的雪面上保持平衡。",
    "links": [
      "https://otaru-aq.jp/outline"
    ]
  },
  "27": {
    "body": "展望台下的祝津曾靠鲱鱼捕捞兴盛起来。海边留下的渔家住宅、番屋和石仓，记录了渔获上岸后的加工和储藏生活。站在高处，视线可以从突出的岬角移向内侧的港湾。同一片海岸，一面直接迎着日本海的风浪，另一面则形成了可以停船的水面，这也是理解渔村选址的好角度。",
    "links": [
      "https://www.city.otaru.lg.jp/docs/2020100900923/"
    ]
  },
  "28": {
    "body": "1994年6月25日，这座蒸汽钟落户童话十字路口。制作者雷蒙德·桑德斯也曾在温哥华煤气镇制作蒸汽钟。每隔十五分钟，报时声就会在音乐盒堂门前响起。等候时可以观察钟顶的管子，冬天气温低，逸出的水汽在空中格外显眼，比单拍一张钟面更有意思。",
    "links": [
      "https://www.otaru-orgel.co.jp/steam-clock"
    ]
  },
  "29": {
    "body": "1923年，小樽在近岸填海，留出一条供驳船转运货物的水道。经过十多年的保存争论，1986年部分水面被填平，沿岸留下了今天的步道。仔细看水道的弧线，它沿着旧海岸延伸。对岸成排石仓的门原本朝向卸货的船，今天倒映在水中的仓库外墙，曾是港口最忙碌的一面。",
    "links": [
      "https://www.city.otaru.lg.jp/docs/2020100900367/"
    ]
  },
  "30": {
    "body": "1880年，连接手宫与札幌的铁路开通，钱函也设了车站。今天海滩边的铁路线，延续了这段沿海交通史。从车窗看出去，列车在钱函与朝里之间几乎贴着日本海行驶。冬天海滩被雪覆盖，海水、积雪和防波设施在岸边分成几道长线，清楚地标出铁路与海的距离。",
    "links": [
      "https://www.city.otaru.lg.jp/docs/2020102700323/"
    ]
  },
  "33": {
    "body": "2026年7月，吉伊卡哇美食主题商店在小樽开设分店。这家新店为老商街增添了以食品和角色周边为主的去处。逛店时可以找找包装上的地域图案，再和街上糕点铺的礼盒对照。小樽老街曾以仓储和批发为主，如今食品、礼盒和小型纪念品成了沿街店铺的重要商品。",
    "links": [
      "https://www.chiikawamogumogu.jp/2026/05/29/post-1781/"
    ]
  },
  "34": {
    "body": "北一硝子的前身浅原硝子创立于1901年。当时小樽是北海道重要的物流港，玻璃制品与渔业和日常照明密切相关。早年的玻璃浮球帮助渔网在水中保持位置，煤油灯则照亮了没有电灯的屋子。今天再看店里的杯盘和灯具，会发现同一种材料怎样从港口用品变成餐桌上的日用品。",
    "links": [
      "https://kitaichiglass.co.jp/ayumi/"
    ]
  },
  "35": {
    "body": "三号馆原是1891年建成的渔业仓库。1983年改作玻璃店后，木骨石造的外墙仍保留着港口仓库的轮廓。走进馆内，留意脚下通道里留下的轨道和头顶的木梁。过去运货的路线穿过仓库，如今人们沿着它走向不同展厅。北一厅里点亮的油灯还保留了早年的照明方式。",
    "links": [
      "https://otaru-sakaimachi.com/shop/kitaichi/"
    ]
  },
  "36": {
    "body": "1904年，今天的小樽站一带有了车站，往来旅客带动了附近店铺。1921年，街坊成立町内会，逐渐形成今天的都通商圈。与靠近港口的仓库街相比，这条街更贴近车站和日常采购路线。沿拱廊慢慢走，留意店铺窄而连续的门面，冬季遮棚让行人在下雪时也能从容逛街。",
    "links": [
      "https://moula.jp/articles/life/entry-5099.html"
    ]
  },
  "37": {
    "body": "1989年，小樽音乐盒堂在如今的本馆所在地开业。走进老建筑，玻璃柜与木架间的音乐盒为这条港口老街添了一段新的商业记忆。本馆所在的建筑建于1912年，曾用作米商的办公楼。站在街角能看清红砖外墙和拱形窗，进门后再抬头看挑高的木构空间，内外使用了截然不同的材料。",
    "links": [
      "https://www.otaru-orgel.co.jp/company"
    ]
  },
  "38": {
    "menu": [
      [
        "三拼自选海鲜丼·普通",
        "2970",
        "わがまま丼 三品・普通"
      ],
      [
        "四拼自选海鲜丼·普通",
        "3520",
        "わがまま丼 四品・普通"
      ],
      [
        "三拼自选海鲜丼·小",
        "2750",
        "わがまま丼 三品・小"
      ]
    ],
    "note": "市场内「滝波食堂」的价格，各摊位独立经营。",
    "links": [
      "https://otaru.gr.jp/shop/takinamisyokudou"
    ]
  },
  "39": {
    "menu": [
      [
        "酱油拉面",
        "950",
        "醤油らーめん"
      ],
      [
        "小份鲣鱼饭",
        "220",
        "鰹めし（小）"
      ],
      [
        "蒜香叉烧味噌拉面",
        "1250",
        "にんにくチャーシュー味噌らーめん"
      ]
    ],
    "note": "按稻穗三丁目地址匹配到「渡海家」，价格来自旧食记。汤售完可能提前打烊。",
    "links": [
      "https://retty.me/area/PRE01/ARE446/SUB26101/100000450544/",
      "https://yanagawa-st.com/blog/shoplist/tokaiya/"
    ]
  },
  "40": {
    "menu": [
      [
        "和牛寿喜烧定食",
        "3850",
        "和牛すき焼き定食"
      ],
      [
        "和牛寿喜烧御膳",
        "4950",
        "和牛すき焼き御膳"
      ],
      [
        "白老牛寿喜烧御膳",
        "14300",
        "白老牛すき焼き御膳"
      ]
    ],
    "links": [
      "https://wagyu-kurosawa.com/honten/"
    ]
  },
  "41": {
    "menu": [
      [
        "味噌拉面",
        "890",
        "味噌ラーメン"
      ],
      [
        "味噌黄油玉米拉面",
        "1200",
        "味噌バターコーンラーメン"
      ],
      [
        "叉烧酱油拉面",
        "970",
        "チャーシュー醤油ラーメン"
      ],
      [
        "酱油拉面",
        "850",
        "醤油ラーメン"
      ],
      [
        "盐味拉面",
        "850",
        "塩ラーメン"
      ]
    ],
    "note": "出拔小路「丸麺うんが」公布价。",
    "links": [
      "https://otaru-denuki.com/shop/menya-unga/"
    ]
  },
  "42": {
    "menu": [
      [
        "黄油夹心饼",
        "490起",
        "バターサンド"
      ],
      [
        "牛奶软冰淇淋",
        "450起",
        "ミルクソフトクリーム"
      ],
      [
        "双点心配软冰淇淋",
        "980",
        "2つのお菓子とソフトクリームのお皿"
      ]
    ],
    "links": [
      "https://umaten.jp/hokkaido/mashu-jingu-no-mori-maruyama-cafe/"
    ]
  },
  "43": {
    "menu": [
      [
        "原味松饼",
        "1430",
        "プレーンパンケーキ"
      ],
      [
        "搭配原创拼配咖啡",
        "550",
        "KANONオリジナルブレンド"
      ],
      [
        "混合莓果松饼",
        "1540",
        "ミックスベリーパンケーキ"
      ]
    ],
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010102/1074665/dtlrvwlst/B533107996/"
    ]
  },
  "44": {
    "menu": [
      [
        "草莓拿破仑松饼",
        "1738",
        "いちごのナポレオンパイパンケーキ"
      ],
      [
        "法式煎蛋火腿吐司",
        "968",
        "クロックマダム"
      ],
      [
        "培根芦笋那不勒斯意面",
        "1760",
        "ベーコンとアスパラのナポリタン"
      ]
    ],
    "links": [
      "https://oniyan-grm.com/edw-coconosusukino/"
    ]
  },
  "45": {
    "menu": [
      [
        "双份浓缩拿铁",
        "450",
        "カフェラテ ダブルショット"
      ],
      [
        "黑可可白巧曲奇",
        "300",
        "ブラックココア＆ホワイトチョコクッキー"
      ],
      [
        "肯尼亚深焙手冲 · 热",
        "650",
        "ケニアフレンチ（ホット）"
      ]
    ],
    "links": [
      "https://hamoni.jp/shop/RE5rHX7IEahkDa4mIoQz"
    ]
  },
  "46": {
    "menu": [
      [
        "软冰淇淋",
        "500",
        "ソフトクリーム"
      ],
      [
        "拿铁",
        "600",
        "カフェラテ"
      ],
      [
        "北大牛奶马苏里拉肉酱千层面",
        "2000",
        "北大牛乳モッツァレラチーズとミートソースのラザニア"
      ]
    ],
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010101/1056554/dtlrvwlst/B506152529/"
    ]
  },
  "47": {
    "menu": [
      [
        "现烤红豆黄油夹心饼",
        "311",
        "焼きたてクッキーサンド 餡バター"
      ],
      [
        "牛奶软冰淇淋",
        "572",
        "酪農ミルクソフト"
      ]
    ],
    "links": [
      "https://sapporoagriculturalcollege.com/item/cookiesand_anbutter/",
      "https://tabelog.com/hokkaido/A0101/A010101/1072871/dtlrvwlst/B529492800/"
    ]
  },
  "48": {
    "menu": [
      [
        "牧场烤芝士蛋糕·3个",
        "1188",
        "酪農ベイクドチーズケーキ（3個）"
      ],
      [
        "北海道牛奶饼干·12枚",
        "729",
        "北海道ミルククッキー（12枚）"
      ],
      [
        "白杨点心礼盒",
        "3240",
        "菓子詰め合わせ ポプラ"
      ]
    ],
    "links": [
      "https://sapporoagriculturalcollege.com/item/baked_cheesecake/",
      "https://sapporoagriculturalcollege.com/item/milkcookie/",
      "https://sapporoagriculturalcollege.com/store/?place=sapporonougakkoujrs_daimaru_sapporo"
    ]
  },
  "49": {
    "menu": [
      [
        "农场牛奶布丁芭菲",
        "1210",
        "農場ミルクプリンパフェ"
      ],
      [
        "阿芙佳朵软冰淇淋",
        "748",
        "アフォガートソフト"
      ],
      [
        "十胜红豆抹茶芭菲",
        "990",
        "十勝あずきの抹茶パフェ"
      ]
    ],
    "note": "堂食价，第二款为期间限定。",
    "links": [
      "https://www.odori-bisse.com/shop/%E7%94%BA%E6%9D%91%E8%BE%B2%E5%A0%B4-%E5%A4%A7%E9%80%9A%E5%85%AC%E5%9C%92/"
    ]
  },
  "50": {
    "menu": [
      [
        "香蕉巧克力鲜奶油可丽饼",
        "580",
        "チョコバナナホイップ"
      ],
      [
        "枫糖黄油鲜奶油可丽饼",
        "490",
        "メープルバターホイップ"
      ],
      [
        "砂糖黄油可丽饼",
        "500",
        "シュガーバター"
      ]
    ],
    "links": [
      "https://umaten.jp/hokkaido/shimaenaga-crepe-sapporo-ekimae/"
    ]
  },
  "51": {
    "menu": [
      [
        "CREMIA鲜奶油",
        "600",
        "クレミア"
      ],
      [
        "浓巧克力",
        "600",
        "クレミア ザ ショコラ"
      ],
      [
        "双拼猫舌饼筒",
        "600",
        "クレミア ザ ミックス"
      ]
    ],
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010103/1054277/dtlrvwlst/B539314318/"
    ]
  },
  "52": {
    "body": "2006年5月，nORIA开始运行。摩天轮被安放在商业楼屋顶，乘客从薄野街区的屋顶高度开始升空。这座摩天轮和大通公园东端的电视塔分别位于两种不同的街景中。座舱升高时，先看近处楼顶的招牌，再沿笔直的街道向远处望，札幌的棋盘格布局便逐渐显现。",
    "links": [
      "https://www.fwgp.com/db/fwdb0119/"
    ]
  },
  "53": {
    "body": "菖蒲池一带原是存放木材的水域。木材运输方式改变后，居民希望将荒废的水面变成公园，1887年中岛游园地开始整修。今天沿池边散步，仍能看出水面如何决定园路的走向。隔着菖蒲池望向对岸，岸边树木和远处高楼会随转弯不断错开，冬季结冰后尤其容易辨认池岸的曲线。",
    "links": [
      "https://www.sapporo-park.or.jp/nakajima/?page_id=3"
    ]
  },
  "54": {
    "body": "1963年，日本庭园在中岛公园内开放。这里的池水与更早的贮木场历史相连，今天则借岸线与树木组织观景路线。庭园里还保存着从滋贺迁来的茶室八窗庵。沿池而建的园路并不能一次看尽全景，桥、树丛和石岸会随着脚步逐一出现。冬季庭园闭园时，可沿菖蒲池外侧散步。",
    "links": [
      "https://www.sapporo-park.or.jp/nakajima/?page_id=7945"
    ]
  },
  "55": {
    "body": "园方尚无法确定第一座藤架的搭建年份。不过在明治时期冈田花园的老照片里，已经能看到垂向池面的紫藤花。藤架的横梁让枝蔓能在水边向外铺开，花季时形成层层下垂的花序。冬天看不到花，却能清楚看见粗壮的老藤如何盘绕上架，细枝又怎样沿着横梁分散。",
    "links": [
      "https://www.sapporo-park.or.jp/nakajima/?page_id=1340"
    ]
  },
  "56": {
    "body": "1880年，开拓使建成了这座西式旅馆。20世纪50年代，丰平馆从市中心迁入中岛公园，蓝白外墙也随建筑一同保留下来。当年它用来接待到访北海道的宾客。看外墙时可以留意白色墙面上细细的蓝色线脚，它们沿窗框、檐口和柱头延伸，把不同楼层的比例清楚地勾勒出来。",
    "links": [
      "https://kunishitei.bunka.go.jp/heritage/detail/102/2"
    ]
  },
  "57": {
    "body": "1876年，北海道大学的前身札幌农学校开校。第二年，学校已开始记录自然史标本的收集工作，后来这些收藏走进了大学博物馆。校园里至今保留着农学研究留下的开阔空间。沿中央道路走，能看到成排树木、实验用地与教学楼并置，这种布局与街区紧凑的札幌市中心很不一样。",
    "links": [
      "https://www.museum.hokudai.ac.jp/outline/history/"
    ]
  },
  "58": {
    "body": "草坪旁的萨克什琴似川曾有鲑鱼溯流而上，一直延续到昭和初年。今天校园里的这段河道靠人工补水维持。日本庭园式的池岸在这里让位给开阔的草地，弯曲的河道横穿其中。从小桥上顺着水流看，两侧坡度很缓。冬季树叶落尽，更容易辨认河流在校园里转弯的方向。",
    "links": [
      "https://www.hokudai.ac.jp/bureau/news/jihou/jihou0608/fukei.htm"
    ]
  },
  "59": {
    "body": "札幌农学校自19世纪就开始收集研究标本。1999年，北海道大学获准设立综合博物馆，把散落在不同学科的收藏汇集起来。馆舍原为理学部大楼。走进旧教室改成的展厅，可以看到岩石、化石与动物骨骼。标本旁的采集地点与年代，让人得以追溯一件研究材料是如何进入大学收藏的。",
    "links": [
      "https://www.museum.hokudai.ac.jp/outline/history/"
    ]
  },
  "60": {
    "body": "1869年，明治天皇下令奉祀开拓三神，为迁来北海道的人们提供精神寄托。这成为后来北海道神宫的起点。神社最初名为札幌神社，1964年增祀明治天皇后改为现名。参道两旁的林地与圆山公园相接，冬日从鸟居走向社殿时，积雪会把参道的中轴衬得格外清楚。",
    "links": [
      "https://www.sapporo.travel/spot/facility/hokkaido_shrine/"
    ]
  },
  "61": {
    "body": "1888年，北海道厅的红砖办公楼建成。人们沿用建筑材料的颜色，亲切地把这座旧本厅舍称为「赤れんが」。正面最容易辨认的是中央八角形塔楼。沿着正门向两侧看，拱窗和砖墙以相似的间距重复排列。近看还会发现窗洞上方的砖块沿弧线砌成，构成细密的扇形纹样。",
    "links": [
      "https://akarenga-exhibitionguide.pref.hokkaido.lg.jp/gallery/2f/gallery03/01/"
    ]
  },
  "62": {
    "body": "1871年，札幌规划出一条东西向的防火带，把北面的官厅与南面的商住区隔开。今天大通公园狭长的形状正来自这道城市防线。从电视塔向西望，绿地被南北向街道切成一段段长方形。夏天的花坛、冬季雪祭的大型雪雕都沿着这条轴线展开，早年防火带的宽度为城市活动留下了空间。",
    "links": [
      "https://odori-park.jp/history/"
    ]
  },
  "63": {
    "body": "1878年，札幌农学校建成木结构演武场，供学生操练和集会。今天的城市地标，最早是学校的一部分。塔钟于1881年开始报时。与周围的办公楼相比，这座木楼显得很小，站到街对面才能同时看清三角山墙和钟塔。整点时听到的钟声，延续了农学校时代的报时传统。",
    "links": [
      "https://online.bunka.go.jp/db/heritages/detail/187843"
    ]
  },
  "64": {
    "body": "札幌电视塔于1957年开业。塔身曾多次重新涂装，自1968年第二次重涂后，红色就一直延续至今。从展望台朝西看，大通公园正好从塔脚向远方展开。白天能看清公园尽头的山脊，黄昏后路灯逐段亮起，横穿公园的道路把这条长轴分成一格格明亮的街区。",
    "links": [
      "https://www.tv-tower.co.jp/outline/history/"
    ]
  },
  "65": {
    "body": "园区由石屋制果的巧克力工厂发展而来。石屋制果创立于1947年，后来将工厂及周围的参观设施统称为白色恋人公园。代表产品白色恋人于1976年问世，两片薄脆饼干之间夹着巧克力。参观时可以留意饼干从烘烤、冷却到夹心的顺序，再到庭院看看整点时钟塔上的人偶表演。",
    "links": [
      "https://www.ishiya.co.jp/about/csr/mtfiles/e03c3b93e329a929dd7a3f20ae19b995.pdf#page=14"
    ]
  },
  "66": {
    "body": "1871年，开拓使在当时札幌市街的南缘划设游廓。随着城市向外扩展，薄野逐渐变成如今餐馆和夜间娱乐场所集中的街区。今天最醒目的路口有电车、地下铁入口和密集的霓虹招牌。站在街角向北看，笔直的道路通往大通一带，昔日城市边缘早已与中心商圈连成一片。",
    "links": [
      "https://kotobank.jp/word/%E8%96%84%E9%87%8E-83850"
    ]
  },
  "68": {
    "body": "2025年4月25日，始祖鸟札幌品牌店开业。门店把面向北海道户外活动的装备带进了札幌中心商圈。这个诞生于加拿大北温哥华的品牌从攀登装备起家。札幌从市区便能望见山地，店里不同用途的外壳、保暖层和背包，也让人看到城市通勤和山地活动对装备的不同要求。",
    "links": [
      "https://arcteryx.jp/blogs/campaign/news_20250410"
    ]
  },
  "69": {
    "body": "札幌东急百货自1973年开业，见证了车站周边商圈半个多世纪的变迁。近年来，百货楼层又经历了大规模调整。从札幌站南口出来，百货店沿着站前街区分布。东急所在的东侧与西边的大丸隔街相望，顺着地下通道步行，能体会铁路客流如何支撑起整片商业区。",
    "links": [
      "https://www.tokyu-dept.co.jp/sapporo/renewal/"
    ]
  },
  "70": {
    "body": "2003年3月，大丸札幌店在车站旁开业。对大丸而言，这也是其百货网络向日本北部主要城市延伸的重要一步。车站、商场和百货店在这里通过室内通道相连，旅客下车便能步行到食品楼层。北海道各地的奶制品和烘焙点心汇聚在同一处，也让车站成为选购伴手礼的便利一站。",
    "links": [
      "https://www.daimaru-matsuzakaya.com/company/history-daimaru.html"
    ]
  },
  "71": {
    "body": "大约从1873年起，人们开始用「狸小路」称呼这片商铺聚集的街道。最初的热闹集中在如今的二、三丁目一带。后来相邻街段陆续连成商店街。走在今天的拱廊下，每过一条南北向道路，头顶的丁目编号就会变化。留意老店招牌与新店门脸，可以看出不同年代留下的街景。",
    "links": [
      "https://www.visit-hokkaido.jp/spot/detail_10003.html"
    ]
  },
  "74": {
    "menu": [
      [
        "嫩鸡腿蔬菜汤咖喱",
        "1480",
        "やわらかチキンレッグと野菜"
      ],
      [
        "炸鸡腿蔬菜汤咖喱",
        "1530",
        "揚げチキンレッグと野菜"
      ],
      [
        "十五种蔬菜汤咖喱",
        "1390",
        "15品目の野菜"
      ]
    ],
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010102/1077964/dtlmenu/"
    ]
  },
  "75": {
    "menu": [
      [
        "炙烤角煮猪肉",
        "1640",
        "上富良野ラベンダーポークの炙り角煮"
      ],
      [
        "嫩鸡腿与蔬菜",
        "1480",
        "やわらかチキンレッグと野菜"
      ],
      [
        "蟹壳芝士海鲜汤咖喱",
        "3790",
        "蟹の甲羅チーズ焼きと大漁 港の恵み"
      ]
    ],
    "note": "角煮限量，蟹壳芝士为本店限定。",
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010102/1082918/dtlmenu/"
    ]
  },
  "76": {
    "menu": [
      [
        "酥炸PICA鸡",
        "1250",
        "サクッとPICAチキン"
      ],
      [
        "蒜烤嫩羊肉",
        "1390",
        "やわらか仔羊のガーリック焼き"
      ],
      [
        "北海道牛筋",
        "1350",
        "道産牛すじ"
      ]
    ],
    "note": "旧菜单参考，店内价格可能已调整。",
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010201/1000060/dtlmenu/"
    ]
  },
  "77": {
    "menu": [
      [
        "酥炸PICA鸡",
        "1830",
        "サクッとPICAチキン"
      ],
      [
        "鸡腿汤咖喱",
        "1750",
        "チキンレッグ"
      ],
      [
        "北海道舞茸",
        "1780",
        "道産舞茸"
      ]
    ],
    "links": [
      "https://andsoup.jp/entry/picante-sapporo-ekimae"
    ]
  },
  "78": {
    "menu": [
      [
        "大通店DX汤咖喱",
        "2200",
        "大通店DXカリー"
      ],
      [
        "脆鸡芝士咖喱",
        "1700",
        "パリパリチキンチーズカリー"
      ],
      [
        "羊肉与十二种蔬菜",
        "1950",
        "ラムと12種野菜カリー"
      ]
    ],
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010103/1077107/dtlmenu/"
    ]
  },
  "79": {
    "menu": [
      [
        "涮羊肉汤咖喱",
        "1550",
        "ラムしゃぶカリー"
      ],
      [
        "鸡肉蔬菜咖喱",
        "1800",
        "チキン野菜カリー"
      ],
      [
        "和牛肠咖喱",
        "2000",
        "和牛もつカリー"
      ]
    ],
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010101/1073359/dtlmenu/"
    ]
  },
  "80": {
    "menu": [
      [
        "十一种蔬菜鸡肉咖喱",
        "1750",
        "チキン野菜カリー"
      ],
      [
        "中央店限定烤牛肉咖喱",
        "1700",
        "セントラル店限定 牛焼肉カリー"
      ],
      [
        "鸡肉汤咖喱",
        "1350",
        "チキンカリー"
      ]
    ],
    "links": [
      "https://susukino.tv/shop_detail.php?shop_id=soupcurryking-s"
    ]
  },
  "81": {
    "menu": [
      [
        "鸡肉蔬菜咖喱",
        "1200",
        "チキン野菜カリー"
      ],
      [
        "汉堡排咖喱",
        "1050",
        "ハンバーグカリー"
      ],
      [
        "纳豆肉末咖喱",
        "990",
        "納豆ひき肉カリー"
      ]
    ],
    "note": "旧菜单参考，店内价格可能已调整。",
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010201/1009830/dtlmenu/"
    ]
  },
  "82": {
    "menu": [
      [
        "脆皮樱姬鸡与蔬菜",
        "1650",
        "パリパリ桜姫鶏カレー"
      ],
      [
        "向日葵猪角煮",
        "1750",
        "ひまわりポークの角煮カレー"
      ],
      [
        "炭烤羊肉咖喱",
        "1800",
        "ラムの炭焼きカレー"
      ]
    ],
    "links": [
      "https://suage.info/stores/suage-plus/"
    ]
  },
  "83": {
    "menu": [
      [
        "去骨鸡肉咖喱",
        "",
        "骨なしチキンカリー"
      ],
      [
        "十六种蔬菜咖喱",
        "",
        "16種の野菜カリー"
      ],
      [
        "纳豆肉末咖喱",
        "",
        "納豆ひき肉カリー"
      ]
    ],
    "note": "仅找到可核对的外送平台报价，堂食价待确认。",
    "links": [
      "https://www.ubereats.com/jp-en/store/sama-%E5%8C%97%E6%B5%B7%E9%81%93%E7%A5%9E%E5%AE%AE%E5%89%8D%E5%BA%97-sama-hokkaidozingumaeten/9UIlxKTRW8-fGXLVHCvb4Q"
    ]
  },
  "84": {
    "menu": [
      [
        "酥炸PICA鸡",
        "1590",
        "サクッとPICAチキン"
      ],
      [
        "鸡腿汤咖喱",
        "1490",
        "チキンレッグ"
      ],
      [
        "蒜烤嫩羊肉",
        "1830",
        "やわらか仔羊のガーリック焼き"
      ]
    ],
    "links": [
      "https://www.hotpepper.jp/strJ004613183/food/"
    ]
  },
  "85": {
    "menu": [
      [
        "炭烤猪肉饭 · 普通",
        "1150",
        "レギュラー豚丼"
      ],
      [
        "双拼猪肉饭·特盛",
        "1600",
        "豚ざんまい 特盛"
      ],
      [
        "豚汁",
        "350",
        "豚汁"
      ]
    ],
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010101/1047152/dtlrvwlst/B537453662/"
    ]
  },
  "86": {
    "menu": [
      [
        "平日十贯寿司午餐",
        "1600",
        "平日限定 にぎり10貫ランチ"
      ],
      [
        "宴席套餐·基础",
        "6500",
        "6,500円コース"
      ],
      [
        "宴席套餐·升级",
        "8500",
        "8,500円コース"
      ]
    ],
    "note": "宴席套餐需提前向分店确认预约条件。",
    "links": [
      "https://monjiro-lunch.com/shiki-hanamaru-tokeidai_2026-09/",
      "https://www.sushi-hanamaru.com/store/details/s05.html?p=a"
    ]
  },
  "87": {
    "menu": [
      [
        "鱼鲜午餐",
        "1800",
        "魚鮮ランチ"
      ],
      [
        "花咲套餐·仅餐食",
        "5000",
        "花咲コース（料理のみ）"
      ],
      [
        "纳沙布套餐·仅餐食",
        "6500",
        "納沙布コース（料理のみ）"
      ]
    ],
    "note": "宴席套餐请预订时确认供应期和人数。",
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010101/1055235/dtlrvwlst/B530087077/",
      "https://www.sushi-hanamaru.com/store/details/s14.html?p=a"
    ]
  },
  "88": {
    "menu": [
      [
        "生羊肉烧烤午餐",
        "1848",
        "生ラムジンギスカンランチ"
      ],
      [
        "烧肉拼盘午餐·寿",
        "2508",
        "焼肉盛合せランチ 寿"
      ],
      [
        "烧肉拼盘午餐·德",
        "3058",
        "焼肉盛合せランチ 徳"
      ]
    ],
    "links": [
      "https://r.gnavi.co.jp/h646801/menu5/"
    ]
  },
  "89": {
    "menu": [
      [
        "经典成吉思汗羊肉",
        "1340",
        "ジンギスカン"
      ],
      [
        "上等羊肉",
        "1940",
        "上肉"
      ],
      [
        "羊菲力",
        "1790",
        "ヒレ肉"
      ]
    ],
    "note": "另有小菜及蔬菜等费用。",
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010103/1000007/dtlmenu/"
    ]
  },
  "90": {
    "menu": [
      [
        "双层生扇贝",
        "352",
        "二階建て生ほたて"
      ],
      [
        "三文鱼",
        "286",
        "サーモン"
      ],
      [
        "活缔黄尾鱼",
        "473",
        "活〆はまち"
      ]
    ],
    "note": "按盘计价。",
    "links": [
      "https://ameblo.jp/otomodachinomemechan/entry-12986479857.html"
    ]
  },
  "91": {
    "menu": [
      [
        "双层活扇贝·两盘",
        "946",
        "二階建て活ほたて（2皿）"
      ],
      [
        "炙烤三文鱼腩·一盘",
        "352",
        "炙りトロサーモン（1皿）"
      ],
      [
        "蛤蜊汤",
        "473",
        "あさり汁"
      ]
    ],
    "links": [
      "https://dokichan.com/nemuro-hanamaru-miredo/"
    ]
  },
  "92": {
    "menu": [
      [
        "双层扇贝",
        "352",
        "二階建てほたて"
      ],
      [
        "酱渍红鲑鱼筋子",
        "473",
        "紅鮭すじこ醤油漬け"
      ],
      [
        "赤鱿鱼寿司",
        "330",
        "赤いか"
      ]
    ],
    "note": "按报道当时的盘价记录。",
    "links": [
      "https://www.jalan.net/news/article/928406/?ctm=jnews_columnkeyword"
    ]
  },
  "93": {
    "menu": [
      [
        "大眼金枪鱼赤身",
        "385",
        "ばちまぐろ赤身"
      ],
      [
        "肥鲱鱼",
        "528",
        "とろにしん"
      ],
      [
        "真鲷",
        "528",
        "真鯛"
      ]
    ],
    "note": "每盘两贯。",
    "links": [
      "https://tabelog.com/hokkaido/A0101/A010103/1022938/dtlmenu/"
    ]
  }
};
window.SCHEDULES = {
  "4": {
    "week": [
      "09:00–15:40",
      "09:00–15:40",
      "09:00–15:40",
      "09:00–15:40",
      "09:00–15:40",
      "09:00–15:40",
      "09:00–15:40"
    ],
    "url": "https://asahidake.hokkaido.jp/ja/",
    "note": "冬季参考，首班上行至末班下行。季节和风雪可能改变班次。"
  },
  "6": {
    "week": [
      "09:00–15:40",
      "09:00–15:40",
      "09:00–15:40",
      "09:00–15:40",
      "09:00–15:40",
      "09:00–15:40",
      "09:00–15:40"
    ],
    "url": "https://asahidake.hokkaido.jp/ja/",
    "note": "冬季参考，首班上行至末班下行。季节和风雪可能改变班次。"
  },
  "25": {
    "week": [
      "09:00–20:00",
      "09:00–20:00",
      "09:00–20:00",
      "09:00–20:00",
      "09:00–20:00",
      "09:00–20:00",
      "09:00–20:00"
    ],
    "url": "https://tenguyama.ckk.chuo-bus.co.jp/%E3%80%90%E8%A6%B3%E5%85%89%E3%83%AD%E3%83%BC%E3%83%97%E3%82%A6%E3%82%A8%E3%82%A4%E3%80%91%E5%86%AC%E6%9C%9F%E5%96%B6%E6%A5%AD%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85%EF%BC%882026-2027%EF%BC%89/",
    "note": "天狗山观光缆车冬季时刻，适用于2026/11/28至2027/03/28，恶劣天气可能停运。"
  },
  "26": {
    "week": [
      "10:00–16:00",
      "10:00–16:00",
      "10:00–16:00",
      "10:00–16:00",
      "10:00–16:00",
      "10:00–16:00",
      "10:00–16:00"
    ],
    "url": "https://otaru-aq.jp/guide/openningtime",
    "note": "冬季开放期为2026/12/12至2027/02/23，15:30停止入馆。"
  },
  "28": {
    "week": [
      "户外蒸汽钟 · 每15分钟报时",
      "户外蒸汽钟 · 每15分钟报时",
      "户外蒸汽钟 · 每15分钟报时",
      "户外蒸汽钟 · 每15分钟报时",
      "户外蒸汽钟 · 每15分钟报时",
      "户外蒸汽钟 · 每15分钟报时",
      "户外蒸汽钟 · 每15分钟报时"
    ],
    "url": "https://www.otaru-orgel.co.jp/steam-clock",
    "note": "报时间隔与商店营业时间不同。"
  },
  "29": {
    "week": [
      "全年可散步",
      "全年可散步",
      "全年可散步",
      "全年可散步",
      "全年可散步",
      "全年可散步",
      "全年可散步"
    ],
    "url": "https://otaru.gr.jp/shop/otarucanal",
    "note": "沿岸设施及游船另有营业时间。"
  },
  "31": {
    "week": [
      "09:00–20:00",
      "09:00–20:00",
      "09:00–20:00",
      "09:00–20:00",
      "09:00–20:00",
      "09:00–20:00",
      "09:00–20:00"
    ],
    "url": "https://tenguyama.ckk.chuo-bus.co.jp/%E3%80%90%E8%A6%B3%E5%85%89%E3%83%AD%E3%83%BC%E3%83%97%E3%82%A6%E3%82%A8%E3%82%A4%E3%80%91%E5%86%AC%E6%9C%9F%E5%96%B6%E6%A5%AD%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85%EF%BC%882026-2027%EF%BC%89/",
    "note": "天狗山观光缆车冬季时刻，适用于2026/11/28至2027/03/28，恶劣天气可能停运。"
  },
  "41": {
    "week": [
      "12:00–21:00",
      "12:00–21:00",
      "12:00–21:00",
      "12:00–21:00",
      "12:00–21:00",
      "12:00–21:00",
      "12:00–21:00"
    ],
    "url": "https://otaru-denuki.com/shop/menya-unga/",
    "note": ""
  },
  "53": {
    "week": [
      "公园全天开放",
      "公园全天开放",
      "公园全天开放",
      "公园全天开放",
      "公园全天开放",
      "公园全天开放",
      "公园全天开放"
    ],
    "url": "https://www.sapporo-park.or.jp/nakajima/?p=9630",
    "note": "园内设施另有开放安排。"
  },
  "54": {
    "week": [
      "08:30–17:00",
      "08:30–17:00",
      "08:30–17:00",
      "08:30–17:00",
      "08:30–17:00",
      "08:30–17:00",
      "08:30–17:00"
    ],
    "url": "https://www.sapporo-park.or.jp/nakajima/?p=10318",
    "note": "冬季通常闭园，春秋开闭园日以当年公告为准。"
  },
  "55": {
    "week": [
      "公园全天开放",
      "公园全天开放",
      "公园全天开放",
      "公园全天开放",
      "公园全天开放",
      "公园全天开放",
      "公园全天开放"
    ],
    "url": "https://www.sapporo-park.or.jp/nakajima/?p=9630",
    "note": "园内设施另有开放安排。"
  },
  "56": {
    "week": [
      "09:00–17:00",
      "09:00–17:00",
      "09:00–17:00",
      "09:00–17:00",
      "09:00–17:00",
      "09:00–17:00",
      "09:00–17:00"
    ],
    "url": "https://www.s-hoheikan.jp/",
    "note": "每月第二个周二休馆，逢假日顺延。第四个周五通常延至20:00，闭馆前30分钟停止入场。"
  },
  "59": {
    "week": [
      "休馆",
      "10:00–17:00",
      "10:00–17:00",
      "10:00–17:00",
      "10:00–17:00",
      "10:00–17:00",
      "10:00–17:00"
    ],
    "url": "https://www.museum.hokudai.ac.jp/outline/open/",
    "note": "周一逢节假日开放，顺延至下一工作日休馆。12/28 至 1/4 休馆。"
  },
  "62": {
    "week": [
      "全天开放",
      "全天开放",
      "全天开放",
      "全天开放",
      "全天开放",
      "全天开放",
      "全天开放"
    ],
    "url": "https://www.pref.hokkaido.lg.jp/kn/tkn/hana/place/c039.html",
    "note": "活动及场馆另有安排。"
  },
  "63": {
    "week": [
      "08:45–17:00",
      "08:45–17:00",
      "08:45–17:00",
      "08:45–17:00",
      "08:45–17:00",
      "08:45–17:00",
      "08:45–17:00"
    ],
    "url": "https://sapporoshi-tokeidai.jp/?mediacd=NUwg%3DNUwg%3DNUwg%3DNUNUg%3DNU%3Dg%3DNUwg%3DNUNUg%3DNU%3Dlg%3DNUNUg%3DNU%3Dg%3DNUwg%3DNUNUg%3DNU%3Dg%3Dnullg%3DNUNUg%3DNU%3Dg%3DNUwg%3DNUNUg%3DNU%3Dg%3DNUwg%3DNUwg%3DNUNUg%3DNU%3Dlg%3DNUNUg%3DNU%3Dg%3DNUwg%3DNUNUg%3DNU%3Dg%3Dnullg%3DNUNUg%3DNU%3Dg%3DNUwg%3DNUNUg%3DNU%3D&wg=NUwg%3DNUwg%3DNUwg%3DNUNUg%3DNU%3Dg%3DNUwg%3DNUNUg%3DNU%3Dlg%3DNUNUg%3DNU%3Dg%3DNUwg%3DNUNUg%3DNU%3Dg%3Dnullg%3DNUNUg%3DNU%3Dg%3DNUwg%3DNUNUg%3DNU%3Dg%3DNUwg%3DNUwg%3DNUNUg%3DNU%3Dlg%3DNUNUg%3DNU%3Dg%3DNUwg%3DNUNUg%3DNU%3Dg%3Dnullg%3DNUNUg%3DNU%3Dg%3DNUwg%3DNUNUg%3DNU%3D",
    "note": "17:10前离馆，夜间特别开放另计。"
  },
  "67": {
    "week": [
      "售票窗口 05:40–22:00",
      "售票窗口 05:40–22:00",
      "售票窗口 05:40–22:00",
      "售票窗口 05:40–22:00",
      "售票窗口 05:40–22:00",
      "售票窗口 05:40–22:00",
      "售票窗口 05:40–22:00"
    ],
    "url": "https://www.jrhokkaido.co.jp/network/tel/eki.html",
    "note": "列车时刻请另查。"
  },
  "72": {
    "week": [
      "15:00 入住 · 11:00 退房",
      "15:00 入住 · 11:00 退房",
      "15:00 入住 · 11:00 退房",
      "15:00 入住 · 11:00 退房",
      "15:00 入住 · 11:00 退房",
      "15:00 入住 · 11:00 退房",
      "15:00 入住 · 11:00 退房"
    ],
    "url": "https://www.gardenhotels.co.jp/sapporo/",
    "note": "以实际预订条款为准。"
  },
  "73": {
    "week": [
      "15:00 入住 · 11:00 退房",
      "15:00 入住 · 11:00 退房",
      "15:00 入住 · 11:00 退房",
      "15:00 入住 · 11:00 退房",
      "15:00 入住 · 11:00 退房",
      "15:00 入住 · 11:00 退房",
      "15:00 入住 · 11:00 退房"
    ],
    "url": "https://www.washingtonhotel.co.jp/whp/sapporo/",
    "note": "以实际预订条款为准。"
  },
  "74": {
    "week": [
      "11:30–15:30、17:00–21:00",
      "11:30–15:30、17:00–21:00",
      "11:30–15:30、17:00–21:00",
      "11:30–15:30、17:00–21:00",
      "11:30–15:30、17:00–21:00",
      "11:30–15:30、17:00–21:00",
      "11:30–15:30、17:00–21:00"
    ],
    "url": "https://s-garaku.com/shoplist.php",
    "note": "不定休，汤售完即止。"
  },
  "75": {
    "week": [
      "11:30–15:30、17:00–21:00",
      "11:30–15:30、17:00–21:00",
      "11:30–15:30、17:00–21:00",
      "11:30–15:30、17:00–21:00",
      "11:30–15:30、17:00–21:00",
      "11:30–15:30、17:00–21:00",
      "11:30–15:30、17:00–21:00"
    ],
    "url": "https://s-garaku.com/shoplist.php",
    "note": "不定休，汤售完即止。"
  },
  "77": {
    "week": [
      "11:00–16:00",
      "11:00–16:00",
      "休息",
      "11:00–16:00",
      "11:00–16:00",
      "11:00–16:00",
      "11:00–16:00"
    ],
    "url": "https://www.picante2009.com/",
    "note": "最后点单 15:30。"
  },
  "78": {
    "week": [
      "11:30–15:00、17:00–21:30",
      "11:30–15:00、17:00–21:30",
      "11:30–15:00、17:00–21:30",
      "11:30–15:00、17:00–21:30",
      "11:30–15:00、17:00–21:30",
      "11:30–15:00、17:00–21:30",
      "11:30–15:00、17:00–21:30"
    ],
    "url": "https://hb-sama.com/shopinfo/sama-sapporo-odoriten/",
    "note": "每月第二个周三休息。"
  },
  "79": {
    "week": [
      "11:30–15:30、17:30–21:30",
      "11:30–15:30、17:30–21:30",
      "11:30–15:30、17:30–21:30",
      "11:30–15:30、17:30–21:30",
      "11:30–15:30、17:30–21:30",
      "11:30–21:30",
      "11:30–21:30"
    ],
    "url": "https://www.soupcurry-king.shop/shop/",
    "note": "节假日按周末时间。"
  },
  "80": {
    "week": [
      "11:30–15:30、17:30–21:30",
      "11:30–15:30、17:30–21:30",
      "11:30–15:30、17:30–21:30",
      "11:30–15:30、17:30–21:30",
      "11:30–15:30、17:30–21:30",
      "11:30–21:30",
      "11:30–21:30"
    ],
    "url": "https://www.soupcurry-king.shop/shop/",
    "note": "节假日按周末时间。"
  },
  "81": {
    "week": [
      "11:00–15:00、17:00–21:30",
      "11:00–15:00、17:00–21:30",
      "11:00–15:00、17:00–21:30",
      "11:00–15:00、17:00–21:30",
      "11:00–15:00、17:00–21:30",
      "11:00–15:00、17:00–21:30",
      "11:00–15:00、17:00–21:30"
    ],
    "url": "https://hb-sama.com/shopinfo/sama-hokudaimaeten/",
    "note": ""
  },
  "82": {
    "week": [
      "11:30–21:00",
      "11:30–21:00",
      "11:30–21:00",
      "11:30–21:00",
      "11:30–21:00",
      "11:00–21:00",
      "11:00–21:00"
    ],
    "url": "https://suage.info/stores/suage-plus/",
    "note": "节假日按周末时间。"
  },
  "83": {
    "week": [
      "11:30–15:00、17:00–21:30",
      "11:30–15:00、17:00–21:30",
      "11:30–15:00、17:00–21:30",
      "11:30–15:00、17:00–21:30",
      "11:30–15:00、17:00–21:30",
      "11:30–15:00、17:00–21:30",
      "11:30–15:00、17:00–21:30"
    ],
    "url": "https://hb-sama.com/shopinfo/sama-hokkaidozingumaeten/",
    "note": ""
  },
  "86": {
    "week": [
      "11:00–22:00",
      "11:00–22:00",
      "11:00–22:00",
      "11:00–22:00",
      "11:00–23:00",
      "11:00–23:00",
      "11:00–22:00"
    ],
    "note": "节前日参照周五，节假日参照周日。",
    "url": "https://www.sushi-hanamaru.com/store/details/s05.html?p=a"
  },
  "87": {
    "week": [
      "11:00–15:00、17:00–22:00",
      "11:00–15:00、17:00–22:00",
      "11:00–15:00、17:00–22:00",
      "11:00–15:00、17:00–22:00",
      "11:00–15:00、17:00–23:00",
      "11:00–23:00",
      "11:00–21:00"
    ],
    "url": "https://www.sushi-hanamaru.com/store/details/s14.html?p=b",
    "note": "节前日参照周五，节假日参照周日。"
  },
  "88": {
    "week": [
      "11:30–15:00、17:00–23:00",
      "11:30–15:00、17:00–23:00",
      "11:30–15:00、17:00–23:00",
      "11:30–15:00、17:00–23:00",
      "11:30–15:00、17:00–23:00",
      "11:30–23:00",
      "11:30–22:30"
    ],
    "url": "https://www.tokuju.com/shop/k-place/",
    "note": "节假日参照周日。"
  },
  "93": {
    "week": [
      "11:00–15:00、17:00–22:00",
      "11:00–15:00、17:00–22:00",
      "11:00–15:00、17:00–22:00",
      "11:00–15:00、17:00–22:00",
      "11:00–15:00、17:00–23:00",
      "11:00–23:00",
      "11:00–22:00"
    ],
    "url": "https://www.sushi-hanamaru.com/store/details/s07.html",
    "note": "节前日参照周五，节假日参照周日。"
  },
  "94": {
    "week": [
      "国内 05:00–23:30 · 国际 05:00–21:00",
      "国内 05:00–23:30 · 国际 05:00–21:00",
      "国内 05:00–23:30 · 国际 05:00–21:00",
      "国内 05:00–23:30 · 国际 05:00–21:00",
      "国内 05:00–23:30 · 国际 05:00–21:00",
      "国内 05:00–23:30 · 国际 05:00–21:00",
      "国内 05:00–23:30 · 国际 05:00–21:00"
    ],
    "url": "https://www.hokkaido-airports.com/ja/new-chitose/assets/pages/floormap/pdf/en_dom.pdf#page=1",
    "note": "航站楼开放时间，值机柜台以航空公司公告为准。"
  },
  "17": {
    "week": [
      "11:00–17:00",
      "11:00–17:00",
      "11:00–17:00",
      "11:00–17:00",
      "11:00–17:00",
      "11:00–17:00",
      "11:00–17:00"
    ]
  },
  "34": {
    "week": [
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00"
    ]
  },
  "35": {
    "week": [
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00"
    ]
  },
  "44": {
    "week": [
      "08:00–24:00",
      "08:00–24:00",
      "08:00–24:00",
      "08:00–24:00",
      "08:00–24:00",
      "08:00–24:00",
      "08:00–23:00"
    ]
  },
  "45": {
    "week": [
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00",
      "10:00–18:00",
      "09:00–18:00",
      "09:00–18:00"
    ],
    "url": "https://smoochcoffee.stores.jp/about"
  },
  "84": {
    "week": [
      "11:00–20:00",
      "11:00–20:00",
      "11:00–20:00",
      "11:00–20:00",
      "11:00–20:00",
      "11:00–20:00",
      "11:00–20:00"
    ]
  }
};
