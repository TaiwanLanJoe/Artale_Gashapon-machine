/**
 * Artale 楓之谷轉蛋機 - 官方機率資料庫與道具圖標映射
 * 包含官方轉蛋池：
 * 1. 聖誕冬日轉蛋券 (最新)
 * 2. 迷你西格諾斯轉蛋券
 * 3. 魔女的重置・保護券精選轉蛋券
 * 4. 魔女的庇護・入場券精選轉蛋券
 * 5. 不給糖就搗蛋轉蛋券
 * 6. 每週突襲重置卷軸精選轉蛋券Ⅰ
 * 7. 每週突襲重置卷軸精選轉蛋券Ⅱ
 * 8. 月光祭轉蛋券(往期活動)
 * 資料來源：Artale 官方機率公開網頁 (https://artale.live/tw/probability/item-probability)
 */

// 道具圖標映射函數 (對應 images/ 目錄中的高畫質楓之谷原版素材)
function getItemIcon(name) {
  // 1. 藥水系列
  if (name.includes('超級藥水') || name.includes('特殊藥水')) return './images/power-elixir.webp';
  if (name.includes('黃昏之露')) return './images/sunset-dew.webp';
  if (name.includes('清晨之露')) return './images/sunrise-dew.webp';
  if (name.includes('馴鹿奶')) return './images/reindeer-milk.webp';

  // 2. 騎寵 / 坐騎系列
  if (name.includes('騎寵') || name.includes('坐騎')) return './images/mount.webp';

  // 3. 箱子系列 (優先於卷軸，避免「戒指卷軸箱」、「純白卷軸箱」、「隨機箱」被誤判)
  if (name.includes('箱') && !name.includes('椅')) return './images/box.webp';

  // 4. 卷軸系列
  if (name.includes('每週突襲重置卷軸')) return './images/reset-scroll.webp';
  if (name.includes('10%')) return './images/scroll-10.webp';
  if (name.includes('30%')) return './images/scroll-30.webp';
  if (name.includes('60%')) return './images/scroll-60.webp';
  if (name.includes('70%')) return './images/scroll-70.webp';
  if (name.includes('100%')) return './images/scroll-100.webp';
  if (name.includes('卷軸')) return './images/scroll-60.webp';

  // 5. 特殊道具 (寵物擴充券、歐洛拉戒指、結晶、技能書等)
  if (name.includes('寵物') || name.includes('歐洛拉') || name.includes('結晶') || name.includes('保護券')) return './images/special.webp';

  // 6. 其餘全部（包含各類椅子、字型、裝飾戒指等）統一使用經典休閒椅
  return './images/chair.webp';
}

// 轉蛋機率表資料庫
const GACHA_POOLS = [
  {
    "id": "gacha_77d1a825",
    "name": "聖誕冬日轉蛋券",
    "shortName": "🎄 聖誕冬日",
    "ticketName": "聖誕冬日轉蛋券",
    "description": "飄雪傷害字型(永久)、滾雪球坐騎(永久)、九尾狐坐騎(永久)為不可交易道具。",
    "items": [
      {
        "name": "飄雪傷害字型(永久)",
        "weight": 0.00001425,
        "rate": 0.001425,
        "isLucky": true
      },
      {
        "name": "雪之城堡",
        "weight": 0.0005621000000000001,
        "rate": 0.05621,
        "isLucky": true
      },
      {
        "name": "兔子神燈椅子",
        "weight": 0.0006321,
        "rate": 0.06321,
        "isLucky": true
      },
      {
        "name": "滾雪球坐騎(永久)",
        "weight": 0.00010575910000000001,
        "rate": 0.01057591,
        "isLucky": true
      },
      {
        "name": "九尾狐坐騎(永久)",
        "weight": 0.00010575910000000001,
        "rate": 0.01057591,
        "isLucky": true
      },
      {
        "name": "熊寶貝服",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "熊熊帽",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "冰馬椅子",
        "weight": 0.01362,
        "rate": 1.362,
        "isLucky": false
      },
      {
        "name": "小企鵝合唱團",
        "weight": 0.01362,
        "rate": 1.362,
        "isLucky": false
      },
      {
        "name": "下雪的日子",
        "weight": 0.01362,
        "rate": 1.362,
        "isLucky": false
      },
      {
        "name": "一起聚在一起吧",
        "weight": 0.01362,
        "rate": 1.362,
        "isLucky": false
      },
      {
        "name": "熊寶貝鞋",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "熊熊手套",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "女皇之星冠",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "女皇閃耀長袍",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "可可茶杯椅子",
        "weight": 0.0183,
        "rate": 1.83,
        "isLucky": false
      },
      {
        "name": "雪地企鵝王",
        "weight": 0.0183,
        "rate": 1.83,
        "isLucky": false
      },
      {
        "name": "十二月的拿鐵椅子",
        "weight": 0.0183,
        "rate": 1.83,
        "isLucky": false
      },
      {
        "name": "聖誕幻影椅",
        "weight": 0.021,
        "rate": 2.1,
        "isLucky": false
      },
      {
        "name": "女皇團閃耀鞋",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "閃耀亮絲彩帶",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "成為雪人吧",
        "weight": 0.021,
        "rate": 2.1,
        "isLucky": false
      },
      {
        "name": "北極熊椅",
        "weight": 0.021,
        "rate": 2.1,
        "isLucky": false
      },
      {
        "name": "寒冬的極光",
        "weight": 0.021,
        "rate": 2.1,
        "isLucky": false
      },
      {
        "name": "龐大的雪吉拉椅",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "聖誕襪椅子",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "數羊之夜",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "大熊娃娃椅子",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "暖爐椅",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "記憶之樹椅",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "冰雪",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "露營營火椅",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "特製薄荷巧克力冰淇淋",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "福氣滿滿",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "與雪人一起椅子",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "極凍火車椅子",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "熱騰騰的包子椅子",
        "weight": 0.0501323,
        "rate": 5.01323,
        "isLucky": false
      },
      {
        "name": "耶格利納貝雷帽",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "耶格利納短褲套服",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "耶格利納百褶裙套服",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "耶格利納紳士鞋",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "耶格利納淑女鞋",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "拿破崙帽子",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "拿破崙制服",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "拿破崙披風",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "拿破崙皮靴",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "灰色奈洛帽T",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "奈洛鈴鐺衣",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "奈洛手套",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "奈洛貓爪鞋",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "棉花帽子",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "鬆軟紫絨毛",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "精靈披風",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "綿軟紫絨鞋",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "棉花髮夾",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "柔軟紫絨毛",
        "weight": 0.00415354,
        "rate": 0.415354,
        "isLucky": false
      },
      {
        "name": "緋紅強化石結晶(100個)",
        "weight": 0.014241714999999999,
        "rate": 1.4241715,
        "isLucky": false
      },
      {
        "name": "湛藍強化石結晶(100個)",
        "weight": 0.0034156150000000003,
        "rate": 0.3415615,
        "isLucky": false
      },
      {
        "name": "翠綠強化石結晶(100個)",
        "weight": 0.009261606799999999,
        "rate": 0.92616068,
        "isLucky": false
      },
      {
        "name": "三色結晶 (100個)",
        "weight": 0.014415615,
        "rate": 1.4415615,
        "isLucky": false
      }
    ],
    "isNew": true
  },
  {
    "id": "mini_cygnus",
    "name": "迷你西格諾斯轉蛋券",
    "shortName": "🐾 迷你西格諾斯",
    "ticketName": "迷你西格諾斯轉蛋券",
    "description": "「迷你西格諾斯隨機箱」、「迷你那因哈特隨機箱」、「迷你神獸隨機箱」、「[專屬] 純白卷軸5%」、「歐洛拉戒指 +2(3日)」、「歐洛拉戒指 +2(1日)」、「甜蜜藥水箱」及「可疊加的飄雪結晶」皆不可交易。",
    "items": [
      {
        "name": "迷你西格諾斯隨機箱",
        "weight": 0.00090909,
        "rate": 0.090909,
        "isLucky": true
      },
      {
        "name": "迷你那因哈特隨機箱",
        "weight": 0.00090909,
        "rate": 0.090909,
        "isLucky": true
      },
      {
        "name": "迷你神獸隨機箱",
        "weight": 0.00090909,
        "rate": 0.090909,
        "isLucky": true
      },
      {
        "name": "[專屬] 純白卷軸5%",
        "weight": 0.00090909,
        "rate": 0.090909,
        "isLucky": true
      },
      {
        "name": "純白卷軸5%",
        "weight": 0.00090909,
        "rate": 0.090909,
        "isLucky": true
      },
      {
        "name": "純白卷軸3%",
        "weight": 0.00090909,
        "rate": 0.090909,
        "isLucky": true
      },
      {
        "name": "純白卷軸1%",
        "weight": 0.00090909,
        "rate": 0.090909,
        "isLucky": true
      },
      {
        "name": "皇家騎士精選技能書箱",
        "weight": 0.00181818,
        "rate": 0.181818,
        "isLucky": false
      },
      {
        "name": "上衣幸運卷軸70%",
        "weight": 0.00181818,
        "rate": 0.181818,
        "isLucky": false
      },
      {
        "name": "下衣敏捷性卷軸70%",
        "weight": 0.00181818,
        "rate": 0.181818,
        "isLucky": false
      },
      {
        "name": "套服力量詛咒卷軸70%",
        "weight": 0.00181818,
        "rate": 0.181818,
        "isLucky": false
      },
      {
        "name": "寵物欄位3擴充券",
        "weight": 0.00181818,
        "rate": 0.181818,
        "isLucky": false
      },
      {
        "name": "寵物欄位3擴充券",
        "weight": 0.00181818,
        "rate": 0.181818,
        "isLucky": false
      },
      {
        "name": "歐洛拉戒指 +2(3日)",
        "weight": 0.00181818,
        "rate": 0.181818,
        "isLucky": false
      },
      {
        "name": "歐洛拉戒指 +2(1日)",
        "weight": 0.00272727,
        "rate": 0.272727,
        "isLucky": false
      },
      {
        "name": "寵物欄位3擴充券",
        "weight": 0.00272727,
        "rate": 0.272727,
        "isLucky": false
      },
      {
        "name": "寵物欄位3擴充券",
        "weight": 0.00272727,
        "rate": 0.272727,
        "isLucky": false
      },
      {
        "name": "套服幸運詛咒卷軸70%",
        "weight": 0.00272727,
        "rate": 0.272727,
        "isLucky": false
      },
      {
        "name": "套服智力詛咒卷軸70%",
        "weight": 0.00272727,
        "rate": 0.272727,
        "isLucky": false
      },
      {
        "name": "上衣力量卷軸70%",
        "weight": 0.00272727,
        "rate": 0.272727,
        "isLucky": false
      },
      {
        "name": "鞋子跳躍力卷軸70%",
        "weight": 0.00272727,
        "rate": 0.272727,
        "isLucky": false
      },
      {
        "name": "套服敏捷詛咒卷軸70%",
        "weight": 0.00363636,
        "rate": 0.363636,
        "isLucky": false
      },
      {
        "name": "下衣體力卷軸70%",
        "weight": 0.00363636,
        "rate": 0.363636,
        "isLucky": false
      },
      {
        "name": "套服防禦詛咒卷軸70%",
        "weight": 0.00363636,
        "rate": 0.363636,
        "isLucky": false
      },
      {
        "name": "下衣跳躍卷軸70%",
        "weight": 0.00363636,
        "rate": 0.363636,
        "isLucky": false
      },
      {
        "name": "鞋子敏捷性卷軸70%",
        "weight": 0.00363636,
        "rate": 0.363636,
        "isLucky": false
      },
      {
        "name": "鞋子移動速度卷軸70%",
        "weight": 0.0361752041611021,
        "rate": 3.61752041611021,
        "isLucky": false
      },
      {
        "name": "上衣體力卷軸70%",
        "weight": 0.0361752041611021,
        "rate": 3.61752041611021,
        "isLucky": false
      },
      {
        "name": "下衣防禦力卷軸70%",
        "weight": 0.0361752041611021,
        "rate": 3.61752041611021,
        "isLucky": false
      },
      {
        "name": "上衣防禦力卷軸70%",
        "weight": 0.0361752041611021,
        "rate": 3.61752041611021,
        "isLucky": false
      },
      {
        "name": "甜蜜藥水箱",
        "weight": 0.0361752041611021,
        "rate": 3.61752041611021,
        "isLucky": false
      },
      {
        "name": "可疊加的飄雪結晶",
        "weight": 0.0361752041611021,
        "rate": 3.61752041611021,
        "isLucky": false
      },
      {
        "name": "超級藥水×10",
        "weight": 0.050645301718365995,
        "rate": 5.0645301718366,
        "isLucky": false
      },
      {
        "name": "超級藥水×15",
        "weight": 0.0434102529397341,
        "rate": 4.34102529397341,
        "isLucky": false
      },
      {
        "name": "超級藥水×20",
        "weight": 0.0434102529397341,
        "rate": 4.34102529397341,
        "isLucky": false
      },
      {
        "name": "特殊藥水×10",
        "weight": 0.050645301718365995,
        "rate": 5.0645301718366,
        "isLucky": false
      },
      {
        "name": "特殊藥水×15",
        "weight": 0.0434102529397341,
        "rate": 4.34102529397341,
        "isLucky": false
      },
      {
        "name": "特殊藥水×20",
        "weight": 0.0434102529397341,
        "rate": 4.34102529397341,
        "isLucky": false
      },
      {
        "name": "黃昏之露×10",
        "weight": 0.0564956386211397,
        "rate": 5.64956386211397,
        "isLucky": false
      },
      {
        "name": "黃昏之露×30",
        "weight": 0.050645301718365995,
        "rate": 5.0645301718366,
        "isLucky": false
      },
      {
        "name": "黃昏之露×50",
        "weight": 0.0434102529397341,
        "rate": 4.34102529397341,
        "isLucky": false
      },
      {
        "name": "清晨之露×20",
        "weight": 0.0564956386211397,
        "rate": 5.64956386211397,
        "isLucky": false
      },
      {
        "name": "清晨之露×40",
        "weight": 0.050645301718365995,
        "rate": 5.0645301718366,
        "isLucky": false
      },
      {
        "name": "清晨之露×60",
        "weight": 0.0434102529397341,
        "rate": 4.34102529397341,
        "isLucky": false
      },
      {
        "name": "馴鹿奶×30",
        "weight": 0.0564956386211397,
        "rate": 5.64956386211397,
        "isLucky": false
      },
      {
        "name": "馴鹿奶×50",
        "weight": 0.050645301718365995,
        "rate": 5.0645301718366,
        "isLucky": false
      },
      {
        "name": "馴鹿奶×70",
        "weight": 0.043410252939733704,
        "rate": 4.34102529397337,
        "isLucky": false
      }
    ]
  },
  {
    "id": "witch_reset",
    "name": "魔女的重置・保護券精選轉蛋券",
    "shortName": "🧙‍♀️ 魔女重置",
    "ticketName": "魔女的重置・保護券精選轉蛋券",
    "description": "透過魔女的重置・保護券精選轉蛋券獲得之道具中，僅每週突襲重置卷軸與死亡次數保護券箱不可交易，其餘道具皆可交易。",
    "items": [
      {
        "name": "每週突襲重置卷軸",
        "weight": 0.000008333331607,
        "rate": 0.0008333331607,
        "isLucky": true
      },
      {
        "name": "死亡次數保護券箱",
        "weight": 0.000008333331607,
        "rate": 0.0008333331607,
        "isLucky": true
      },
      {
        "name": "臉部裝飾力量卷軸30%",
        "weight": 0.00008333331607,
        "rate": 0.008333331607,
        "isLucky": true
      },
      {
        "name": "臉部裝飾幸運卷軸30%",
        "weight": 0.00008333331607,
        "rate": 0.008333331607,
        "isLucky": true
      },
      {
        "name": "眼部裝飾力量卷軸30%",
        "weight": 0.0001249999968,
        "rate": 0.01249999968,
        "isLucky": true
      },
      {
        "name": "腰帶敏捷卷軸30%",
        "weight": 0.0001249999968,
        "rate": 0.01249999968,
        "isLucky": true
      },
      {
        "name": "墜飾力量卷軸30%",
        "weight": 0.0001249999968,
        "rate": 0.01249999968,
        "isLucky": true
      },
      {
        "name": "眼部裝飾幸運卷軸30%",
        "weight": 0.0001249999968,
        "rate": 0.01249999968,
        "isLucky": true
      },
      {
        "name": "腰帶幸運卷軸30%",
        "weight": 0.0002000000222,
        "rate": 0.02000000222,
        "isLucky": true
      },
      {
        "name": "墜飾智力卷軸30%",
        "weight": 0.0002000000222,
        "rate": 0.02000000222,
        "isLucky": true
      },
      {
        "name": "套服力量詛咒卷軸30%",
        "weight": 0.0002000000222,
        "rate": 0.02000000222,
        "isLucky": true
      },
      {
        "name": "下衣敏捷性卷軸30%",
        "weight": 0.0002000000222,
        "rate": 0.02000000222,
        "isLucky": true
      },
      {
        "name": "耳環智力卷軸30%",
        "weight": 0.0002000000222,
        "rate": 0.02000000222,
        "isLucky": true
      },
      {
        "name": "套服幸運詛咒卷軸30%",
        "weight": 0.0003333333552,
        "rate": 0.03333333552,
        "isLucky": true
      },
      {
        "name": "頭盔智力卷軸30%",
        "weight": 0.0003333333552,
        "rate": 0.03333333552,
        "isLucky": true
      },
      {
        "name": "披風敏捷性卷軸30%",
        "weight": 0.0003333333552,
        "rate": 0.03333333552,
        "isLucky": true
      },
      {
        "name": "上衣力量卷軸30%",
        "weight": 0.0003333333552,
        "rate": 0.03333333552,
        "isLucky": true
      },
      {
        "name": "短杖魔力卷軸30%",
        "weight": 0.0003333333552,
        "rate": 0.03333333552,
        "isLucky": true
      },
      {
        "name": "套服敏捷詛咒卷軸30%",
        "weight": 0.0003333333552,
        "rate": 0.03333333552,
        "isLucky": true
      },
      {
        "name": "披風智力卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "矛攻擊力卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "短劍攻擊力卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "指虎攻擊力卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "鞋子跳躍力卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "指虎命中率卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "弩攻擊力卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "鞋子移動速度卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "下衣跳躍卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "下衣體力卷軸30%",
        "weight": 0.01758946425,
        "rate": 1.758946425,
        "isLucky": false
      },
      {
        "name": "單手劍命中率卷軸30%",
        "weight": 0.01758946425,
        "rate": 1.758946425,
        "isLucky": false
      },
      {
        "name": "手套體力卷軸30%",
        "weight": 0.01758946425,
        "rate": 1.758946425,
        "isLucky": false
      },
      {
        "name": "單手劍攻擊力卷軸30%",
        "weight": 0.01758946425,
        "rate": 1.758946425,
        "isLucky": false
      },
      {
        "name": "盾牌防禦力卷軸30%",
        "weight": 0.01758946425,
        "rate": 1.758946425,
        "isLucky": false
      },
      {
        "name": "下衣防禦力卷軸30%",
        "weight": 0.01758946425,
        "rate": 1.758946425,
        "isLucky": false
      },
      {
        "name": "上衣防禦力卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "頭盔防禦卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "披風物理防禦力卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "單手斧命中率卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "單手棍命中率卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "雙手棍攻擊力卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "披風魔法防禦力卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "槍命中率卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "超級藥水 10個(可交易)",
        "weight": 0.060214375,
        "rate": 6.0214375,
        "isLucky": false
      },
      {
        "name": "超級藥水 15個(可交易)",
        "weight": 0.058714375,
        "rate": 5.8714375,
        "isLucky": false
      },
      {
        "name": "超級藥水 20個(可交易)",
        "weight": 0.057214375000000005,
        "rate": 5.7214375,
        "isLucky": false
      },
      {
        "name": "黃昏之露 10個(可交易)",
        "weight": 0.061714374999999995,
        "rate": 6.1714375,
        "isLucky": false
      },
      {
        "name": "黃昏之露 30個(可交易)",
        "weight": 0.060214375,
        "rate": 6.0214375,
        "isLucky": false
      },
      {
        "name": "黃昏之露 50個(可交易)",
        "weight": 0.058714375,
        "rate": 5.8714375,
        "isLucky": false
      },
      {
        "name": "清晨之露 20個(可交易)",
        "weight": 0.061714374999999995,
        "rate": 6.1714375,
        "isLucky": false
      },
      {
        "name": "清晨之露 40個(可交易)",
        "weight": 0.060214375,
        "rate": 6.0214375,
        "isLucky": false
      },
      {
        "name": "清晨之露 60個(可交易)",
        "weight": 0.058714375,
        "rate": 5.8714375,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 30個(可交易)",
        "weight": 0.061714374999999995,
        "rate": 6.1714375,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 50個(可交易)",
        "weight": 0.060214375,
        "rate": 6.0214375,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 70個(可交易)",
        "weight": 0.05860187502,
        "rate": 5.860187502,
        "isLucky": false
      }
    ]
  },
  {
    "id": "witch_protection",
    "name": "魔女的庇護・入場券精選轉蛋券",
    "shortName": "🧙‍♀️ 魔女庇護",
    "ticketName": "魔女的庇護・入場券精選轉蛋券",
    "description": "透過魔女的庇護・入場券精選轉蛋券獲得之道具中，僅生命的庇護箱與黃金突襲券隨機寶箱不可交易，其餘道具皆可交易。",
    "items": [
      {
        "name": "生命的庇護箱",
        "weight": 0.000008333331607,
        "rate": 0.0008333331607,
        "isLucky": true
      },
      {
        "name": "黃金突襲券隨機寶箱",
        "weight": 0.000008333331607,
        "rate": 0.0008333331607,
        "isLucky": true
      },
      {
        "name": "臉部裝飾敏捷卷軸30%",
        "weight": 0.00008333331607,
        "rate": 0.008333331607,
        "isLucky": true
      },
      {
        "name": "臉部裝飾智力卷軸30%",
        "weight": 0.00008333331607,
        "rate": 0.008333331607,
        "isLucky": true
      },
      {
        "name": "腰帶力量卷軸30%",
        "weight": 0.0001249999968,
        "rate": 0.01249999968,
        "isLucky": true
      },
      {
        "name": "眼部裝飾智力卷軸30%",
        "weight": 0.0001249999968,
        "rate": 0.01249999968,
        "isLucky": true
      },
      {
        "name": "墜飾敏捷卷軸30%",
        "weight": 0.0001249999968,
        "rate": 0.01249999968,
        "isLucky": true
      },
      {
        "name": "眼部裝飾敏捷卷軸30%",
        "weight": 0.0001249999968,
        "rate": 0.01249999968,
        "isLucky": true
      },
      {
        "name": "墜飾幸運卷軸30%",
        "weight": 0.0002000000222,
        "rate": 0.02000000222,
        "isLucky": true
      },
      {
        "name": "腰帶智力卷軸30%",
        "weight": 0.0002000000222,
        "rate": 0.02000000222,
        "isLucky": true
      },
      {
        "name": "耳環敏捷卷軸30%",
        "weight": 0.0002000000222,
        "rate": 0.02000000222,
        "isLucky": true
      },
      {
        "name": "頭盔敏捷卷軸30%",
        "weight": 0.0002000000222,
        "rate": 0.02000000222,
        "isLucky": true
      },
      {
        "name": "套服智力詛咒卷軸30%",
        "weight": 0.0002000000222,
        "rate": 0.02000000222,
        "isLucky": true
      },
      {
        "name": "拳套攻擊力卷軸30%",
        "weight": 0.0003333333552,
        "rate": 0.03333333552,
        "isLucky": true
      },
      {
        "name": "手套攻擊力卷軸30%",
        "weight": 0.0003333333552,
        "rate": 0.03333333552,
        "isLucky": true
      },
      {
        "name": "披風幸運卷軸30%",
        "weight": 0.0003333333552,
        "rate": 0.03333333552,
        "isLucky": true
      },
      {
        "name": "雙手劍攻擊力卷軸30%",
        "weight": 0.0003333333552,
        "rate": 0.03333333552,
        "isLucky": true
      },
      {
        "name": "上衣幸運卷軸30%",
        "weight": 0.0003333333552,
        "rate": 0.03333333552,
        "isLucky": true
      },
      {
        "name": "披風力量卷軸30%",
        "weight": 0.0003333333552,
        "rate": 0.03333333552,
        "isLucky": true
      },
      {
        "name": "長杖魔力卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "弓攻擊力卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "耳環幸運卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "盾牌幸運卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "手套敏捷性卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "槍攻擊力卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "火槍攻擊力卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "盾牌力量卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "耳環體力卷軸30%",
        "weight": 0.000888888917,
        "rate": 0.0888888917,
        "isLucky": true
      },
      {
        "name": "鞋子敏捷性卷軸30%",
        "weight": 0.01758946425,
        "rate": 1.758946425,
        "isLucky": false
      },
      {
        "name": "頭盔體力卷軸30%",
        "weight": 0.01758946425,
        "rate": 1.758946425,
        "isLucky": false
      },
      {
        "name": "披風體力卷軸30%",
        "weight": 0.01758946425,
        "rate": 1.758946425,
        "isLucky": false
      },
      {
        "name": "雙手斧攻擊力卷軸30%",
        "weight": 0.01758946425,
        "rate": 1.758946425,
        "isLucky": false
      },
      {
        "name": "雙手劍命中率卷軸30%",
        "weight": 0.01758946425,
        "rate": 1.758946425,
        "isLucky": false
      },
      {
        "name": "單手斧攻擊力卷軸30%",
        "weight": 0.01758946425,
        "rate": 1.758946425,
        "isLucky": false
      },
      {
        "name": "上衣體力卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "套服防禦詛咒卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "披風魔力卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "單手棍攻擊力卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "雙手斧命中率卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "盾牌體力卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "雙手棍命中率卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "矛命中率卷軸30%",
        "weight": 0.02060248508,
        "rate": 2.060248508,
        "isLucky": false
      },
      {
        "name": "超級藥水 10個(可交易)",
        "weight": 0.060214375,
        "rate": 6.0214375,
        "isLucky": false
      },
      {
        "name": "超級藥水 15個(可交易)",
        "weight": 0.058714375,
        "rate": 5.8714375,
        "isLucky": false
      },
      {
        "name": "超級藥水 20個(可交易)",
        "weight": 0.057214375000000005,
        "rate": 5.7214375,
        "isLucky": false
      },
      {
        "name": "黃昏之露 10個(可交易)",
        "weight": 0.061714374999999995,
        "rate": 6.1714375,
        "isLucky": false
      },
      {
        "name": "黃昏之露 30個(可交易)",
        "weight": 0.060214375,
        "rate": 6.0214375,
        "isLucky": false
      },
      {
        "name": "黃昏之露 50個(可交易)",
        "weight": 0.058714375,
        "rate": 5.8714375,
        "isLucky": false
      },
      {
        "name": "清晨之露 20個(可交易)",
        "weight": 0.061714374999999995,
        "rate": 6.1714375,
        "isLucky": false
      },
      {
        "name": "清晨之露 40個(可交易)",
        "weight": 0.060214375,
        "rate": 6.0214375,
        "isLucky": false
      },
      {
        "name": "清晨之露 60個(可交易)",
        "weight": 0.058714375,
        "rate": 5.8714375,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 30個(可交易)",
        "weight": 0.061714374999999995,
        "rate": 6.1714375,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 50個(可交易)",
        "weight": 0.060214375,
        "rate": 6.0214375,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 70個(可交易)",
        "weight": 0.05860187502,
        "rate": 5.860187502,
        "isLucky": false
      }
    ]
  },
  {
    "id": "trick_or_treat",
    "name": "不給糖就搗蛋轉蛋券",
    "shortName": "🎃 萬聖節",
    "ticketName": "不給糖就搗蛋轉蛋券",
    "description": "由不給糖就搗蛋轉蛋券所獲得之道具，除傷害字型、騎寵造型、裝飾戒指外皆可進行交易",
    "items": [
      {
        "name": "萬聖節貓傷害字型",
        "weight": 0.0000125,
        "rate": 0.00125,
        "isLucky": true
      },
      {
        "name": "魔女帽南瓜幽靈騎寵",
        "weight": 0.00009090909,
        "rate": 0.009090909,
        "isLucky": true
      },
      {
        "name": "小幽靈騎寵",
        "weight": 0.00009090909,
        "rate": 0.009090909,
        "isLucky": true
      },
      {
        "name": "萬聖節南瓜小屋椅子",
        "weight": 0.0009090909,
        "rate": 0.09090909,
        "isLucky": true
      },
      {
        "name": "我有糖！不搗蛋！",
        "weight": 0.0009090909,
        "rate": 0.09090909,
        "isLucky": true
      },
      {
        "name": "與好友們一同製作萬聖節南瓜燈椅子",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "萬聖節蠟燭椅子",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "萬聖節糖果富人椅子",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "幽靈燭臺椅子",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "喵嗷名牌戒指",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "喵嗷聊天戒指",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "呀嗷名牌戒指",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "呀嗷聊天戒指",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "跟萬聖貓一起的椅子",
        "weight": 0.0027272727,
        "rate": 0.27272727,
        "isLucky": false
      },
      {
        "name": "蜘蛛網沙發",
        "weight": 0.0027272727,
        "rate": 0.27272727,
        "isLucky": false
      },
      {
        "name": "幽靈船椅子",
        "weight": 0.0027272727,
        "rate": 0.27272727,
        "isLucky": false
      },
      {
        "name": "與死神共享溫泉浴",
        "weight": 0.0027272727,
        "rate": 0.27272727,
        "isLucky": false
      },
      {
        "name": "小幽靈卡斯柏",
        "weight": 0.0027272727,
        "rate": 0.27272727,
        "isLucky": false
      },
      {
        "name": "殭屍狩獵者椅子",
        "weight": 0.0036363636,
        "rate": 0.36363636,
        "isLucky": false
      },
      {
        "name": "幽靈朋友椅子",
        "weight": 0.0036363636,
        "rate": 0.36363636,
        "isLucky": false
      },
      {
        "name": "魔女椅子",
        "weight": 0.0036363636,
        "rate": 0.36363636,
        "isLucky": false
      },
      {
        "name": "恐怖的玩具禮物",
        "weight": 0.0036363636,
        "rate": 0.36363636,
        "isLucky": false
      },
      {
        "name": "惡魔殺手椅",
        "weight": 0.0036363636,
        "rate": 0.36363636,
        "isLucky": false
      },
      {
        "name": "萬聖節的南瓜方塊椅子",
        "weight": 0.0036363636,
        "rate": 0.36363636,
        "isLucky": false
      },
      {
        "name": "露營營火椅",
        "weight": 0.03183030306,
        "rate": 3.183030306,
        "isLucky": false
      },
      {
        "name": "古董留聲機椅子",
        "weight": 0.03183030306,
        "rate": 3.183030306,
        "isLucky": false
      },
      {
        "name": "柿子樹鞦韆",
        "weight": 0.03183030306,
        "rate": 3.183030306,
        "isLucky": false
      },
      {
        "name": "購物車椅",
        "weight": 0.03183030306,
        "rate": 3.183030306,
        "isLucky": false
      },
      {
        "name": "治好要10週椅子",
        "weight": 0.03183030306,
        "rate": 3.183030306,
        "isLucky": false
      },
      {
        "name": "威爾斯柯基犬椅",
        "weight": 0.03183030306,
        "rate": 3.183030306,
        "isLucky": false
      },
      {
        "name": "黑貓籃椅",
        "weight": 0.03183030306,
        "rate": 3.183030306,
        "isLucky": false
      },
      {
        "name": "貓咪箱子椅",
        "weight": 0.03183030306,
        "rate": 3.183030306,
        "isLucky": false
      },
      {
        "name": "尖耳木椅",
        "weight": 0.03183030306,
        "rate": 3.183030306,
        "isLucky": false
      },
      {
        "name": "暖爐椅",
        "weight": 0.037996875,
        "rate": 3.7996875,
        "isLucky": false
      },
      {
        "name": "圓嘟嘟小兔椅子",
        "weight": 0.037996875,
        "rate": 3.7996875,
        "isLucky": false
      },
      {
        "name": "嬰兒車椅子",
        "weight": 0.037996875,
        "rate": 3.7996875,
        "isLucky": false
      },
      {
        "name": "貓頭鷹椅",
        "weight": 0.037996875,
        "rate": 3.7996875,
        "isLucky": false
      },
      {
        "name": "超級藥水 10個(可交易)",
        "weight": 0.04433333332,
        "rate": 4.433333332,
        "isLucky": false
      },
      {
        "name": "超級藥水 15個(可交易)",
        "weight": 0.038,
        "rate": 3.8,
        "isLucky": false
      },
      {
        "name": "超級藥水 20個(可交易)",
        "weight": 0.03183030306,
        "rate": 3.183030306,
        "isLucky": false
      },
      {
        "name": "黃昏之露 10個(可交易)",
        "weight": 0.0494545457,
        "rate": 4.94545457,
        "isLucky": false
      },
      {
        "name": "黃昏之露 30個(可交易)",
        "weight": 0.0443333333,
        "rate": 4.43333333,
        "isLucky": false
      },
      {
        "name": "黃昏之露 50個(可交易)",
        "weight": 0.038,
        "rate": 3.8,
        "isLucky": false
      },
      {
        "name": "清晨之露 20個(可交易)",
        "weight": 0.0494545455,
        "rate": 4.94545455,
        "isLucky": false
      },
      {
        "name": "清晨之露 40個(可交易)",
        "weight": 0.0443333333,
        "rate": 4.43333333,
        "isLucky": false
      },
      {
        "name": "清晨之露 60個(可交易)",
        "weight": 0.038,
        "rate": 3.8,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 30個(可交易)",
        "weight": 0.0494545455,
        "rate": 4.94545455,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 50個(可交易)",
        "weight": 0.0443333333,
        "rate": 4.43333333,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 70個(可交易)",
        "weight": 0.038,
        "rate": 3.8,
        "isLucky": false
      }
    ]
  },
  {
    "id": "weekly_raid_1",
    "name": "每週突襲重置卷軸精選轉蛋券Ⅰ",
    "shortName": "⚔️ 突襲 Ⅰ",
    "ticketName": "每週突襲重置卷軸精選轉蛋券Ⅰ",
    "description": "力量/幸運系列 30% 卷軸、每週突襲重置卷軸、純白卷軸箱、戒指卷軸箱",
    "items": [
      {
        "name": "戒指卷軸箱",
        "weight": 0.000008333331606991,
        "rate": 0.0008333331606991,
        "isLucky": true
      },
      {
        "name": "臉部裝飾力量卷軸30%",
        "weight": 0.000083333316069911,
        "rate": 0.0083333316069911,
        "isLucky": true
      },
      {
        "name": "臉部裝飾幸運卷軸30%",
        "weight": 0.000083333316069911,
        "rate": 0.0083333316069911,
        "isLucky": true
      },
      {
        "name": "純白卷軸箱",
        "weight": 0.000104166656456072,
        "rate": 0.0104166656456072,
        "isLucky": true
      },
      {
        "name": "每週突襲重置卷軸",
        "weight": 0.000104166656456072,
        "rate": 0.0104166656456072,
        "isLucky": true
      },
      {
        "name": "眼部裝飾力量卷軸30%",
        "weight": 0.000124999996842234,
        "rate": 0.0124999996842234,
        "isLucky": true
      },
      {
        "name": "腰帶敏捷卷軸30%",
        "weight": 0.000124999996842234,
        "rate": 0.0124999996842234,
        "isLucky": true
      },
      {
        "name": "墜飾力量卷軸30%",
        "weight": 0.000124999996842234,
        "rate": 0.0124999996842234,
        "isLucky": true
      },
      {
        "name": "眼部裝飾幸運卷軸30%",
        "weight": 0.000124999996842234,
        "rate": 0.0124999996842234,
        "isLucky": true
      },
      {
        "name": "腰帶幸運卷軸30%",
        "weight": 0.000200000022232416,
        "rate": 0.0200000022232416,
        "isLucky": true
      },
      {
        "name": "墜飾智力卷軸30%",
        "weight": 0.000200000022232416,
        "rate": 0.0200000022232416,
        "isLucky": true
      },
      {
        "name": "套服力量詛咒卷軸30%",
        "weight": 0.000200000022232416,
        "rate": 0.0200000022232416,
        "isLucky": true
      },
      {
        "name": "下衣敏捷性卷軸30%",
        "weight": 0.000200000022232416,
        "rate": 0.0200000022232416,
        "isLucky": true
      },
      {
        "name": "耳環智力卷軸30%",
        "weight": 0.000200000022232416,
        "rate": 0.0200000022232416,
        "isLucky": true
      },
      {
        "name": "套服幸運詛咒卷軸30%",
        "weight": 0.00033333335522911495,
        "rate": 0.0333333355229115,
        "isLucky": true
      },
      {
        "name": "頭盔智力卷軸30%",
        "weight": 0.00033333335522911495,
        "rate": 0.0333333355229115,
        "isLucky": true
      },
      {
        "name": "披風敏捷性卷軸30%",
        "weight": 0.00033333335522911495,
        "rate": 0.0333333355229115,
        "isLucky": true
      },
      {
        "name": "上衣力量卷軸30%",
        "weight": 0.00033333335522911495,
        "rate": 0.0333333355229115,
        "isLucky": true
      },
      {
        "name": "短杖魔力卷軸30%",
        "weight": 0.00033333335522911495,
        "rate": 0.0333333355229115,
        "isLucky": true
      },
      {
        "name": "套服敏捷詛咒卷軸30%",
        "weight": 0.00033333335522911495,
        "rate": 0.0333333355229115,
        "isLucky": true
      },
      {
        "name": "披風智力卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "矛攻擊力卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "短劍攻擊力卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "指虎攻擊力卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "鞋子跳躍力卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "指虎命中率卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "弩攻擊力卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "鞋子移動速度卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "下衣跳躍卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "下衣體力卷軸30%",
        "weight": 0.017582023774211898,
        "rate": 1.75820237742119,
        "isLucky": false
      },
      {
        "name": "單手劍命中率卷軸30%",
        "weight": 0.017582023774211898,
        "rate": 1.75820237742119,
        "isLucky": false
      },
      {
        "name": "手套體力卷軸30%",
        "weight": 0.017582023774211898,
        "rate": 1.75820237742119,
        "isLucky": false
      },
      {
        "name": "單手劍攻擊力卷軸30%",
        "weight": 0.017582023774211898,
        "rate": 1.75820237742119,
        "isLucky": false
      },
      {
        "name": "盾牌防禦力卷軸30%",
        "weight": 0.017582023774211898,
        "rate": 1.75820237742119,
        "isLucky": false
      },
      {
        "name": "下衣防禦力卷軸30%",
        "weight": 0.017582023774211898,
        "rate": 1.75820237742119,
        "isLucky": false
      },
      {
        "name": "上衣防禦力卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "頭盔防禦卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "披風物理防禦力卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "單手斧命中率卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "單手棍命中率卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "雙手棍攻擊力卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "披風魔法防禦力卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "槍命中率卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "超級藥水 10個(可交易)",
        "weight": 0.0602143750048561,
        "rate": 6.02143750048561,
        "isLucky": false
      },
      {
        "name": "超級藥水 15個(可交易)",
        "weight": 0.058714375004856094,
        "rate": 5.87143750048561,
        "isLucky": false
      },
      {
        "name": "超級藥水 20個(可交易)",
        "weight": 0.0572143750048561,
        "rate": 5.72143750048561,
        "isLucky": false
      },
      {
        "name": "黃昏之露 10個(可交易)",
        "weight": 0.0617143750048562,
        "rate": 6.17143750048562,
        "isLucky": false
      },
      {
        "name": "黃昏之露 30個(可交易)",
        "weight": 0.0602143750048561,
        "rate": 6.02143750048561,
        "isLucky": false
      },
      {
        "name": "黃昏之露 50個(可交易)",
        "weight": 0.058714375004856094,
        "rate": 5.87143750048561,
        "isLucky": false
      },
      {
        "name": "清晨之露 20個(可交易)",
        "weight": 0.0617143750048562,
        "rate": 6.17143750048562,
        "isLucky": false
      },
      {
        "name": "清晨之露 40個(可交易)",
        "weight": 0.0602143750048561,
        "rate": 6.02143750048561,
        "isLucky": false
      },
      {
        "name": "清晨之露 60個(可交易)",
        "weight": 0.058714375004856094,
        "rate": 5.87143750048561,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 30個(可交易)",
        "weight": 0.0617143750048562,
        "rate": 6.17143750048562,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 50個(可交易)",
        "weight": 0.0602143750048561,
        "rate": 6.02143750048561,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 70個(可交易)",
        "weight": 0.0586102083484014,
        "rate": 5.86102083484014,
        "isLucky": false
      }
    ]
  },
  {
    "id": "weekly_raid_2",
    "name": "每週突襲重置卷軸精選轉蛋券Ⅱ",
    "shortName": "🏹 突襲 Ⅱ",
    "ticketName": "每週突襲重置卷軸精選轉蛋券Ⅱ",
    "description": "敏捷/智力系列 30% 卷軸、每週突襲重置卷軸、純白卷軸箱、戒指卷軸箱",
    "items": [
      {
        "name": "戒指卷軸箱",
        "weight": 0.000008333331606991,
        "rate": 0.0008333331606991,
        "isLucky": true
      },
      {
        "name": "臉部裝飾敏捷卷軸30%",
        "weight": 0.000083333316069911,
        "rate": 0.0083333316069911,
        "isLucky": true
      },
      {
        "name": "臉部裝飾智力卷軸30%",
        "weight": 0.000083333316069911,
        "rate": 0.0083333316069911,
        "isLucky": true
      },
      {
        "name": "純白卷軸箱",
        "weight": 0.000104166656456072,
        "rate": 0.0104166656456072,
        "isLucky": true
      },
      {
        "name": "每週突襲重置卷軸",
        "weight": 0.000104166656456072,
        "rate": 0.0104166656456072,
        "isLucky": true
      },
      {
        "name": "腰帶力量卷軸30%",
        "weight": 0.000124999996842234,
        "rate": 0.0124999996842234,
        "isLucky": true
      },
      {
        "name": "眼部裝飾智力卷軸30%",
        "weight": 0.000124999996842234,
        "rate": 0.0124999996842234,
        "isLucky": true
      },
      {
        "name": "墜飾敏捷卷軸30%",
        "weight": 0.000124999996842234,
        "rate": 0.0124999996842234,
        "isLucky": true
      },
      {
        "name": "眼部裝飾敏捷卷軸30%",
        "weight": 0.000124999996842234,
        "rate": 0.0124999996842234,
        "isLucky": true
      },
      {
        "name": "墜飾幸運卷軸30%",
        "weight": 0.000200000022232416,
        "rate": 0.0200000022232416,
        "isLucky": true
      },
      {
        "name": "腰帶智力卷軸30%",
        "weight": 0.000200000022232416,
        "rate": 0.0200000022232416,
        "isLucky": true
      },
      {
        "name": "耳環敏捷卷軸30%",
        "weight": 0.000200000022232416,
        "rate": 0.0200000022232416,
        "isLucky": true
      },
      {
        "name": "頭盔敏捷卷軸30%",
        "weight": 0.000200000022232416,
        "rate": 0.0200000022232416,
        "isLucky": true
      },
      {
        "name": "套服智力詛咒卷軸30%",
        "weight": 0.000200000022232416,
        "rate": 0.0200000022232416,
        "isLucky": true
      },
      {
        "name": "拳套攻擊力卷軸30%",
        "weight": 0.00033333335522911495,
        "rate": 0.0333333355229115,
        "isLucky": true
      },
      {
        "name": "手套攻擊力卷軸30%",
        "weight": 0.00033333335522911495,
        "rate": 0.0333333355229115,
        "isLucky": true
      },
      {
        "name": "披風幸運卷軸30%",
        "weight": 0.00033333335522911495,
        "rate": 0.0333333355229115,
        "isLucky": true
      },
      {
        "name": "雙手劍攻擊力卷軸30%",
        "weight": 0.00033333335522911495,
        "rate": 0.0333333355229115,
        "isLucky": true
      },
      {
        "name": "上衣幸運卷軸30%",
        "weight": 0.00033333335522911495,
        "rate": 0.0333333355229115,
        "isLucky": true
      },
      {
        "name": "披風力量卷軸30%",
        "weight": 0.00033333335522911495,
        "rate": 0.0333333355229115,
        "isLucky": true
      },
      {
        "name": "長杖魔力卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "弓攻擊力卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "耳環幸運卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "盾牌幸運卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "手套敏捷性卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "槍攻擊力卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "火槍攻擊力卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "盾牌力量卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "耳環體力卷軸30%",
        "weight": 0.0008888889169611499,
        "rate": 0.088888891696115,
        "isLucky": true
      },
      {
        "name": "鞋子敏捷性卷軸30%",
        "weight": 0.017582023774211898,
        "rate": 1.75820237742119,
        "isLucky": false
      },
      {
        "name": "頭盔體力卷軸30%",
        "weight": 0.017582023774211898,
        "rate": 1.75820237742119,
        "isLucky": false
      },
      {
        "name": "披風體力卷軸30%",
        "weight": 0.017582023774211898,
        "rate": 1.75820237742119,
        "isLucky": false
      },
      {
        "name": "雙手斧攻擊力卷軸30%",
        "weight": 0.017582023774211898,
        "rate": 1.75820237742119,
        "isLucky": false
      },
      {
        "name": "雙手劍命中率卷軸30%",
        "weight": 0.017582023774211898,
        "rate": 1.75820237742119,
        "isLucky": false
      },
      {
        "name": "單手斧攻擊力卷軸30%",
        "weight": 0.017582023774211898,
        "rate": 1.75820237742119,
        "isLucky": false
      },
      {
        "name": "上衣體力卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "套服防禦詛咒卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "披風魔力卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "單手棍攻擊力卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "雙手斧命中率卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "盾牌體力卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "雙手棍命中率卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "矛命中率卷軸30%",
        "weight": 0.0205820237742119,
        "rate": 2.05820237742119,
        "isLucky": false
      },
      {
        "name": "超級藥水 10個(可交易)",
        "weight": 0.0602143750048561,
        "rate": 6.02143750048561,
        "isLucky": false
      },
      {
        "name": "超級藥水 15個(可交易)",
        "weight": 0.058714375004856094,
        "rate": 5.87143750048561,
        "isLucky": false
      },
      {
        "name": "超級藥水 20個(可交易)",
        "weight": 0.0572143750048561,
        "rate": 5.72143750048561,
        "isLucky": false
      },
      {
        "name": "黃昏之露 10個(可交易)",
        "weight": 0.0617143750048562,
        "rate": 6.17143750048562,
        "isLucky": false
      },
      {
        "name": "黃昏之露 30個(可交易)",
        "weight": 0.0602143750048561,
        "rate": 6.02143750048561,
        "isLucky": false
      },
      {
        "name": "黃昏之露 50個(可交易)",
        "weight": 0.058714375004856094,
        "rate": 5.87143750048561,
        "isLucky": false
      },
      {
        "name": "清晨之露 20個(可交易)",
        "weight": 0.0617143750048562,
        "rate": 6.17143750048562,
        "isLucky": false
      },
      {
        "name": "清晨之露 40個(可交易)",
        "weight": 0.0602143750048561,
        "rate": 6.02143750048561,
        "isLucky": false
      },
      {
        "name": "清晨之露 60個(可交易)",
        "weight": 0.058714375004856094,
        "rate": 5.87143750048561,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 30個(可交易)",
        "weight": 0.0617143750048562,
        "rate": 6.17143750048562,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 50個(可交易)",
        "weight": 0.0602143750048561,
        "rate": 6.02143750048561,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 70個(可交易)",
        "weight": 0.0586102083484014,
        "rate": 5.86102083484014,
        "isLucky": false
      }
    ]
  },
  {
    "id": "moonlight",
    "name": "月光祭轉蛋券(往期活動)",
    "shortName": "🌕 月光祭",
    "ticketName": "月光祭轉蛋券",
    "description": "除騎寵造型、傷害字型造型、裝飾戒指外皆可交易",
    "items": [
      {
        "name": "滿月傷害字型",
        "weight": 0.0000125,
        "rate": 0.00125,
        "isLucky": true
      },
      {
        "name": "狐狸月亮騎寵",
        "weight": 0.0009090909,
        "rate": 0.09090909,
        "isLucky": true
      },
      {
        "name": "美味松糕騎寵",
        "weight": 0.0009090909,
        "rate": 0.09090909,
        "isLucky": true
      },
      {
        "name": "深夜蝴蝶庭園",
        "weight": 0.0009090909,
        "rate": 0.09090909,
        "isLucky": true
      },
      {
        "name": "休菲凱曼的直火炭烤椅子",
        "weight": 0.0009090909,
        "rate": 0.09090909,
        "isLucky": true
      },
      {
        "name": "經典餐車椅",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "華麗餐車椅",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "森林裡休息椅子：木屋",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "迎月花大臉椅子",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "可愛兔兔名牌戒指",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "可愛兔兔聊天戒指",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "夏鈴名牌戒指",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "夏鈴聊天戒指",
        "weight": 0.0018181818,
        "rate": 0.18181818,
        "isLucky": false
      },
      {
        "name": "殺人鯨的兔子之愛椅子",
        "weight": 0.0027272727,
        "rate": 0.27272727,
        "isLucky": false
      },
      {
        "name": "與兔子一同慵懶椅子",
        "weight": 0.0027272727,
        "rate": 0.27272727,
        "isLucky": false
      },
      {
        "name": "月光玻璃杯",
        "weight": 0.0027272727,
        "rate": 0.27272727,
        "isLucky": false
      },
      {
        "name": "大熊娃娃椅子",
        "weight": 0.0027272727,
        "rate": 0.27272727,
        "isLucky": false
      },
      {
        "name": "跳跳兔禮物包裝貨車",
        "weight": 0.0027272727,
        "rate": 0.27272727,
        "isLucky": false
      },
      {
        "name": "搗麻糬椅子",
        "weight": 0.0036363636,
        "rate": 0.36363636,
        "isLucky": false
      },
      {
        "name": "烏鴉與我椅子",
        "weight": 0.0036363636,
        "rate": 0.36363636,
        "isLucky": false
      },
      {
        "name": "迎月花椅子",
        "weight": 0.0036363636,
        "rate": 0.36363636,
        "isLucky": false
      },
      {
        "name": "梅好的夜晚",
        "weight": 0.0036363636,
        "rate": 0.36363636,
        "isLucky": false
      },
      {
        "name": "殺人鯨的兔娃娃",
        "weight": 0.0036363636,
        "rate": 0.36363636,
        "isLucky": false
      },
      {
        "name": "玩偶之家",
        "weight": 0.0036363636,
        "rate": 0.36363636,
        "isLucky": false
      },
      {
        "name": "星光灑滿的山丘椅子",
        "weight": 0.0316666667,
        "rate": 3.16666667,
        "isLucky": false
      },
      {
        "name": "美夢枕",
        "weight": 0.0316666667,
        "rate": 3.16666667,
        "isLucky": false
      },
      {
        "name": "保冷箱椅子",
        "weight": 0.0316666667,
        "rate": 3.16666667,
        "isLucky": false
      },
      {
        "name": "貓咪椅子",
        "weight": 0.0316666667,
        "rate": 3.16666667,
        "isLucky": false
      },
      {
        "name": "遠東福運椅",
        "weight": 0.0316666667,
        "rate": 3.16666667,
        "isLucky": false
      },
      {
        "name": "煙花椅子",
        "weight": 0.0316666667,
        "rate": 3.16666667,
        "isLucky": false
      },
      {
        "name": "聊天用貓咪坐墊椅子",
        "weight": 0.0316666667,
        "rate": 3.16666667,
        "isLucky": false
      },
      {
        "name": "圖書館椅子(領導)",
        "weight": 0.0316666667,
        "rate": 3.16666667,
        "isLucky": false
      },
      {
        "name": "圖書館椅子(感性)",
        "weight": 0.0316666667,
        "rate": 3.16666667,
        "isLucky": false
      },
      {
        "name": "圖書館椅子(洞察)",
        "weight": 0.037996875,
        "rate": 3.7996875,
        "isLucky": false
      },
      {
        "name": "圖書館椅子(意志)",
        "weight": 0.037996875,
        "rate": 3.7996875,
        "isLucky": false
      },
      {
        "name": "圖書館椅子(手藝)",
        "weight": 0.037996875,
        "rate": 3.7996875,
        "isLucky": false
      },
      {
        "name": "圖書館椅子(魅力)",
        "weight": 0.037996875,
        "rate": 3.7996875,
        "isLucky": false
      },
      {
        "name": "超級藥水 10個(可交易)",
        "weight": 0.0443333333,
        "rate": 4.43333333,
        "isLucky": false
      },
      {
        "name": "超級藥水 15個(可交易)",
        "weight": 0.038,
        "rate": 3.8,
        "isLucky": false
      },
      {
        "name": "超級藥水 20個(可交易)",
        "weight": 0.0316666667,
        "rate": 3.16666667,
        "isLucky": false
      },
      {
        "name": "黃昏之露 10個(可交易)",
        "weight": 0.0494545457,
        "rate": 4.94545457,
        "isLucky": false
      },
      {
        "name": "黃昏之露 30個(可交易)",
        "weight": 0.0443333333,
        "rate": 4.43333333,
        "isLucky": false
      },
      {
        "name": "黃昏之露 50個(可交易)",
        "weight": 0.038,
        "rate": 3.8,
        "isLucky": false
      },
      {
        "name": "清晨之露 20個(可交易)",
        "weight": 0.0494545455,
        "rate": 4.94545455,
        "isLucky": false
      },
      {
        "name": "清晨之露 40個(可交易)",
        "weight": 0.0443333333,
        "rate": 4.43333333,
        "isLucky": false
      },
      {
        "name": "清晨之露 60個(可交易)",
        "weight": 0.038,
        "rate": 3.8,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 30個(可交易)",
        "weight": 0.0494545455,
        "rate": 4.94545455,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 50個(可交易)",
        "weight": 0.0443333333,
        "rate": 4.43333333,
        "isLucky": false
      },
      {
        "name": "馴鹿奶 70個(可交易)",
        "weight": 0.038,
        "rate": 3.8,
        "isLucky": false
      }
    ]
  }
].map(pool => ({
  ...pool,
  items: pool.items.map(item => ({
    ...item,
    icon: getItemIcon(item.name)
  }))
}));

// 提供全域與模組導出相容
if (typeof window !== 'undefined') {
  window.GACHA_POOLS = GACHA_POOLS;
  window.getItemIcon = getItemIcon;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { GACHA_POOLS, getItemIcon };
}
