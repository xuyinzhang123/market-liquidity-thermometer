/* 自动采集：来源、时间、口径见 collection；不把旧数据标成当天。 */
window.PBEC_DATA = {
  "date": "2026-12-22",
  "rev": 1,
  "policyRate": 1.25,
  "termPremium": 10,
  "dr001": 1.2583,
  "dr007": 1.2863,
  "r001": null,
  "r007": null,
  "chg001": 1.24,
  "chg007": 0.97,
  "factors": {
    "tax": false,
    "monthEnd": false,
    "quarter": false,
    "festival": false,
    "bond": false,
    "fiscal": false
  },
  "ops": [
    {
      "date": "2026-12-22",
      "type": "隔夜逆回购",
      "amt": 2470.0,
      "due": 3960.0
    },
    {
      "date": "2026-12-21",
      "type": "隔夜逆回购",
      "amt": 3960.0,
      "due": 2465.0
    },
    {
      "date": "2026-12-18",
      "type": "隔夜逆回购",
      "amt": 2465.0,
      "due": 2625.0
    },
    {
      "date": "2026-12-17",
      "type": "隔夜逆回购",
      "amt": 2625.0,
      "due": 535.0
    },
    {
      "date": "2026-12-16",
      "type": "隔夜逆回购",
      "amt": 535.0,
      "due": 1815.0
    }
  ],
  "market": {
    "date": "2026-12-22",
    "amount": 14340.14,
    "prevAmount": 13598.87,
    "prevDate": "2026-12-21",
    "source": "2026-12-22 15:40 盘中累计 · 东方财富（前日基准为全天，盘中不可直接比较；流动性评分未更新）"
  },
  "history": [
    {
      "date": "2026-11-04",
      "score": null,
      "verdict": "—",
      "dr001": 1.2591,
      "dr007": null,
      "spread": null,
      "net": null,
      "amount": 20369.97,
      "amountChg": null,
      "estimate": true,
      "note": "DR001 报 1.2591%，为近 4 个月最低；央行公告将于 11-05 开展 3000 亿买断式逆回购。成交额由 11-05 环比数据倒推，仅供参照。"
    },
    {
      "date": "2026-11-05",
      "score": 52.4,
      "verdict": "中性",
      "dr001": 1.26,
      "dr007": 1.32,
      "spread": -3,
      "net": -1095,
      "amount": 21173.89,
      "amountChg": 803.92,
      "estimate": true,
      "note": "央行净回笼 1095 亿；两市成交 21,173.89 亿、较前日 +803.92 亿（+3.9%）；买断式逆回购 3000 亿缩量续作。分数为按当前模型回算。"
    },
    {
      "date": "2026-11-06",
      "score": 40.5,
      "verdict": "中性",
      "dr001": 1.26,
      "dr007": 1.32,
      "spread": -3,
      "net": -5145,
      "amount": null,
      "amountChg": null,
      "estimate": false,
      "note": "央行单日净回笼 5145 亿；DR001 贴政策利率、较月均回落，价格信号显示资金面平稳偏松。"
    },
    {
      "date": "2026-11-09",
      "mode": "v0",
      "score": 33.8,
      "verdict": "偏紧",
      "net": -440,
      "spread": 0.8,
      "dr001": 1.31,
      "dr007": 1.358,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-09 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-09",
      "mode": "price",
      "score": 41,
      "verdict": "中性",
      "net": -440,
      "spread": 0.8,
      "dr001": 1.31,
      "dr007": 1.358,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-09 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-10",
      "mode": "v0",
      "score": 37.31,
      "verdict": "偏紧",
      "net": 80,
      "spread": -0.07,
      "dr001": 1.3201,
      "dr007": 1.3493,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-10 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-10",
      "mode": "price",
      "score": 43.04,
      "verdict": "中性",
      "net": 80,
      "spread": -0.07,
      "dr001": 1.3201,
      "dr007": 1.3493,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-10 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-11",
      "mode": "v0",
      "score": 39.09,
      "verdict": "偏紧",
      "net": -30,
      "spread": 4.18,
      "dr001": 1.327,
      "dr007": 1.3918,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-11 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-11",
      "mode": "price",
      "score": 38.87,
      "verdict": "偏紧",
      "net": -30,
      "spread": 4.18,
      "dr001": 1.327,
      "dr007": 1.3918,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-11 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-12",
      "mode": "v0",
      "score": 43.72,
      "verdict": "中性",
      "net": 1970,
      "spread": 4.6,
      "dr001": 1.3256,
      "dr007": 1.396,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-12 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-12",
      "mode": "price",
      "score": 40.83,
      "verdict": "中性",
      "net": 1970,
      "spread": 4.6,
      "dr001": 1.3256,
      "dr007": 1.396,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-12 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-13",
      "mode": "v0",
      "score": 49.29,
      "verdict": "中性",
      "net": -200,
      "spread": 2.23,
      "dr001": 1.2926,
      "dr007": 1.3723,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-13 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-13",
      "mode": "price",
      "score": 47.38,
      "verdict": "中性",
      "net": -200,
      "spread": 2.23,
      "dr001": 1.2926,
      "dr007": 1.3723,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-13 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-16",
      "mode": "v0",
      "score": 47.29,
      "verdict": "中性",
      "net": 960,
      "spread": 4.6,
      "dr001": 1.3018,
      "dr007": 1.396,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-16 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-16",
      "mode": "price",
      "score": 43.64,
      "verdict": "中性",
      "net": 960,
      "spread": 4.6,
      "dr001": 1.3018,
      "dr007": 1.396,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-16 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-17",
      "mode": "v0",
      "score": 49.81,
      "verdict": "中性",
      "net": 2540,
      "spread": 5.86,
      "dr001": 1.3035,
      "dr007": 1.4086,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-17 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-17",
      "mode": "price",
      "score": 43.71,
      "verdict": "中性",
      "net": 2540,
      "spread": 5.86,
      "dr001": 1.3035,
      "dr007": 1.4086,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-17 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-18",
      "mode": "v0",
      "score": 54.17,
      "verdict": "中性",
      "net": -138,
      "spread": 3.5,
      "dr001": 1.2892,
      "dr007": 1.385,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-18 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-18",
      "mode": "price",
      "score": 49.3,
      "verdict": "中性",
      "net": -138,
      "spread": 3.5,
      "dr001": 1.2892,
      "dr007": 1.385,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-18 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-19",
      "mode": "v0",
      "score": 58.15,
      "verdict": "中性",
      "net": 673,
      "spread": 0.92,
      "dr001": 1.2554,
      "dr007": 1.3592,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-19 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-19",
      "mode": "price",
      "score": 55.39,
      "verdict": "中性",
      "net": 673,
      "spread": 0.92,
      "dr001": 1.2554,
      "dr007": 1.3592,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-19 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-20",
      "mode": "v0",
      "score": 49.82,
      "verdict": "中性",
      "net": -3880,
      "spread": 1.39,
      "dr001": 1.2629,
      "dr007": 1.3639,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-20 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-20",
      "mode": "price",
      "score": 49.58,
      "verdict": "中性",
      "net": -3880,
      "spread": 1.39,
      "dr001": 1.2629,
      "dr007": 1.3639,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-20 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-23",
      "mode": "v0",
      "score": 50.05,
      "verdict": "中性",
      "net": 1200,
      "spread": 2.2,
      "dr001": 1.2621,
      "dr007": 1.372,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-23 17:00 加权利率，日终"
    },
    {
      "date": "2026-11-23",
      "mode": "price",
      "score": 49.57,
      "verdict": "中性",
      "net": 1200,
      "spread": 2.2,
      "dr001": 1.2621,
      "dr007": 1.372,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-11-23 17:00 加权利率，日终"
    },
    {
      "date": "2026-12-22",
      "mode": "v0",
      "score": 56.91,
      "verdict": "中性",
      "net": -1490,
      "spread": -6.37,
      "dr001": 1.2583,
      "dr007": 1.2863,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-12-22 15:30 加权利率，盘中"
    },
    {
      "date": "2026-12-22",
      "mode": "price",
      "score": 57.82,
      "verdict": "中性",
      "net": -1490,
      "spread": -6.37,
      "dr001": 1.2583,
      "dr007": 1.2863,
      "estimate": false,
      "method": "auto-repo-v1",
      "note": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖；2026-12-22 15:30 加权利率，盘中"
    }
  ],
  "marketStats": [
    {
      "date": "2026-11-06",
      "score": 40.5,
      "state": "中性",
      "shPct": -1.14,
      "szPct": -2.22,
      "fundNet": -431.19,
      "amountChg": -3432.95,
      "note": "盘中快照（11:30）：两市主力资金净流出 431.19 亿；成交额较前日同时段 -3,432.95 亿。"
    },
    {
      "date": "2026-11-09",
      "mode": "v0",
      "method": "auto-repo-v1",
      "score": 33.8,
      "state": "偏紧",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-09",
      "mode": "price",
      "method": "auto-repo-v1",
      "score": 41,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-10",
      "mode": "v0",
      "method": "auto-repo-v1",
      "score": 37.31,
      "state": "偏紧",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-10",
      "mode": "price",
      "method": "auto-repo-v1",
      "score": 43.04,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-11",
      "mode": "v0",
      "method": "auto-repo-v1",
      "score": 39.09,
      "state": "偏紧",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-11",
      "mode": "price",
      "method": "auto-repo-v1",
      "score": 38.87,
      "state": "偏紧",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-12",
      "mode": "v0",
      "method": "auto-repo-v1",
      "score": 43.72,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-12",
      "mode": "price",
      "method": "auto-repo-v1",
      "score": 40.83,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-13",
      "mode": "v0",
      "method": "auto-repo-v1",
      "score": 49.29,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-13",
      "mode": "price",
      "method": "auto-repo-v1",
      "score": 47.38,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-16",
      "mode": "v0",
      "method": "auto-repo-v1",
      "score": 47.29,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-16",
      "mode": "price",
      "method": "auto-repo-v1",
      "score": 43.64,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-17",
      "mode": "v0",
      "method": "auto-repo-v1",
      "score": 49.81,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-17",
      "mode": "price",
      "method": "auto-repo-v1",
      "score": 43.71,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-18",
      "mode": "v0",
      "method": "auto-repo-v1",
      "score": 54.17,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-18",
      "mode": "price",
      "method": "auto-repo-v1",
      "score": 49.3,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-19",
      "mode": "v0",
      "method": "auto-repo-v1",
      "score": 58.15,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-19",
      "mode": "price",
      "method": "auto-repo-v1",
      "score": 55.39,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-20",
      "mode": "v0",
      "method": "auto-repo-v1",
      "score": 49.82,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-20",
      "mode": "price",
      "method": "auto-repo-v1",
      "score": 49.58,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-23",
      "mode": "v0",
      "method": "auto-repo-v1",
      "score": 50.05,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-11-23",
      "mode": "price",
      "method": "auto-repo-v1",
      "score": 49.57,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-12-22",
      "mode": "v0",
      "method": "auto-repo-v1",
      "score": 56.91,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    },
    {
      "date": "2026-12-22",
      "mode": "price",
      "method": "auto-repo-v1",
      "score": 57.82,
      "state": "中性",
      "shPct": null,
      "szPct": null,
      "fundNet": null,
      "amountChg": null,
      "note": "自动评分样本；市场表现未采集，不以其他日期行情配对"
    }
  ],
  "collection": {
    "method": "auto-repo-v1",
    "rateTime": "2026-12-22 15:30",
    "ratePhase": "盘中",
    "trendBaseDate": "2026-12-15",
    "operationScope": "常规质押逆回购（隔夜及有公告的其他期限）；不含买断式逆回购、MLF、国库现金定存与国债买卖",
    "factorScope": "税期14–18日、月/季末最后4个自然日为日历假设；春节、政府债和财政因素未自动判定，取中性",
    "missingOptional": [
      "R001",
      "R007"
    ],
    "sources": {
      "rates": "https://www.chinamoney.com.cn/r/cms/www/chinamoney/data/currency/prr-md.json",
      "rateHistory": "https://www.chinamoney.com.cn/r/cms/www/chinamoney/data/currency/prr-chrt.csv",
      "operations": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/index.html"
    },
    "announcements": [
      {
        "date": "2026-12-22",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026122208503927958/index.html",
        "sha256": "1cb7553124a28732f6b227b793e4870d294aa01c4889e66924d2ca3b6d998562"
      },
      {
        "date": "2026-12-21",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026122108501121942/index.html",
        "sha256": "048bbe4661af7070c94997a71a185f03a85946179fcb276a80053724260524d8"
      },
      {
        "date": "2026-12-18",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026121808511469362/index.html",
        "sha256": "eac7feea5864f62dd2539c461d57736bc1aa10dd9aab9af9684949ad7ef8f0e3"
      },
      {
        "date": "2026-12-17",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026121708493232826/index.html",
        "sha256": "0e5c432d4edc829ea666cb04d98c2d7d2b12fb9261648b8c83146603bf044666"
      },
      {
        "date": "2026-12-16",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026121608502130845/index.html",
        "sha256": "51b95b5a2a17f27f8db44f25966e1e396866efa236b4a755f0111ea1f0483b69"
      },
      {
        "date": "2026-12-15",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026121508492533413/index.html",
        "sha256": "126e2f853e1867ec02ed2797149bb70ea56f5dedde05e36c79ecd1021bc11c2e"
      },
      {
        "date": "2026-12-14",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026121408532275763/index.html",
        "sha256": "62604e53956c41ad8582dd8ae90c4df326f55e617537376ecce423820298711a"
      },
      {
        "date": "2026-12-11",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026121108493130809/index.html",
        "sha256": "fce0acdc3821f4bf87b3e777f4f0cd9f62a82402bc1c02a5f07de5336d61ed38"
      },
      {
        "date": "2026-12-10",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026121008502832851/index.html",
        "sha256": "96f2a3e841522464e15ed3c053d8042147295b7d703af58f9cb4cd5b389dd501"
      },
      {
        "date": "2026-12-09",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026120908491238393/index.html",
        "sha256": "9bf0fac09a670d7ea0c01667c7dc503c1fc0ae3c12038931e97a6f488da02991"
      },
      {
        "date": "2026-12-08",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026120808504175049/index.html",
        "sha256": "ce43d6178b662ed26c653760877a46d7a8d64c46c523a3792549c54e1a037dcb"
      },
      {
        "date": "2026-12-07",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026120708542411321/index.html",
        "sha256": "8e3446c02984a2c71f368859fde49fee90a007c7a2b51d4ecd28824751101539"
      },
      {
        "date": "2026-12-04",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026120408485382818/index.html",
        "sha256": "bb7ae8c3ed6d62149dbd97f6064cf7e87fa6bfa74f243f842c357b16b9919add"
      },
      {
        "date": "2026-12-03",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026120308492568945/index.html",
        "sha256": "aa2a31a2851cd623d2e944b4ef146a3c333d38592280f59cd009fe11d8764d47"
      },
      {
        "date": "2026-12-02",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026120208495997722/index.html",
        "sha256": "cbbc2e9d43556458c122091c7d75f76e642b81b56ea8c64743fe1f6948d0d281"
      },
      {
        "date": "2026-12-01",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026120108501543972/index.html",
        "sha256": "e590172e0de355267695da78194cc11b611ce2322a89424d192b77aa6b59c8b2"
      },
      {
        "date": "2026-11-30",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026113008494995067/index.html",
        "sha256": "9ee83b2dafae217e7b29b9a7db01bff248819cbc6aefecaf125aa1a3e3995c12"
      },
      {
        "date": "2026-11-27",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026112708520656646/index.html",
        "sha256": "fe1e2c107a4f37f7b28bdbd000d6cdc87982f981ab59c924a1402801f160fc27"
      },
      {
        "date": "2026-11-26",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026112608535053011/index.html",
        "sha256": "69457cee29abf068b77ac1411a5750b9e8dee59cff2fb5e433e5aa6439d8bd95"
      },
      {
        "date": "2026-11-25",
        "url": "https://www.pbc.gov.cn/zhengcehuobisi/125207/125213/125431/125475/2026112508510987799/index.html",
        "sha256": "d96214c1436871a6ddd8489466fc6d6d36947ecd8959536ce2b42c133f4d6940"
      }
    ]
  }
};
