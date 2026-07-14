/* 依 credit_card_data_corrected.json 整理。更新資料時請同步調整日期。 */
const cards = [
  { id: 'cube', name: '國泰世華 CUBE 卡', short: 'CUBE', switchable: true, plans: [
    { name: '集精選', rate: 2, merchants: ['7-11','全家','家樂福','全聯','中油'] },
    { name: '玩數位', rate: 3, merchants: ['蝦皮','momo','酷澎','淘寶','Google Play','Apple Media'] },
    { name: '樂饗購', rate: 3, merchants: ['新光三越','SOGO','Uber Eats','foodpanda','國內餐飲','屈臣氏','康是美'] },
    { name: '趣旅行', rate: 3, merchants: ['海外實體消費','高鐵','Uber','Agoda','Klook'] },
    { name: '慶生月', rate: 10, merchants: ['生日當月指定通路'], note: '限生日當月指定通路' }
  ]},
  { id: 'richart', name: '台新 Richart 卡', short: 'Richart', switchable: true, plans: [
    { name: 'Pay著刷', rate: 3.8, merchants: ['7-11','全家'], note: '限綁定台新 Pay 支付' },
    { name: '天天刷', rate: 3.3, merchants: ['7-11','全家','全聯'], note: '限台新 Pay 綁定支付' },
    { name: '數趣刷', rate: 3.3, merchants: ['蝦皮','momo','酷澎','PChome'] },
    { name: '假日刷', rate: 2, merchants: ['節假日不限通路'], note: '含 LINE Pay 綁定' },
    { name: 'LINE Pay', rate: 2.3, merchants: ['LINE Pay'], note: 'LINE Pay 支付' }
  ]},
  { id: 'fubon', name: '富邦 J 卡', short: '富邦 J 卡', switchable: false, plans: [
    { name: '超商優惠（7-11）', rate: 10, merchants: ['7-11'], note: 'OPEN 錢包綁定 J 卡、單筆滿 200 元且每月登錄' },
    { name: '全家綁定支付', rate: 10, merchants: ['全家'], note: '最高 10%，依活動條件' },
    { name: '日韓泰海外消費', rate: 6, merchants: ['日本','韓國','泰國'], note: '最高回饋，依活動條件' },
    { name: '國內一般消費', rate: 1, merchants: ['一般消費'], note: '需綁定富邦帳戶自動扣繳' }
  ]},
  { id: 'ctbc', name: '中信 LINE Pay 簽帳金融卡', short: '中信 LINE Pay', switchable: false, plans: [
    { name: '酷澎火箭速配', rate: 8, merchants: ['酷澎'], note: '需登錄、限火箭速配；上限 500 點／月' },
    { name: '蝦皮購物', rate: 5, merchants: ['蝦皮'], note: '限 Visa 版、每月 6 號登錄；上限 100 點／季' },
    { name: '海外消費', rate: 2.8, merchants: ['海外實體消費'] },
    { name: '國內一般消費', rate: 1, merchants: ['一般消費'] }
  ]}
];

const merchantAliases = {
  '7-11': ['7-11','統一超','seven'], '全家': ['全家','familymart'], '全聯': ['全聯','px mart'],
  '蝦皮': ['蝦皮','shopee'], 'momo': ['momo','momo購物網'], '酷澎': ['酷澎','coupang'],
  'PChome': ['pchome'], 'Uber Eats': ['uber eats'], 'foodpanda': ['foodpanda'],
  '高鐵': ['高鐵'], 'Uber': ['uber'], 'Agoda': ['agoda'], 'Klook': ['klook'],
  '家樂福': ['家樂福','carrefour'], '中油': ['中油'], '屈臣氏': ['屈臣氏','watsons'],
  '康是美': ['康是美','cosmed'], '新光三越': ['新光三越'], 'SOGO': ['sogo'],
  '淘寶': ['淘寶','taobao'], 'Google Play': ['google play'], 'Apple Media': ['apple media'],
  'LINE Pay': ['line pay'], '海外實體消費': ['海外','國外'], '日本': ['日本'], '韓國': ['韓國'], '泰國': ['泰國']
};
