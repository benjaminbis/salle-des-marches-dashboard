window.TRADING_DATA = {
 "genere_le": "2026-12-29T20:10:57.520286+00:00",
 "mode": "live",
 "config": {
  "risk_level": "equilibre",
  "risk": {
   "label": "Équilibré",
   "max_position_pct": 25,
   "max_position_scanner_pct": 12,
   "max_positions": 6,
   "max_perte_jour_pct": 3,
   "max_secteur_pct": 60,
   "stop_loss_pct": 7,
   "cash_minimum_pct": 15
  },
  "style": "swing",
  "style_info": {
   "label": "Swing (1–7 jours, prolongeable jusqu'à 15, exceptionnellement au-delà)",
   "description": "Une position est tenue 7 jours de bourse, mais peut être vendue à tout moment avant (2 heures comme 5 jours). À l'échéance, les agents peuvent la prolonger de 4 jours (gestionnaire propose, risk manager accorde) : jusqu'à 15 jours sur catalyseur concret, et au-delà (plafond absolu 23 jours) uniquement à titre EXCEPTIONNEL, pour une position gagnante dont le potentiel paraît loin d'être épuisé.",
   "max_jours_position": 7,
   "prolongation_jours": 4,
   "prolongations_normales": 2,
   "prolongations_max": 4
  },
  "watchlist": [
   "AAPL",
   "MSFT",
   "NVDA",
   "TSLA",
   "AMZN",
   "GOOGL",
   "META",
   "AMD",
   "JPM",
   "XOM",
   "LLY",
   "UNH",
   "WMT",
   "CAT"
  ],
  "capital_initial": 10000,
  "models": {
   "claude": "claude-fable-5-2",
   "gpt": "gpt-6.3-astra"
  },
  "profils_disponibles": {
   "prudent": {
    "label": "Prudent",
    "max_position_pct": 15,
    "max_position_scanner_pct": 7,
    "max_positions": 4,
    "max_perte_jour_pct": 2,
    "max_secteur_pct": 40,
    "stop_loss_pct": 5,
    "cash_minimum_pct": 30
   },
   "equilibre": {
    "label": "Équilibré",
    "max_position_pct": 25,
    "max_position_scanner_pct": 12,
    "max_positions": 6,
    "max_perte_jour_pct": 3,
    "max_secteur_pct": 60,
    "stop_loss_pct": 7,
    "cash_minimum_pct": 15
   },
   "agressif": {
    "label": "Agressif",
    "max_position_pct": 40,
    "max_position_scanner_pct": 20,
    "max_positions": 8,
    "max_perte_jour_pct": 5,
    "max_secteur_pct": 80,
    "stop_loss_pct": 10,
    "cash_minimum_pct": 5
   }
  },
  "styles_disponibles": {
   "day": {
    "label": "Day trading",
    "description": "Toutes les positions sont fermées avant la clôture, chaque soir.",
    "max_jours_position": 0,
    "prolongation_jours": 0,
    "prolongations_max": 0
   },
   "swing": {
    "label": "Swing (1–7 jours, prolongeable jusqu'à 15, exceptionnellement au-delà)",
    "description": "Une position est tenue 7 jours de bourse, mais peut être vendue à tout moment avant (2 heures comme 5 jours). À l'échéance, les agents peuvent la prolonger de 4 jours (gestionnaire propose, risk manager accorde) : jusqu'à 15 jours sur catalyseur concret, et au-delà (plafond absolu 23 jours) uniquement à titre EXCEPTIONNEL, pour une position gagnante dont le potentiel paraît loin d'être épuisé.",
    "max_jours_position": 7,
    "prolongation_jours": 4,
    "prolongations_normales": 2,
    "prolongations_max": 4
   }
  }
 },
 "equity": 10253.75,
 "cash": 2090.23,
 "positions": [
  {
   "symbol": "BTC/USD",
   "qty": 0.006018135,
   "prix_entree": 50340.2,
   "prix_actuel": 47869.02,
   "valeur": 288.082225,
   "pl_usd": -14.871895,
   "pl_pct": -4.91,
   "ouverte_le": "2026-12-25T12:01:37.459423+00:00",
   "prolongations": 0,
   "echeance_jours": 7
  },
  {
   "symbol": "GLD",
   "qty": 3.0,
   "prix_entree": 329.953333,
   "prix_actuel": 324.27,
   "valeur": 972.81,
   "pl_usd": -17.049999,
   "pl_pct": -1.72,
   "ouverte_le": "2026-12-16T17:22:44.561939+00:00",
   "prolongations": 0
  },
  {
   "symbol": "IEF",
   "qty": 16.0,
   "prix_entree": 90.75625,
   "prix_actuel": 90.535,
   "valeur": 1448.56,
   "pl_usd": -3.54,
   "pl_pct": -0.24,
   "ouverte_le": "2026-12-21T18:10:49.341520+00:00",
   "prolongations": 0
  },
  {
   "symbol": "SGOV",
   "qty": 25.0,
   "prix_entree": 100.3068,
   "prix_actuel": 100.39,
   "valeur": 2509.75,
   "pl_usd": 2.08,
   "pl_pct": 0.08,
   "ouverte_le": "2026-12-18T17:46:18.309121+00:00",
   "prolongations": 0
  },
  {
   "symbol": "SPY",
   "qty": 4.0,
   "prix_entree": 703.4775,
   "prix_actuel": 736.08,
   "valeur": 2944.32,
   "pl_usd": 130.41,
   "pl_pct": 4.63,
   "ouverte_le": "2026-12-16T17:22:36.972500+00:00",
   "prolongations": 0
  }
 ],
 "equity_history": [
  {
   "t": "2026-12-16T14:21:21.863751+00:00",
   "portefeuille": 10000.0,
   "benchmark": 10000.0
  },
  {
   "t": "2026-12-16T14:40:33.688147+00:00",
   "portefeuille": 10005.25,
   "benchmark": 10034.67,
   "note": "garde"
  },
  {
   "t": "2026-12-16T15:32:14.086759+00:00",
   "portefeuille": 9999.34,
   "benchmark": 10022.34,
   "note": "garde"
  },
  {
   "t": "2026-12-16T15:45:21.334782+00:00",
   "portefeuille": 9995.62,
   "benchmark": 10004.5,
   "note": "garde"
  },
  {
   "t": "2026-12-16T15:55:36.658932+00:00",
   "portefeuille": 9998.22,
   "benchmark": 10014.0,
   "note": "garde"
  },
  {
   "t": "2026-12-16T16:10:33.107019+00:00",
   "portefeuille": 9985.43,
   "benchmark": 9983.46,
   "note": "garde"
  },
  {
   "t": "2026-12-16T16:25:44.333877+00:00",
   "portefeuille": 9987.28,
   "benchmark": 9993.33,
   "note": "garde"
  },
  {
   "t": "2026-12-16T16:40:41.249278+00:00",
   "portefeuille": 9990.13,
   "benchmark": 10018.13,
   "note": "garde"
  },
  {
   "t": "2026-12-16T16:44:10.283798+00:00",
   "portefeuille": 9994.62,
   "benchmark": 10041.05
  },
  {
   "t": "2026-12-16T16:55:40.726660+00:00",
   "portefeuille": 10005.43,
   "benchmark": 10035.75,
   "note": "garde"
  },
  {
   "t": "2026-12-16T17:10:46.519183+00:00",
   "portefeuille": 10006.57,
   "benchmark": 10052.51,
   "note": "garde"
  },
  {
   "t": "2026-12-16T17:22:44.981573+00:00",
   "portefeuille": 9999.46,
   "benchmark": 10050.19,
   "note": "garde"
  },
  {
   "t": "2026-12-16T17:32:42.935012+00:00",
   "portefeuille": 9999.13,
   "benchmark": 10043.95,
   "note": "garde"
  },
  {
   "t": "2026-12-16T17:40:39.845734+00:00",
   "portefeuille": 10002.81,
   "benchmark": 10052.51,
   "note": "garde"
  },
  {
   "t": "2026-12-16T17:55:41.574454+00:00",
   "portefeuille": 10012.78,
   "benchmark": 10062.15,
   "note": "garde"
  },
  {
   "t": "2026-12-16T18:10:50.060663+00:00",
   "portefeuille": 10018.41,
   "benchmark": 10059.91,
   "note": "garde"
  },
  {
   "t": "2026-12-16T18:25:46.628074+00:00",
   "portefeuille": 10012.69,
   "benchmark": 10052.51,
   "note": "garde"
  },
  {
   "t": "2026-12-16T18:40:47.269336+00:00",
   "portefeuille": 10032.05,
   "benchmark": 10073.54,
   "note": "garde"
  },
  {
   "t": "2026-12-16T18:55:20.961337+00:00",
   "portefeuille": 10053.15,
   "benchmark": 10108.79
  },
  {
   "t": "2026-12-16T19:10:50.622985+00:00",
   "portefeuille": 10063.48,
   "benchmark": 10126.7,
   "note": "garde"
  },
  {
   "t": "2026-12-16T19:14:07.809770+00:00",
   "portefeuille": 10053.29,
   "benchmark": 10117.35,
   "note": "garde"
  },
  {
   "t": "2026-12-16T19:17:22.995444+00:00",
   "portefeuille": 10042.51,
   "benchmark": 10109.22,
   "note": "garde"
  },
  {
   "t": "2026-12-16T19:20:42.719231+00:00",
   "portefeuille": 10048.73,
   "benchmark": 10116.18,
   "note": "garde"
  },
  {
   "t": "2026-12-16T19:23:56.349403+00:00",
   "portefeuille": 10046.5,
   "benchmark": 10111.25,
   "note": "garde"
  },
  {
   "t": "2026-12-16T19:24:37.851115+00:00",
   "portefeuille": 10049.83,
   "benchmark": 10112.85,
   "note": "garde"
  },
  {
   "t": "2026-12-16T19:27:54.647957+00:00",
   "portefeuille": 10051.9,
   "benchmark": 10114.3,
   "note": "garde"
  },
  {
   "t": "2026-12-16T19:31:17.063783+00:00",
   "portefeuille": 10049.24,
   "benchmark": 10109.66,
   "note": "garde"
  },
  {
   "t": "2026-12-16T19:32:19.657958+00:00",
   "portefeuille": 10049.38,
   "benchmark": 10112.49,
   "note": "garde"
  },
  {
   "t": "2026-12-16T19:41:02.156901+00:00",
   "portefeuille": 10037.33,
   "benchmark": 10102.7,
   "note": "garde"
  },
  {
   "t": "2026-12-16T19:55:51.515774+00:00",
   "portefeuille": 10039.53,
   "benchmark": 10104.58,
   "note": "garde"
  },
  {
   "t": "2026-12-16T20:10:47.026798+00:00",
   "portefeuille": 10054.78,
   "benchmark": 10114.37,
   "note": "garde"
  },
  {
   "t": "2026-12-16T20:18:12.982742+00:00",
   "portefeuille": 10060.37,
   "benchmark": 10123.58
  },
  {
   "t": "2026-12-16T20:26:03.831573+00:00",
   "portefeuille": 10059.01,
   "benchmark": 10119.23,
   "note": "garde"
  },
  {
   "t": "2026-12-16T20:40:59.739467+00:00",
   "portefeuille": 10058.67,
   "benchmark": 10113.86,
   "note": "garde"
  },
  {
   "t": "2026-12-16T20:49:09.285078+00:00",
   "portefeuille": 10046.93,
   "benchmark": 10103.42,
   "note": "garde"
  },
  {
   "t": "2026-12-16T20:52:48.567443+00:00",
   "portefeuille": 10047.33,
   "benchmark": 10117.78,
   "note": "garde"
  },
  {
   "t": "2026-12-16T20:56:13.786554+00:00",
   "portefeuille": 10054.0,
   "benchmark": 10119.96,
   "note": "garde"
  },
  {
   "t": "2026-12-16T20:59:37.551961+00:00",
   "portefeuille": 10041.57,
   "benchmark": 10102.55,
   "note": "garde"
  },
  {
   "t": "2026-12-16T21:07:03.669781+00:00",
   "portefeuille": 10037.95,
   "benchmark": 10102.55,
   "note": "bilan du soir"
  },
  {
   "t": "2026-12-17T14:10:35.081524+00:00",
   "portefeuille": 10109.14,
   "benchmark": 10098.05
  },
  {
   "t": "2026-12-17T14:41:05.385023+00:00",
   "portefeuille": 10130.45,
   "benchmark": 10267.83,
   "note": "garde"
  },
  {
   "t": "2026-12-17T14:55:41.202981+00:00",
   "portefeuille": 10151.84,
   "benchmark": 10306.2,
   "note": "garde"
  },
  {
   "t": "2026-12-17T14:58:45.721780+00:00",
   "portefeuille": 10153.1,
   "benchmark": 10322.3
  },
  {
   "t": "2026-12-17T15:06:52.813079+00:00",
   "portefeuille": 10151.89,
   "benchmark": 10322.44,
   "note": "garde"
  },
  {
   "t": "2026-12-17T15:10:06.495565+00:00",
   "portefeuille": 10156.15,
   "benchmark": 10329.12,
   "note": "garde"
  },
  {
   "t": "2026-12-17T15:13:18.829582+00:00",
   "portefeuille": 10173.8,
   "benchmark": 10334.99,
   "note": "garde"
  },
  {
   "t": "2026-12-17T15:16:29.348047+00:00",
   "portefeuille": 10173.71,
   "benchmark": 10329.99,
   "note": "garde"
  },
  {
   "t": "2026-12-17T15:17:25.525190+00:00",
   "portefeuille": 10171.3,
   "benchmark": 10328.83,
   "note": "garde"
  },
  {
   "t": "2026-12-17T15:20:44.343235+00:00",
   "portefeuille": 10172.62,
   "benchmark": 10323.03,
   "note": "garde"
  },
  {
   "t": "2026-12-17T15:24:04.634106+00:00",
   "portefeuille": 10164.44,
   "benchmark": 10322.88,
   "note": "garde"
  },
  {
   "t": "2026-12-17T15:27:23.599390+00:00",
   "portefeuille": 10174.18,
   "benchmark": 10330.86,
   "note": "garde"
  },
  {
   "t": "2026-12-17T15:28:05.106955+00:00",
   "portefeuille": 10170.49,
   "benchmark": 10325.35,
   "note": "garde"
  },
  {
   "t": "2026-12-17T15:40:34.356345+00:00",
   "portefeuille": 10139.96,
   "benchmark": 10321.07,
   "note": "garde"
  },
  {
   "t": "2026-12-17T15:55:35.378810+00:00",
   "portefeuille": 10144.52,
   "benchmark": 10333.47,
   "note": "garde"
  },
  {
   "t": "2026-12-17T16:10:43.453442+00:00",
   "portefeuille": 10142.83,
   "benchmark": 10341.3,
   "note": "garde"
  },
  {
   "t": "2026-12-17T16:26:04.985536+00:00",
   "portefeuille": 10158.26,
   "benchmark": 10361.32,
   "note": "garde"
  },
  {
   "t": "2026-12-17T16:40:40.214983+00:00",
   "portefeuille": 10170.96,
   "benchmark": 10370.24,
   "note": "garde"
  },
  {
   "t": "2026-12-17T16:44:00.247194+00:00",
   "portefeuille": 10171.1,
   "benchmark": 10378.58,
   "note": "garde"
  },
  {
   "t": "2026-12-17T16:47:19.722447+00:00",
   "portefeuille": 10168.55,
   "benchmark": 10379.74,
   "note": "garde"
  },
  {
   "t": "2026-12-17T16:55:38.220976+00:00",
   "portefeuille": 10172.51,
   "benchmark": 10384.67,
   "note": "garde"
  },
  {
   "t": "2026-12-17T17:10:39.781242+00:00",
   "portefeuille": 10174.32,
   "benchmark": 10384.67,
   "note": "garde"
  },
  {
   "t": "2026-12-17T17:13:52.674247+00:00",
   "portefeuille": 10166.21,
   "benchmark": 10375.68,
   "note": "garde"
  },
  {
   "t": "2026-12-17T17:17:07.014044+00:00",
   "portefeuille": 10164.98,
   "benchmark": 10375.1,
   "note": "garde"
  },
  {
   "t": "2026-12-17T17:25:45.396422+00:00",
   "portefeuille": 10168.41,
   "benchmark": 10374.88,
   "note": "garde"
  },
  {
   "t": "2026-12-17T17:33:45.324953+00:00",
   "portefeuille": 10171.21,
   "benchmark": 10385.98
  },
  {
   "t": "2026-12-17T17:40:49.165600+00:00",
   "portefeuille": 10172.25,
   "benchmark": 10389.46,
   "note": "garde"
  },
  {
   "t": "2026-12-17T17:44:01.716025+00:00",
   "portefeuille": 10170.52,
   "benchmark": 10389.46,
   "note": "garde"
  },
  {
   "t": "2026-12-17T17:47:15.681139+00:00",
   "portefeuille": 10176.8,
   "benchmark": 10391.2,
   "note": "garde"
  },
  {
   "t": "2026-12-17T17:55:40.207252+00:00",
   "portefeuille": 10185.76,
   "benchmark": 10395.4,
   "note": "garde"
  },
  {
   "t": "2026-12-17T18:10:43.218454+00:00",
   "portefeuille": 10189.43,
   "benchmark": 10402.0,
   "note": "garde"
  },
  {
   "t": "2026-12-17T18:25:45.048674+00:00",
   "portefeuille": 10209.29,
   "benchmark": 10407.08,
   "note": "garde"
  },
  {
   "t": "2026-12-17T18:29:03.429450+00:00",
   "portefeuille": 10208.8,
   "benchmark": 10410.64,
   "note": "garde"
  },
  {
   "t": "2026-12-17T18:32:22.003388+00:00",
   "portefeuille": 10195.26,
   "benchmark": 10401.35
  },
  {
   "t": "2026-12-17T18:40:22.642590+00:00",
   "portefeuille": 10195.25,
   "benchmark": 10401.35,
   "note": "garde"
  },
  {
   "t": "2026-12-17T18:40:59.515769+00:00",
   "portefeuille": 10195.78,
   "benchmark": 10400.92,
   "note": "garde"
  },
  {
   "t": "2026-12-17T18:55:41.252404+00:00",
   "portefeuille": 10196.66,
   "benchmark": 10401.57,
   "note": "garde"
  },
  {
   "t": "2026-12-17T19:10:49.122257+00:00",
   "portefeuille": 10168.95,
   "benchmark": 10390.04,
   "note": "garde"
  },
  {
   "t": "2026-12-17T19:19:44.769070+00:00",
   "portefeuille": 10167.78,
   "benchmark": 10394.39,
   "note": "garde"
  },
  {
   "t": "2026-12-17T19:39:29.675351+00:00",
   "portefeuille": 10170.7,
   "benchmark": 10391.63,
   "note": "garde"
  },
  {
   "t": "2026-12-17T19:55:43.631491+00:00",
   "portefeuille": 10190.74,
   "benchmark": 10410.93,
   "note": "garde"
  },
  {
   "t": "2026-12-17T20:10:52.945437+00:00",
   "portefeuille": 10193.06,
   "benchmark": 10416.58,
   "note": "garde"
  },
  {
   "t": "2026-12-17T20:16:25.211385+00:00",
   "portefeuille": 10201.76,
   "benchmark": 10418.18
  },
  {
   "t": "2026-12-17T20:25:57.824750+00:00",
   "portefeuille": 10204.64,
   "benchmark": 10417.31,
   "note": "garde"
  },
  {
   "t": "2026-12-17T20:40:46.409663+00:00",
   "portefeuille": 10207.05,
   "benchmark": 10406.72,
   "note": "garde"
  },
  {
   "t": "2026-12-17T20:55:55.399081+00:00",
   "portefeuille": 10191.95,
   "benchmark": 10413.61,
   "note": "garde"
  },
  {
   "t": "2026-12-17T21:17:22.891496+00:00",
   "portefeuille": 10198.16,
   "benchmark": 10413.61,
   "note": "bilan du soir"
  },
  {
   "t": "2026-12-18T14:10:37.289517+00:00",
   "portefeuille": 10191.69,
   "benchmark": 10430.07
  },
  {
   "t": "2026-12-18T14:41:04.255536+00:00",
   "portefeuille": 10212.23,
   "benchmark": 10395.84,
   "note": "garde"
  },
  {
   "t": "2026-12-18T14:55:55.621033+00:00",
   "portefeuille": 10258.68,
   "benchmark": 10416.65,
   "note": "garde"
  },
  {
   "t": "2026-12-18T15:11:02.935765+00:00",
   "portefeuille": 10265.74,
   "benchmark": 10427.9,
   "note": "garde"
  },
  {
   "t": "2026-12-18T15:25:58.296880+00:00",
   "portefeuille": 10293.29,
   "benchmark": 10463.29,
   "note": "garde"
  },
  {
   "t": "2026-12-18T15:40:47.419625+00:00",
   "portefeuille": 10302.03,
   "benchmark": 10470.98,
   "note": "garde"
  },
  {
   "t": "2026-12-18T15:55:57.774520+00:00",
   "portefeuille": 10304.47,
   "benchmark": 10500.13,
   "note": "garde"
  },
  {
   "t": "2026-12-18T16:11:09.798166+00:00",
   "portefeuille": 10328.67,
   "benchmark": 10525.66,
   "note": "garde"
  },
  {
   "t": "2026-12-18T16:26:04.440281+00:00",
   "portefeuille": 10324.42,
   "benchmark": 10535.67
  },
  {
   "t": "2026-12-18T16:33:16.482603+00:00",
   "portefeuille": 10324.95,
   "benchmark": 10535.38,
   "note": "garde"
  },
  {
   "t": "2026-12-18T16:40:50.628812+00:00",
   "portefeuille": 10341.04,
   "benchmark": 10545.46,
   "note": "garde"
  },
  {
   "t": "2026-12-18T16:55:44.642170+00:00",
   "portefeuille": 10353.75,
   "benchmark": 10551.26,
   "note": "garde"
  },
  {
   "t": "2026-12-18T17:10:47.635732+00:00",
   "portefeuille": 10343.77,
   "benchmark": 10552.35,
   "note": "garde"
  },
  {
   "t": "2026-12-18T17:25:53.060518+00:00",
   "portefeuille": 10330.05,
   "benchmark": 10561.78,
   "note": "garde"
  },
  {
   "t": "2026-12-18T17:40:34.124849+00:00",
   "portefeuille": 10307.1,
   "benchmark": 10533.78
  },
  {
   "t": "2026-12-18T17:55:53.597068+00:00",
   "portefeuille": 10289.71,
   "benchmark": 10517.75,
   "note": "garde"
  },
  {
   "t": "2026-12-18T18:11:06.360364+00:00",
   "portefeuille": 10305.53,
   "benchmark": 10526.96,
   "note": "garde"
  },
  {
   "t": "2026-12-18T18:26:02.002303+00:00",
   "portefeuille": 10294.19,
   "benchmark": 10531.46,
   "note": "garde"
  },
  {
   "t": "2026-12-18T18:41:06.603887+00:00",
   "portefeuille": 10295.19,
   "benchmark": 10530.01,
   "note": "garde"
  },
  {
   "t": "2026-12-18T18:51:25.065809+00:00",
   "portefeuille": 10299.16,
   "benchmark": 10536.83,
   "note": "garde"
  },
  {
   "t": "2026-12-18T19:11:02.048745+00:00",
   "portefeuille": 10301.46,
   "benchmark": 10534.29,
   "note": "garde"
  },
  {
   "t": "2026-12-18T19:25:51.350849+00:00",
   "portefeuille": 10289.22,
   "benchmark": 10529.5,
   "note": "garde"
  },
  {
   "t": "2026-12-18T19:38:54.998876+00:00",
   "portefeuille": 10286.03,
   "benchmark": 10532.04,
   "note": "garde"
  },
  {
   "t": "2026-12-18T20:10:53.037197+00:00",
   "portefeuille": 10308.2,
   "benchmark": 10545.24,
   "note": "garde"
  },
  {
   "t": "2026-12-18T20:14:10.547784+00:00",
   "portefeuille": 10302.62,
   "benchmark": 10543.79,
   "note": "garde"
  },
  {
   "t": "2026-12-18T20:17:10.922679+00:00",
   "portefeuille": 10305.03,
   "benchmark": 10532.91
  },
  {
   "t": "2026-12-18T20:25:52.820878+00:00",
   "portefeuille": 10301.78,
   "benchmark": 10533.78,
   "note": "garde"
  },
  {
   "t": "2026-12-18T20:29:13.182356+00:00",
   "portefeuille": 10320.96,
   "benchmark": 10543.07,
   "note": "garde"
  },
  {
   "t": "2026-12-18T20:32:33.617263+00:00",
   "portefeuille": 10311.4,
   "benchmark": 10540.6,
   "note": "garde"
  },
  {
   "t": "2026-12-18T20:40:55.554554+00:00",
   "portefeuille": 10316.94,
   "benchmark": 10547.13,
   "note": "garde"
  },
  {
   "t": "2026-12-18T20:55:50.104170+00:00",
   "portefeuille": 10327.87,
   "benchmark": 10538.28,
   "note": "garde"
  },
  {
   "t": "2026-12-18T21:19:04.757334+00:00",
   "portefeuille": 10317.93,
   "benchmark": 10538.28,
   "note": "bilan du soir"
  },
  {
   "t": "2026-12-19T06:00:45.493290+00:00",
   "portefeuille": 10318.44,
   "benchmark": 10538.28
  },
  {
   "t": "2026-12-20T19:46:54.003839+00:00",
   "portefeuille": 10318.32,
   "benchmark": 10538.28
  },
  {
   "t": "2026-12-21T06:00:53.354790+00:00",
   "portefeuille": 10415.17,
   "benchmark": 10538.28
  },
  {
   "t": "2026-12-21T14:10:34.144630+00:00",
   "portefeuille": 10390.63,
   "benchmark": 10547.71
  },
  {
   "t": "2026-12-21T14:40:46.415535+00:00",
   "portefeuille": 10413.84,
   "benchmark": 10604.13,
   "note": "garde"
  },
  {
   "t": "2026-12-21T14:55:47.353575+00:00",
   "portefeuille": 10325.4,
   "benchmark": 10574.11
  },
  {
   "t": "2026-12-21T15:03:58.616749+00:00",
   "portefeuille": 10326.69,
   "benchmark": 10574.11,
   "note": "garde"
  },
  {
   "t": "2026-12-21T15:10:47.387676+00:00",
   "portefeuille": 10364.49,
   "benchmark": 10592.09
  },
  {
   "t": "2026-12-21T15:16:00.899636+00:00",
   "portefeuille": 10365.73,
   "benchmark": 10592.09,
   "note": "garde"
  },
  {
   "t": "2026-12-21T15:25:33.877762+00:00",
   "portefeuille": 10351.29,
   "benchmark": 10597.31,
   "note": "garde"
  },
  {
   "t": "2026-12-21T15:40:34.254363+00:00",
   "portefeuille": 10358.12,
   "benchmark": 10606.31,
   "note": "garde"
  },
  {
   "t": "2026-12-21T15:55:31.724779+00:00",
   "portefeuille": 10354.52,
   "benchmark": 10629.22,
   "note": "garde"
  },
  {
   "t": "2026-12-21T16:10:35.073492+00:00",
   "portefeuille": 10360.63,
   "benchmark": 10621.03,
   "note": "garde"
  },
  {
   "t": "2026-12-21T16:25:33.919134+00:00",
   "portefeuille": 10331.06,
   "benchmark": 10595.43,
   "note": "garde"
  },
  {
   "t": "2026-12-21T16:40:36.674649+00:00",
   "portefeuille": 10312.12,
   "benchmark": 10594.7,
   "note": "garde"
  },
  {
   "t": "2026-12-21T16:55:33.019912+00:00",
   "portefeuille": 10308.49,
   "benchmark": 10575.99,
   "note": "garde"
  },
  {
   "t": "2026-12-21T17:10:30.044077+00:00",
   "portefeuille": 10305.67,
   "benchmark": 10571.93,
   "note": "garde"
  },
  {
   "t": "2026-12-21T17:25:34.984800+00:00",
   "portefeuille": 10304.49,
   "benchmark": 10574.83,
   "note": "garde"
  },
  {
   "t": "2026-12-21T17:33:46.209954+00:00",
   "portefeuille": 10339.94,
   "benchmark": 10591.22
  },
  {
   "t": "2026-12-21T17:40:34.257356+00:00",
   "portefeuille": 10350.57,
   "benchmark": 10602.1,
   "note": "garde"
  },
  {
   "t": "2026-12-21T17:55:32.479688+00:00",
   "portefeuille": 10343.19,
   "benchmark": 10600.79,
   "note": "garde"
  },
  {
   "t": "2026-12-21T18:10:50.041690+00:00",
   "portefeuille": 10325.49,
   "benchmark": 10594.34,
   "note": "garde"
  },
  {
   "t": "2026-12-21T18:25:31.102094+00:00",
   "portefeuille": 10330.67,
   "benchmark": 10597.31,
   "note": "garde"
  },
  {
   "t": "2026-12-21T18:40:37.218339+00:00",
   "portefeuille": 10319.3,
   "benchmark": 10592.6,
   "note": "garde"
  },
  {
   "t": "2026-12-21T18:55:33.732471+00:00",
   "portefeuille": 10315.7,
   "benchmark": 10598.33,
   "note": "garde"
  },
  {
   "t": "2026-12-21T19:10:36.105695+00:00",
   "portefeuille": 10317.31,
   "benchmark": 10591.8,
   "note": "garde"
  },
  {
   "t": "2026-12-21T19:25:32.344117+00:00",
   "portefeuille": 10314.66,
   "benchmark": 10592.96,
   "note": "garde"
  },
  {
   "t": "2026-12-21T19:40:35.515141+00:00",
   "portefeuille": 10311.65,
   "benchmark": 10592.6,
   "note": "garde"
  },
  {
   "t": "2026-12-21T19:55:28.412717+00:00",
   "portefeuille": 10317.42,
   "benchmark": 10595.43,
   "note": "garde"
  },
  {
   "t": "2026-12-21T20:10:33.127708+00:00",
   "portefeuille": 10321.61,
   "benchmark": 10603.48,
   "note": "garde"
  },
  {
   "t": "2026-12-21T20:25:31.824972+00:00",
   "portefeuille": 10330.81,
   "benchmark": 10604.57
  },
  {
   "t": "2026-12-21T20:40:35.867476+00:00",
   "portefeuille": 10323.89,
   "benchmark": 10606.89,
   "note": "garde"
  },
  {
   "t": "2026-12-21T20:47:40.541736+00:00",
   "portefeuille": 10325.42,
   "benchmark": 10609.35,
   "note": "garde"
  },
  {
   "t": "2026-12-21T20:55:31.519276+00:00",
   "portefeuille": 10322.3,
   "benchmark": 10616.17,
   "note": "garde"
  },
  {
   "t": "2026-12-22T05:09:07.863832+00:00",
   "portefeuille": 10309.38,
   "benchmark": 10616.17
  },
  {
   "t": "2026-12-22T14:10:50.386236+00:00",
   "portefeuille": 10278.79,
   "benchmark": 10616.61
  },
  {
   "t": "2026-12-22T14:41:09.377195+00:00",
   "portefeuille": 10276.55,
   "benchmark": 10547.71,
   "note": "garde"
  },
  {
   "t": "2026-12-22T14:55:43.404446+00:00",
   "portefeuille": 10273.28,
   "benchmark": 10540.6,
   "note": "garde"
  },
  {
   "t": "2026-12-22T15:10:51.329105+00:00",
   "portefeuille": 10332.69,
   "benchmark": 10548.5
  },
  {
   "t": "2026-12-22T15:15:34.123896+00:00",
   "portefeuille": 10332.8,
   "benchmark": 10548.5,
   "note": "garde"
  },
  {
   "t": "2026-12-22T15:18:47.710866+00:00",
   "portefeuille": 10345.05,
   "benchmark": 10565.26,
   "note": "garde"
  },
  {
   "t": "2026-12-22T15:22:01.924461+00:00",
   "portefeuille": 10346.81,
   "benchmark": 10567.36,
   "note": "garde"
  },
  {
   "t": "2026-12-22T15:25:20.350111+00:00",
   "portefeuille": 10339.16,
   "benchmark": 10566.49,
   "note": "garde"
  },
  {
   "t": "2026-12-22T15:26:00.368558+00:00",
   "portefeuille": 10339.17,
   "benchmark": 10563.52,
   "note": "garde"
  },
  {
   "t": "2026-12-22T15:40:49.671241+00:00",
   "portefeuille": 10315.77,
   "benchmark": 10556.99,
   "note": "garde"
  },
  {
   "t": "2026-12-22T15:55:54.140513+00:00",
   "portefeuille": 10287.22,
   "benchmark": 10550.61,
   "note": "garde"
  },
  {
   "t": "2026-12-22T15:59:15.043896+00:00",
   "portefeuille": 10284.04,
   "benchmark": 10546.62,
   "note": "garde"
  },
  {
   "t": "2026-12-22T16:02:35.817843+00:00",
   "portefeuille": 10284.59,
   "benchmark": 10549.3,
   "note": "garde"
  },
  {
   "t": "2026-12-22T16:10:47.465421+00:00",
   "portefeuille": 10275.37,
   "benchmark": 10544.3,
   "note": "garde"
  },
  {
   "t": "2026-12-22T16:25:50.152619+00:00",
   "portefeuille": 10273.1,
   "benchmark": 10529.0,
   "note": "garde"
  },
  {
   "t": "2026-12-22T16:40:49.545355+00:00",
   "portefeuille": 10274.99,
   "benchmark": 10545.1,
   "note": "garde"
  },
  {
   "t": "2026-12-22T16:44:03.999958+00:00",
   "portefeuille": 10271.03,
   "benchmark": 10543.5,
   "note": "garde"
  },
  {
   "t": "2026-12-22T16:47:18.955288+00:00",
   "portefeuille": 10266.99,
   "benchmark": 10541.47,
   "note": "garde"
  },
  {
   "t": "2026-12-22T16:55:49.026695+00:00",
   "portefeuille": 10259.41,
   "benchmark": 10543.72,
   "note": "garde"
  },
  {
   "t": "2026-12-22T17:10:39.547935+00:00",
   "portefeuille": 10250.54,
   "benchmark": 10526.24,
   "note": "garde"
  },
  {
   "t": "2026-12-22T17:25:43.780294+00:00",
   "portefeuille": 10248.6,
   "benchmark": 10516.09,
   "note": "garde"
  },
  {
   "t": "2026-12-22T17:40:31.055937+00:00",
   "portefeuille": 10251.23,
   "benchmark": 10523.19
  },
  {
   "t": "2026-12-22T17:55:41.043440+00:00",
   "portefeuille": 10256.46,
   "benchmark": 10530.08,
   "note": "garde"
  },
  {
   "t": "2026-12-22T17:58:50.733100+00:00",
   "portefeuille": 10255.59,
   "benchmark": 10527.62,
   "note": "garde"
  },
  {
   "t": "2026-12-22T18:02:03.074807+00:00",
   "portefeuille": 10255.54,
   "benchmark": 10531.32,
   "note": "garde"
  },
  {
   "t": "2026-12-22T18:10:49.562466+00:00",
   "portefeuille": 10252.57,
   "benchmark": 10534.58,
   "note": "garde"
  },
  {
   "t": "2026-12-22T18:25:46.605030+00:00",
   "portefeuille": 10254.49,
   "benchmark": 10541.03,
   "note": "garde"
  },
  {
   "t": "2026-12-22T18:40:44.578246+00:00",
   "portefeuille": 10258.17,
   "benchmark": 10556.05,
   "note": "garde"
  },
  {
   "t": "2026-12-22T18:43:52.456854+00:00",
   "portefeuille": 10260.13,
   "benchmark": 10562.14,
   "note": "garde"
  },
  {
   "t": "2026-12-22T18:46:58.725446+00:00",
   "portefeuille": 10262.1,
   "benchmark": 10563.37,
   "note": "garde"
  },
  {
   "t": "2026-12-22T18:55:51.766082+00:00",
   "portefeuille": 10261.11,
   "benchmark": 10563.01,
   "note": "garde"
  },
  {
   "t": "2026-12-22T19:10:44.067903+00:00",
   "portefeuille": 10263.41,
   "benchmark": 10555.97,
   "note": "garde"
  },
  {
   "t": "2026-12-22T19:25:39.618196+00:00",
   "portefeuille": 10260.3,
   "benchmark": 10550.17,
   "note": "garde"
  },
  {
   "t": "2026-12-22T19:40:40.802474+00:00",
   "portefeuille": 10261.09,
   "benchmark": 10553.36,
   "note": "garde"
  },
  {
   "t": "2026-12-22T19:55:51.439412+00:00",
   "portefeuille": 10263.68,
   "benchmark": 10548.0,
   "note": "garde"
  },
  {
   "t": "2026-12-22T20:10:46.109353+00:00",
   "portefeuille": 10259.47,
   "benchmark": 10545.97,
   "note": "garde"
  },
  {
   "t": "2026-12-22T20:24:29.587900+00:00",
   "portefeuille": 10264.16,
   "benchmark": 10553.44
  },
  {
   "t": "2026-12-22T20:30:08.690946+00:00",
   "portefeuille": 10266.1,
   "benchmark": 10555.1,
   "note": "garde"
  },
  {
   "t": "2026-12-22T20:40:42.770869+00:00",
   "portefeuille": 10266.15,
   "benchmark": 10555.76,
   "note": "garde"
  },
  {
   "t": "2026-12-22T20:55:44.156853+00:00",
   "portefeuille": 10266.02,
   "benchmark": 10571.2,
   "note": "garde"
  },
  {
   "t": "2026-12-22T21:16:10.370127+00:00",
   "portefeuille": 10269.82,
   "benchmark": 10571.2,
   "note": "bilan du soir"
  },
  {
   "t": "2026-12-23T14:10:37.300733+00:00",
   "portefeuille": 10266.55,
   "benchmark": 10572.37
  },
  {
   "t": "2026-12-23T14:41:09.336618+00:00",
   "portefeuille": 10272.51,
   "benchmark": 10594.99,
   "note": "garde"
  },
  {
   "t": "2026-12-23T14:55:52.661694+00:00",
   "portefeuille": 10271.92,
   "benchmark": 10595.14,
   "note": "garde"
  },
  {
   "t": "2026-12-23T15:10:56.067422+00:00",
   "portefeuille": 10270.91,
   "benchmark": 10592.09,
   "note": "garde"
  },
  {
   "t": "2026-12-23T15:25:53.135937+00:00",
   "portefeuille": 10263.5,
   "benchmark": 10570.04,
   "note": "garde"
  },
  {
   "t": "2026-12-23T15:40:52.352222+00:00",
   "portefeuille": 10269.08,
   "benchmark": 10574.4,
   "note": "garde"
  },
  {
   "t": "2026-12-23T15:56:03.962721+00:00",
   "portefeuille": 10268.77,
   "benchmark": 10574.98,
   "note": "garde"
  },
  {
   "t": "2026-12-23T16:11:01.491981+00:00",
   "portefeuille": 10265.42,
   "benchmark": 10577.3,
   "note": "garde"
  },
  {
   "t": "2026-12-23T16:25:56.255645+00:00",
   "portefeuille": 10269.87,
   "benchmark": 10580.49,
   "note": "garde"
  },
  {
   "t": "2026-12-23T16:40:57.901862+00:00",
   "portefeuille": 10267.98,
   "benchmark": 10586.43,
   "note": "garde"
  },
  {
   "t": "2026-12-23T16:56:01.157318+00:00",
   "portefeuille": 10269.36,
   "benchmark": 10583.53,
   "note": "garde"
  },
  {
   "t": "2026-12-23T17:11:04.197734+00:00",
   "portefeuille": 10269.97,
   "benchmark": 10591.22,
   "note": "garde"
  },
  {
   "t": "2026-12-23T17:25:50.564200+00:00",
   "portefeuille": 10273.35,
   "benchmark": 10597.46,
   "note": "garde"
  },
  {
   "t": "2026-12-23T17:31:43.622916+00:00",
   "portefeuille": 10273.85,
   "benchmark": 10597.02
  },
  {
   "t": "2026-12-23T17:41:03.415965+00:00",
   "portefeuille": 10277.9,
   "benchmark": 10605.44,
   "note": "garde"
  },
  {
   "t": "2026-12-23T17:55:55.607818+00:00",
   "portefeuille": 10279.0,
   "benchmark": 10608.19,
   "note": "garde"
  },
  {
   "t": "2026-12-23T18:11:07.231888+00:00",
   "portefeuille": 10276.13,
   "benchmark": 10613.34,
   "note": "garde"
  },
  {
   "t": "2026-12-23T18:25:53.367279+00:00",
   "portefeuille": 10278.77,
   "benchmark": 10619.51,
   "note": "garde"
  },
  {
   "t": "2026-12-23T18:41:01.934862+00:00",
   "portefeuille": 10283.13,
   "benchmark": 10626.18,
   "note": "garde"
  },
  {
   "t": "2026-12-23T18:55:54.294549+00:00",
   "portefeuille": 10284.58,
   "benchmark": 10629.22,
   "note": "garde"
  },
  {
   "t": "2026-12-23T19:11:11.655651+00:00",
   "portefeuille": 10286.42,
   "benchmark": 10628.93,
   "note": "garde"
  },
  {
   "t": "2026-12-23T19:25:50.378834+00:00",
   "portefeuille": 10283.02,
   "benchmark": 10624.0,
   "note": "garde"
  },
  {
   "t": "2026-12-23T19:40:59.950872+00:00",
   "portefeuille": 10286.79,
   "benchmark": 10630.68,
   "note": "garde"
  },
  {
   "t": "2026-12-23T19:55:59.328364+00:00",
   "portefeuille": 10290.78,
   "benchmark": 10629.08,
   "note": "garde"
  },
  {
   "t": "2026-12-23T20:10:52.303791+00:00",
   "portefeuille": 10287.92,
   "benchmark": 10631.18,
   "note": "garde"
  },
  {
   "t": "2026-12-23T20:25:33.061479+00:00",
   "portefeuille": 10294.7,
   "benchmark": 10630.68
  },
  {
   "t": "2026-12-23T20:33:16.481566+00:00",
   "portefeuille": 10295.18,
   "benchmark": 10631.47,
   "note": "garde"
  },
  {
   "t": "2026-12-23T20:41:05.375193+00:00",
   "portefeuille": 10296.54,
   "benchmark": 10635.97,
   "note": "garde"
  },
  {
   "t": "2026-12-23T20:55:51.776911+00:00",
   "portefeuille": 10301.58,
   "benchmark": 10648.37,
   "note": "garde"
  },
  {
   "t": "2026-12-24T08:00:51.440325+00:00",
   "portefeuille": 10314.34,
   "benchmark": 10648.37
  },
  {
   "t": "2026-12-24T14:10:33.726320+00:00",
   "portefeuille": 10314.25,
   "benchmark": 10653.59
  },
  {
   "t": "2026-12-24T14:40:42.587602+00:00",
   "portefeuille": 10317.64,
   "benchmark": 10710.45,
   "note": "garde"
  },
  {
   "t": "2026-12-24T14:55:40.150954+00:00",
   "portefeuille": 10313.7,
   "benchmark": 10711.18,
   "note": "garde"
  },
  {
   "t": "2026-12-24T15:10:42.833003+00:00",
   "portefeuille": 10320.54,
   "benchmark": 10724.52,
   "note": "garde"
  },
  {
   "t": "2026-12-24T15:25:43.548445+00:00",
   "portefeuille": 10317.34,
   "benchmark": 10725.25,
   "note": "garde"
  },
  {
   "t": "2026-12-24T15:40:47.974173+00:00",
   "portefeuille": 10318.03,
   "benchmark": 10729.6,
   "note": "garde"
  },
  {
   "t": "2026-12-24T15:55:42.076643+00:00",
   "portefeuille": 10321.27,
   "benchmark": 10732.5,
   "note": "garde"
  },
  {
   "t": "2026-12-24T16:10:47.485085+00:00",
   "portefeuille": 10328.45,
   "benchmark": 10731.7,
   "note": "garde"
  },
  {
   "t": "2026-12-24T16:25:49.344937+00:00",
   "portefeuille": 10323.45,
   "benchmark": 10738.52,
   "note": "garde"
  },
  {
   "t": "2026-12-24T16:40:40.709830+00:00",
   "portefeuille": 10321.81,
   "benchmark": 10723.51,
   "note": "garde"
  },
  {
   "t": "2026-12-24T16:55:48.811858+00:00",
   "portefeuille": 10321.7,
   "benchmark": 10727.71,
   "note": "garde"
  },
  {
   "t": "2026-12-24T17:10:51.731627+00:00",
   "portefeuille": 10322.3,
   "benchmark": 10736.92,
   "note": "garde"
  },
  {
   "t": "2026-12-24T17:25:35.035816+00:00",
   "portefeuille": 10326.24,
   "benchmark": 10732.21
  },
  {
   "t": "2026-12-24T17:35:59.572918+00:00",
   "portefeuille": 10326.43,
   "benchmark": 10730.83,
   "note": "garde"
  },
  {
   "t": "2026-12-24T17:55:39.682464+00:00",
   "portefeuille": 10320.99,
   "benchmark": 10723.0,
   "note": "garde"
  },
  {
   "t": "2026-12-25T12:00:49.402424+00:00",
   "portefeuille": 10323.22,
   "benchmark": 10723.0
  },
  {
   "t": "2026-12-25T13:24:11.630879+00:00",
   "portefeuille": 10318.39,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T14:10:36.370622+00:00",
   "portefeuille": 10319.92,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T14:25:30.477801+00:00",
   "portefeuille": 10318.85,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T14:40:34.682808+00:00",
   "portefeuille": 10317.94,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T14:55:32.270629+00:00",
   "portefeuille": 10318.32,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T15:10:34.735838+00:00",
   "portefeuille": 10317.02,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T15:25:31.197568+00:00",
   "portefeuille": 10316.75,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T15:40:35.862754+00:00",
   "portefeuille": 10316.62,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T15:55:29.529443+00:00",
   "portefeuille": 10317.19,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T16:10:46.020628+00:00",
   "portefeuille": 10317.25,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T16:25:35.555051+00:00",
   "portefeuille": 10317.59,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T16:40:31.801787+00:00",
   "portefeuille": 10317.45,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T16:55:30.324772+00:00",
   "portefeuille": 10317.75,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T17:10:33.565840+00:00",
   "portefeuille": 10318.23,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T17:25:33.573655+00:00",
   "portefeuille": 10317.85,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T17:40:31.666607+00:00",
   "portefeuille": 10317.27,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T17:55:34.123246+00:00",
   "portefeuille": 10316.9,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T18:14:06.951805+00:00",
   "portefeuille": 10317.51,
   "benchmark": 10723.0,
   "note": "bilan du soir"
  },
  {
   "t": "2026-12-25T18:25:30.649850+00:00",
   "portefeuille": 10318.13,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T18:40:32.528829+00:00",
   "portefeuille": 10318.13,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T18:55:31.933568+00:00",
   "portefeuille": 10317.88,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T19:10:38.270983+00:00",
   "portefeuille": 10317.91,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T19:25:30.349543+00:00",
   "portefeuille": 10317.31,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T19:40:34.668951+00:00",
   "portefeuille": 10317.31,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T19:46:56.217398+00:00",
   "portefeuille": 10317.74,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T19:55:33.077852+00:00",
   "portefeuille": 10317.84,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T20:06:41.492639+00:00",
   "portefeuille": 10317.92,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T20:10:37.779433+00:00",
   "portefeuille": 10317.92,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T20:25:33.658740+00:00",
   "portefeuille": 10316.94,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T20:29:26.291721+00:00",
   "portefeuille": 10316.94,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T20:40:32.346319+00:00",
   "portefeuille": 10317.02,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T20:55:37.071857+00:00",
   "portefeuille": 10317.32,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T21:10:37.608687+00:00",
   "portefeuille": 10317.83,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T21:25:32.166895+00:00",
   "portefeuille": 10318.06,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T21:40:36.220585+00:00",
   "portefeuille": 10320.89,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T21:55:31.294957+00:00",
   "portefeuille": 10319.13,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T22:00:32.629353+00:00",
   "portefeuille": 10319.84,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T22:10:32.864673+00:00",
   "portefeuille": 10322.16,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T22:25:30.837287+00:00",
   "portefeuille": 10321.79,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T22:40:30.254006+00:00",
   "portefeuille": 10320.47,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T22:55:40.926379+00:00",
   "portefeuille": 10319.43,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T23:51:23.006655+00:00",
   "portefeuille": 10320.76,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-25T23:57:49.614838+00:00",
   "portefeuille": 10320.83,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-26T06:01:03.292413+00:00",
   "portefeuille": 10315.14,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-26T08:00:49.451650+00:00",
   "portefeuille": 10316.56,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-26T10:00:57.329475+00:00",
   "portefeuille": 10313.97,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-26T12:00:47.155971+00:00",
   "portefeuille": 10316.58,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-26T12:23:04.028837+00:00",
   "portefeuille": 10316.42,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-26T14:00:59.272830+00:00",
   "portefeuille": 10317.56,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-26T16:00:48.150131+00:00",
   "portefeuille": 10317.24,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-26T18:00:47.505709+00:00",
   "portefeuille": 10317.33,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-26T18:37:44.877258+00:00",
   "portefeuille": 10318.96,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-26T20:00:54.158642+00:00",
   "portefeuille": 10318.16,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-26T22:00:55.761943+00:00",
   "portefeuille": 10316.4,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-26T23:23:02.681923+00:00",
   "portefeuille": 10316.83,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-27T06:00:58.343704+00:00",
   "portefeuille": 10316.46,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-27T08:00:42.253786+00:00",
   "portefeuille": 10318.49,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-27T10:00:48.790047+00:00",
   "portefeuille": 10319.2,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-27T12:00:47.658959+00:00",
   "portefeuille": 10321.18,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-27T12:37:57.540427+00:00",
   "portefeuille": 10319.48,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-27T14:00:56.420810+00:00",
   "portefeuille": 10318.67,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-27T16:00:46.180041+00:00",
   "portefeuille": 10320.72,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-27T18:00:56.038704+00:00",
   "portefeuille": 10322.71,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-27T18:42:10.941865+00:00",
   "portefeuille": 10321.97,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-27T20:00:50.968372+00:00",
   "portefeuille": 10321.84,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-27T22:00:46.718820+00:00",
   "portefeuille": 10319.06,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-27T23:27:51.201076+00:00",
   "portefeuille": 10315.22,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-28T06:00:52.468722+00:00",
   "portefeuille": 10272.38,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-28T08:00:48.578500+00:00",
   "portefeuille": 10263.56,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-28T10:00:47.964930+00:00",
   "portefeuille": 10267.31,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-28T12:00:58.606705+00:00",
   "portefeuille": 10264.47,
   "benchmark": 10723.0,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-28T14:10:34.555487+00:00",
   "portefeuille": 10271.39,
   "benchmark": 10687.82
  },
  {
   "t": "2026-12-28T14:25:31.869716+00:00",
   "portefeuille": 10269.61,
   "benchmark": 10687.82,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-28T14:41:08.095134+00:00",
   "portefeuille": 10270.03,
   "benchmark": 10664.76,
   "note": "garde"
  },
  {
   "t": "2026-12-28T14:56:03.744140+00:00",
   "portefeuille": 10272.03,
   "benchmark": 10674.92,
   "note": "garde"
  },
  {
   "t": "2026-12-28T15:10:59.652409+00:00",
   "portefeuille": 10276.84,
   "benchmark": 10686.08,
   "note": "garde"
  },
  {
   "t": "2026-12-28T15:25:59.063940+00:00",
   "portefeuille": 10278.93,
   "benchmark": 10692.39,
   "note": "garde"
  },
  {
   "t": "2026-12-28T15:40:58.666195+00:00",
   "portefeuille": 10280.03,
   "benchmark": 10687.46,
   "note": "garde"
  },
  {
   "t": "2026-12-28T15:55:35.917703+00:00",
   "portefeuille": 10276.64,
   "benchmark": 10676.29
  },
  {
   "t": "2026-12-28T16:01:20.713744+00:00",
   "portefeuille": 10276.83,
   "benchmark": 10676.29,
   "note": "garde"
  },
  {
   "t": "2026-12-28T16:10:43.344085+00:00",
   "portefeuille": 10275.2,
   "benchmark": 10674.41,
   "note": "garde"
  },
  {
   "t": "2026-12-28T16:25:45.174620+00:00",
   "portefeuille": 10273.92,
   "benchmark": 10678.25,
   "note": "garde"
  },
  {
   "t": "2026-12-28T16:40:46.154832+00:00",
   "portefeuille": 10273.73,
   "benchmark": 10682.68,
   "note": "garde"
  },
  {
   "t": "2026-12-28T16:55:51.888296+00:00",
   "portefeuille": 10278.54,
   "benchmark": 10693.7,
   "note": "garde"
  },
  {
   "t": "2026-12-28T17:10:47.886638+00:00",
   "portefeuille": 10278.22,
   "benchmark": 10691.38,
   "note": "garde"
  },
  {
   "t": "2026-12-28T17:25:43.032244+00:00",
   "portefeuille": 10279.4,
   "benchmark": 10697.25,
   "note": "garde"
  },
  {
   "t": "2026-12-28T17:37:05.615401+00:00",
   "portefeuille": 10277.76,
   "benchmark": 10695.37
  },
  {
   "t": "2026-12-28T17:41:48.242372+00:00",
   "portefeuille": 10277.0,
   "benchmark": 10694.28,
   "note": "garde"
  },
  {
   "t": "2026-12-28T17:55:43.702563+00:00",
   "portefeuille": 10277.53,
   "benchmark": 10693.77,
   "note": "garde"
  },
  {
   "t": "2026-12-28T18:10:47.341198+00:00",
   "portefeuille": 10275.86,
   "benchmark": 10691.45,
   "note": "garde"
  },
  {
   "t": "2026-12-28T18:25:42.824837+00:00",
   "portefeuille": 10278.81,
   "benchmark": 10696.53,
   "note": "garde"
  },
  {
   "t": "2026-12-28T18:40:42.663375+00:00",
   "portefeuille": 10280.41,
   "benchmark": 10708.13,
   "note": "garde"
  },
  {
   "t": "2026-12-28T18:55:46.309949+00:00",
   "portefeuille": 10279.54,
   "benchmark": 10708.13,
   "note": "garde"
  },
  {
   "t": "2026-12-28T19:10:47.456689+00:00",
   "portefeuille": 10280.16,
   "benchmark": 10701.97,
   "note": "garde"
  },
  {
   "t": "2026-12-28T19:25:46.399124+00:00",
   "portefeuille": 10284.49,
   "benchmark": 10715.96,
   "note": "garde"
  },
  {
   "t": "2026-12-28T19:40:52.146433+00:00",
   "portefeuille": 10284.57,
   "benchmark": 10717.85,
   "note": "garde"
  },
  {
   "t": "2026-12-28T19:55:44.068481+00:00",
   "portefeuille": 10283.25,
   "benchmark": 10711.18,
   "note": "garde"
  },
  {
   "t": "2026-12-28T20:10:45.027221+00:00",
   "portefeuille": 10284.52,
   "benchmark": 10713.14,
   "note": "garde"
  },
  {
   "t": "2026-12-28T20:17:32.370269+00:00",
   "portefeuille": 10285.93,
   "benchmark": 10717.41
  },
  {
   "t": "2026-12-28T20:25:39.689706+00:00",
   "portefeuille": 10286.57,
   "benchmark": 10719.08,
   "note": "garde"
  },
  {
   "t": "2026-12-28T20:40:41.733239+00:00",
   "portefeuille": 10285.16,
   "benchmark": 10716.04,
   "note": "garde"
  },
  {
   "t": "2026-12-28T20:48:02.614398+00:00",
   "portefeuille": 10282.76,
   "benchmark": 10707.12,
   "note": "garde"
  },
  {
   "t": "2026-12-28T20:55:47.753587+00:00",
   "portefeuille": 10283.86,
   "benchmark": 10711.54,
   "note": "garde"
  },
  {
   "t": "2026-12-28T21:55:28.320149+00:00",
   "portefeuille": 10287.13,
   "benchmark": 10711.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-28T22:10:40.515327+00:00",
   "portefeuille": 10286.9,
   "benchmark": 10711.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-28T22:25:33.321603+00:00",
   "portefeuille": 10286.8,
   "benchmark": 10711.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-28T22:40:34.859746+00:00",
   "portefeuille": 10285.76,
   "benchmark": 10711.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-28T22:55:32.343607+00:00",
   "portefeuille": 10286.66,
   "benchmark": 10711.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-28T23:47:37.918228+00:00",
   "portefeuille": 10291.86,
   "benchmark": 10711.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-28T23:57:13.173525+00:00",
   "portefeuille": 10288.89,
   "benchmark": 10711.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T05:35:55.905323+00:00",
   "portefeuille": 10290.34,
   "benchmark": 10711.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T06:00:45.644739+00:00",
   "portefeuille": 10291.7,
   "benchmark": 10711.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T08:00:47.053494+00:00",
   "portefeuille": 10288.57,
   "benchmark": 10711.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T10:00:57.425668+00:00",
   "portefeuille": 10280.5,
   "benchmark": 10711.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T12:00:48.803701+00:00",
   "portefeuille": 10273.61,
   "benchmark": 10711.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T14:10:36.196327+00:00",
   "portefeuille": 10279.99,
   "benchmark": 10715.24
  },
  {
   "t": "2026-12-29T14:25:35.612535+00:00",
   "portefeuille": 10276.53,
   "benchmark": 10715.24,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T14:40:43.894167+00:00",
   "portefeuille": 10275.64,
   "benchmark": 10711.47,
   "note": "garde"
  },
  {
   "t": "2026-12-29T14:56:02.927640+00:00",
   "portefeuille": 10275.2,
   "benchmark": 10703.49,
   "note": "garde"
  },
  {
   "t": "2026-12-29T15:10:54.815268+00:00",
   "portefeuille": 10271.57,
   "benchmark": 10697.69,
   "note": "garde"
  },
  {
   "t": "2026-12-29T15:25:48.663874+00:00",
   "portefeuille": 10264.53,
   "benchmark": 10690.58,
   "note": "garde"
  },
  {
   "t": "2026-12-29T15:40:56.217999+00:00",
   "portefeuille": 10265.89,
   "benchmark": 10694.79,
   "note": "garde"
  },
  {
   "t": "2026-12-29T15:55:55.970526+00:00",
   "portefeuille": 10263.44,
   "benchmark": 10682.24,
   "note": "garde"
  },
  {
   "t": "2026-12-29T16:12:03.240325+00:00",
   "portefeuille": 10262.39,
   "benchmark": 10680.79,
   "note": "garde"
  },
  {
   "t": "2026-12-29T16:25:48.181523+00:00",
   "portefeuille": 10263.13,
   "benchmark": 10684.2,
   "note": "garde"
  },
  {
   "t": "2026-12-29T16:40:46.085317+00:00",
   "portefeuille": 10261.31,
   "benchmark": 10681.44,
   "note": "garde"
  },
  {
   "t": "2026-12-29T16:55:54.174906+00:00",
   "portefeuille": 10260.81,
   "benchmark": 10684.34,
   "note": "garde"
  },
  {
   "t": "2026-12-29T17:10:59.122510+00:00",
   "portefeuille": 10258.78,
   "benchmark": 10673.25,
   "note": "garde"
  },
  {
   "t": "2026-12-29T17:25:58.474189+00:00",
   "portefeuille": 10261.57,
   "benchmark": 10679.7,
   "note": "garde"
  },
  {
   "t": "2026-12-29T17:31:02.453770+00:00",
   "portefeuille": 10257.7,
   "benchmark": 10672.3
  },
  {
   "t": "2026-12-29T17:40:59.734464+00:00",
   "portefeuille": 10256.71,
   "benchmark": 10673.03,
   "note": "garde"
  },
  {
   "t": "2026-12-29T17:55:52.569026+00:00",
   "portefeuille": 10257.25,
   "benchmark": 10677.96,
   "note": "garde"
  },
  {
   "t": "2026-12-29T18:10:57.636803+00:00",
   "portefeuille": 10255.65,
   "benchmark": 10674.99,
   "note": "garde"
  },
  {
   "t": "2026-12-29T18:25:57.549861+00:00",
   "portefeuille": 10253.31,
   "benchmark": 10669.26,
   "note": "garde"
  },
  {
   "t": "2026-12-29T18:40:50.299580+00:00",
   "portefeuille": 10251.43,
   "benchmark": 10660.12,
   "note": "garde"
  },
  {
   "t": "2026-12-29T18:55:48.967181+00:00",
   "portefeuille": 10251.72,
   "benchmark": 10665.85,
   "note": "garde"
  },
  {
   "t": "2026-12-29T19:11:09.978358+00:00",
   "portefeuille": 10252.35,
   "benchmark": 10667.74,
   "note": "garde"
  },
  {
   "t": "2026-12-29T19:25:53.288116+00:00",
   "portefeuille": 10249.8,
   "benchmark": 10664.76,
   "note": "garde"
  },
  {
   "t": "2026-12-29T19:40:48.653937+00:00",
   "portefeuille": 10249.93,
   "benchmark": 10666.86,
   "note": "garde"
  },
  {
   "t": "2026-12-29T19:55:52.378740+00:00",
   "portefeuille": 10252.25,
   "benchmark": 10673.32,
   "note": "garde"
  },
  {
   "t": "2026-12-29T20:10:57.511787+00:00",
   "portefeuille": 10253.75,
   "benchmark": 10676.66,
   "note": "garde"
  }
 ],
 "benchmark_prix_initial": 689.42,
 "cycles": [
  {
   "id": "2026-12-16_1421",
   "t": "2026-12-16T14:21:21.863751+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10000.0
  },
  {
   "id": "2026-12-16_1644",
   "t": "2026-12-16T16:44:10.283798+00:00",
   "president": "gpt",
   "n_executes": 2,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 9994.62
  },
  {
   "id": "2026-12-16_1855",
   "t": "2026-12-16T18:55:20.961337+00:00",
   "president": "claude",
   "n_executes": 3,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10053.15
  },
  {
   "id": "2026-12-16_2018",
   "t": "2026-12-16T20:18:12.982742+00:00",
   "president": "gpt",
   "n_executes": 1,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10060.37
  },
  {
   "id": "2026-12-17_1410",
   "t": "2026-12-17T14:10:35.081524+00:00",
   "president": "claude",
   "n_executes": 2,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10109.14
  },
  {
   "id": "2026-12-17_1458",
   "t": "2026-12-17T14:58:45.721780+00:00",
   "president": "gpt",
   "n_executes": 0,
   "n_rejetes": 1,
   "n_erreurs": 0,
   "equity": 10153.1
  },
  {
   "id": "2026-12-17_1733",
   "t": "2026-12-17T17:33:45.324953+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 1,
   "n_erreurs": 0,
   "equity": 10171.21
  },
  {
   "id": "2026-12-17_1832",
   "t": "2026-12-17T18:32:22.003388+00:00",
   "president": "gpt",
   "n_executes": 2,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10195.26
  },
  {
   "id": "2026-12-17_2016",
   "t": "2026-12-17T20:16:25.211385+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10201.76
  },
  {
   "id": "2026-12-18_1410",
   "t": "2026-12-18T14:10:37.289517+00:00",
   "president": "gpt",
   "n_executes": 1,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10191.69
  },
  {
   "id": "2026-12-18_1626",
   "t": "2026-12-18T16:26:04.440281+00:00",
   "president": "claude",
   "n_executes": 3,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10324.42
  },
  {
   "id": "2026-12-18_1740",
   "t": "2026-12-18T17:40:34.124849+00:00",
   "president": "gpt",
   "n_executes": 3,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10307.1
  },
  {
   "id": "2026-12-18_2017",
   "t": "2026-12-18T20:17:10.922679+00:00",
   "president": "claude",
   "n_executes": 2,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10305.03
  },
  {
   "id": "2026-12-19_0600",
   "t": "2026-12-19T06:00:45.493290+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10318.44
  },
  {
   "id": "2026-12-20_1946",
   "t": "2026-12-20T19:46:54.003839+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10318.32
  },
  {
   "id": "2026-12-21_0600",
   "t": "2026-12-21T06:00:53.354790+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10415.17
  },
  {
   "id": "2026-12-21_1410",
   "t": "2026-12-21T14:10:34.144630+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10390.63
  },
  {
   "id": "2026-12-21_1455",
   "t": "2026-12-21T14:55:47.353575+00:00",
   "president": "gpt",
   "n_executes": 2,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10325.4
  },
  {
   "id": "2026-12-21_1510",
   "t": "2026-12-21T15:10:47.387676+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 3,
   "n_erreurs": 4,
   "equity": 10364.49
  },
  {
   "id": "2026-12-21_1733",
   "t": "2026-12-21T17:33:46.209954+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 3,
   "equity": 10339.94
  },
  {
   "id": "2026-12-21_2025",
   "t": "2026-12-21T20:25:31.824972+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 4,
   "equity": 10330.81
  },
  {
   "id": "2026-12-22_0509",
   "t": "2026-12-22T05:09:07.863832+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10309.38
  },
  {
   "id": "2026-12-22_1410",
   "t": "2026-12-22T14:10:50.386236+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 3,
   "n_erreurs": 4,
   "equity": 10278.79
  },
  {
   "id": "2026-12-22_1510",
   "t": "2026-12-22T15:10:51.329105+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 1,
   "n_erreurs": 3,
   "equity": 10332.69
  },
  {
   "id": "2026-12-22_1740",
   "t": "2026-12-22T17:40:31.055937+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 1,
   "n_erreurs": 4,
   "equity": 10251.23
  },
  {
   "id": "2026-12-22_2024",
   "t": "2026-12-22T20:24:29.587900+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 1,
   "n_erreurs": 3,
   "equity": 10264.16
  },
  {
   "id": "2026-12-23_1410",
   "t": "2026-12-23T14:10:37.300733+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 1,
   "n_erreurs": 4,
   "equity": 10266.55
  },
  {
   "id": "2026-12-23_1731",
   "t": "2026-12-23T17:31:43.622916+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 3,
   "equity": 10273.85
  },
  {
   "id": "2026-12-23_2025",
   "t": "2026-12-23T20:25:33.061479+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 1,
   "n_erreurs": 4,
   "equity": 10294.7
  },
  {
   "id": "2026-12-24_0800",
   "t": "2026-12-24T08:00:51.440325+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10314.34
  },
  {
   "id": "2026-12-24_1410",
   "t": "2026-12-24T14:10:33.726320+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 4,
   "equity": 10314.25
  },
  {
   "id": "2026-12-24_1725",
   "t": "2026-12-24T17:25:35.035816+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 3,
   "equity": 10326.24
  },
  {
   "id": "2026-12-25_1200",
   "t": "2026-12-25T12:00:49.402424+00:00",
   "president": "claude",
   "n_executes": 1,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10323.22
  },
  {
   "id": "2026-12-28_1410",
   "t": "2026-12-28T14:10:34.555487+00:00",
   "president": "claude",
   "n_executes": 1,
   "n_rejetes": 3,
   "n_erreurs": 3,
   "equity": 10271.39
  },
  {
   "id": "2026-12-28_1555",
   "t": "2026-12-28T15:55:35.917703+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 4,
   "equity": 10276.64
  },
  {
   "id": "2026-12-28_1737",
   "t": "2026-12-28T17:37:05.615401+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 3,
   "equity": 10277.76
  },
  {
   "id": "2026-12-28_2017",
   "t": "2026-12-28T20:17:32.370269+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 4,
   "equity": 10285.93
  },
  {
   "id": "2026-12-29_1410",
   "t": "2026-12-29T14:10:36.196327+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 3,
   "equity": 10279.99
  },
  {
   "id": "2026-12-29_1731",
   "t": "2026-12-29T17:31:02.453770+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 3,
   "n_erreurs": 4,
   "equity": 10257.7
  }
 ],
 "incidents": [
  {
   "t": "2026-12-28T20:17:32.370269+00:00",
   "cycle": "2026-12-28_2017",
   "detail": "analyse GPT : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-28T20:17:32.370269+00:00",
   "cycle": "2026-12-28_2017",
   "detail": "risk manager : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-28T20:17:32.370269+00:00",
   "cycle": "2026-12-28_2017",
   "detail": "vérificateur : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-29T14:10:36.196327+00:00",
   "cycle": "2026-12-29_1410",
   "detail": "analyse GPT : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-29T14:10:36.196327+00:00",
   "cycle": "2026-12-29_1410",
   "detail": "risk manager : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-29T14:10:36.196327+00:00",
   "cycle": "2026-12-29_1410",
   "detail": "vérificateur : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-29T17:31:02.453770+00:00",
   "cycle": "2026-12-29_1731",
   "detail": "gestion des positions : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-29T17:31:02.453770+00:00",
   "cycle": "2026-12-29_1731",
   "detail": "analyse GPT : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-29T17:31:02.453770+00:00",
   "cycle": "2026-12-29_1731",
   "detail": "risk manager : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-29T17:31:02.453770+00:00",
   "cycle": "2026-12-29_1731",
   "detail": "vérificateur : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  }
 ],
 "lecons": [
  {
   "t": "2026-12-16T21:06:59.162979+00:00",
   "de": "claude",
   "lecon": "Les entrées de l'après-midi n'ont rien rapporté le 16/12 : les 12 titres de la sélection de 18h55 UTC déjà à 0,9 ATR ou plus sur la séance ont clôturé entre -1,81 % et +2,57 % du prix vu. HAE, achetée au plus haut à 131,98 $, finit à -0,76 % avec 10,5 % du portefeuille, alors qu'ALKS (catalyseur confirmé, entrée à midi NY) fait +3,73 % avec 7 %. La taille doit suivre la qualité du catalyseur, pas "
  },
  {
   "t": "2026-12-16T21:06:59.162994+00:00",
   "de": "claude",
   "lecon": "Pré-ouverture : le « SPY -1,14 % » lu à 14h21 UTC n'était pas vérifié et le marché a fini à +1,37 % ; 88 % de cash jusqu'au placement de 17h22 UTC ont coûté environ 0,6 point (10 041,57 $ contre 10 102,55 $). TSLA, achetée sur une news de la veille déjà en reflux (379 à 370 $), fait -0,35 % quand le SPY fait +0,6 %, sans aucun gain accessible après l'ouverture."
  },
  {
   "t": "2026-12-16T21:06:59.162997+00:00",
   "de": "claude",
   "lecon": "CBRS écartée au débat a fait +5,44 % (creux -0,58 %). L'argument « contexte puces IA dégradé » était contredit par les prix du jour (AMD +9,2 %, MU +7,7 %, MRVL +6,6 %) : vérifier le secteur dans les cours avant de l'invoquer. Ne pas généraliser pour autant : sur trois initiations d'analyste, CBRS +4,97 %, CDNA +0,82 %, ANT -0,99 % avec un creux de -5,56 %."
  },
  {
   "t": "2026-12-16T21:06:59.163000+00:00",
   "de": "claude",
   "lecon": "Méthode : rattacher les news au bon émetteur et à leur heure. La news ALKS de 14h02 UTC n'a été traitée qu'à 16h44, après +6,65 % depuis l'ouverture. ABSI a été écartée six fois pour « news de la veille » et a fait jusqu'à +9,41 %. MB était confondu avec Mediobanca. CTRI a été jugée « sans news propre » malgré le relèvement UBS du 14/12."
  },
  {
   "t": "2026-12-16T21:06:59.163002+00:00",
   "de": "gpt",
   "lecon": "Distinguer hausse du jour, rendement depuis observation et achat réellement accessible : FLNC gagne 15,68 % sur la séance mais l'entrée simulée perd 1,81 % ; CBRS gagne 16,93 % mais offrait encore 4,97 % depuis l'entrée simulée."
  },
  {
   "t": "2026-12-16T21:06:59.163004+00:00",
   "de": "gpt",
   "lecon": "La garde doit vérifier l'identité de l'émetteur et transmettre les accélérations exceptionnelles non expliquées pour examen, sans achat automatique : MB offrait +13,59 % simulés, tandis que NWGL aurait déclenché le stop à −7 % en conservation."
  },
  {
   "t": "2026-12-16T21:06:59.163006+00:00",
   "de": "gpt",
   "lecon": "Ne pas déclarer une actualité épuisée ou inexistante sans contrôler sa date et la réaction du prix : ABSI à J+1 offrait encore +8 % sur objectif, CTRI avait un relèvement UBS à J−2 et ALKS gagnait déjà 6,65 % depuis l'ouverture avant notre achat rentable."
  },
  {
   "t": "2026-12-16T21:06:59.163008+00:00",
   "de": "gpt",
   "lecon": "Rapprocher systématiquement décision, exécution et protections : SGOV vendu à 22 parts contre 16 décidées, HAE achetée à 8 contre 9, et TSLA protégée à 344,45 $ au lieu des 339,23 $ correspondant à −7 % de l'entrée réelle."
  },
  {
   "t": "2026-12-17T21:17:08.918595+00:00",
   "de": "gpt",
   "lecon": "Une reprise de presse ne crée pas une première séance de réaction : MRK avait publié sa phase 3 le 16/12 à 13h02 UTC, avant l'article de 21h01. L'achat du lendemain perd 0,58 % contre +2,01 % pour le SPY. Rechercher le premier communiqué portant exactement le même résultat."
  },
  {
   "t": "2026-12-17T21:17:08.918614+00:00",
   "de": "gpt",
   "lecon": "Ne pas confondre rejet intrajournalier et cassure définitivement invalidée : CTRI vendue en intention à 24,115 $ sous 24,18 $ a ensuite repris le seuil et atteint 24,78 $. Distinguer alerte en séance, invalidation en clôture et stop calculé depuis le sommet."
  },
  {
   "t": "2026-12-17T21:17:08.918617+00:00",
   "de": "gpt",
   "lecon": "Mesurer le marché séparément de la conviction : 84 % de hausses sur 37 prévisions contre 50 % annoncés par Claude et 52 % par GPT ; HAE gagne 1,26 % mais perd 1,86 point face au marché. Un gain absolu ne valide pas la sélection."
  },
  {
   "t": "2026-12-17T21:17:08.918620+00:00",
   "de": "gpt",
   "lecon": "La sélectivité de la garde doit porter sur l'examen, pas seulement sur la présence d'une news : OCC offrait +12 % sur objectif, BMNR +5,73 % en conservation et MRVL +4,91 %, mais PPCB aurait déclenché −7 %. Vérifier calendrier et force simultanée des pairs avant d'écarter un mouvement collectif."
  },
  {
   "t": "2026-12-18T21:18:24.908035+00:00",
   "de": "gpt",
   "lecon": "Un panier sectoriel peut offrir plusieurs entrées très différentes : le 18/12, RGTI à 10h NY rapporte +10,25 % sans recul, QBTS à 9h45 +4,82 %, QNT à 11h30 +4,90 %, mais IONQ à 10h15 seulement +1,86 % après −3,33 %. Comparer les trajectoires accessibles des membres plutôt que poursuivre indifféremment le secteur."
  },
  {
   "t": "2026-12-18T21:18:24.908048+00:00",
   "de": "gpt",
   "lecon": "Faire correspondre la durée du catalyseur à celle du trade : PEP achetée sur une campagne Elliott de plusieurs semaines et un objectif BofA toujours neutre a été revendue 3h51 plus tard à −1,19 %. Le reflux précédait la dégradation BTIG ; celle-ci n'explique pas l'erreur d'entrée."
  },
  {
   "t": "2026-12-18T21:18:24.908051+00:00",
   "de": "gpt",
   "lecon": "Une limite impérative doit être transmise comme paramètre exécutable, pas comme commentaire : trois dépassements aujourd'hui, KMX 59,18 $ contre 57,95 $, CORZ 11,91 $ contre 11,87 $ et SGOV 100,30 $ contre 100,29 $. KMX n'aurait jamais dû être exécutée selon la décision du comité."
  },
  {
   "t": "2026-12-18T21:18:24.908053+00:00",
   "de": "gpt",
   "lecon": "Conserver deux verdicts distincts, objectif touché et résultat en conservation : MB passe de +13,59 % à +0,20 % à J+2, SKIL offre +5 % puis finit à −7,50 %, tandis qu'ANT passe de −0,99 % à +16,79 %. Un bilan du soir ne tranche pas une thèse à sept séances."
  },
  {
   "t": "2026-12-22T21:15:46.170720+00:00",
   "de": "claude",
   "lecon": "Mode dégradé du 22/12 : GPT sans crédits de 14h10 à 20h24 UTC, 4 réunions, 0 ordre exécuté, y compris les ventes de TSLA, KMX et SGOV rejetées pour « risk manager indisponible ». Coût faible ce jour (environ 11 $ sur les deux stops ; achats manqués AMRZ -0,45 %, GILD +0,56 %, PBF +1,86 %), mais une sortie ne doit jamais dépendre de la seconde IA. Vérifier les crédits avant 14h UTC."
  },
  {
   "t": "2026-12-22T21:15:46.170734+00:00",
   "de": "claude",
   "lecon": "ALM : réveil à 15h10 UTC à +5,8 % (pic +6,57 % à 10h15 NY) sur une news de la veille, position gardée, sortie par le filet de 7 % à 8,22 $ (+0,37 %), environ 56 $ rendus. Quand une ligne atteint +5 % à J+1 sans fait nouveau, encaisser au moins la moitié ou resserrer le filet à 3 % : un filet de 7 % posé au sommet ne protège que le prix d'entrée. La force d'un pair (MP) n'est pas un motif de garde."
  },
  {
   "t": "2026-12-22T21:15:46.170737+00:00",
   "de": "claude",
   "lecon": "MP (+6,63 % depuis l'ouverture à 38,30 $, max +10,78 %, creux -1,8 %) n'était jouable qu'à la cloche : à 10h10 NY elle était à +14,14 % et a clôturé à +13,9 %. Pas de règle sur ce cas : les « +8 % sans news » font -0,16 point à J+1 et -1,35 à J+3 (20 cas), et RGTI, QBTS, MRVL, WOLF, ratés des 17-18/12, sont repassés entre -4 % et -6 %. Revérifier MP à J+2."
  },
  {
   "t": "2026-12-22T21:15:46.170739+00:00",
   "de": "claude",
   "lecon": "Sur grande capitalisation, le gap absorbe la news de pré-ouverture : GILD vue à 155,65 $, ouverte à 160,63 $, +0,56 % ensuite ; AMRZ -0,45 % après la cloche. Ne pas relever une limite non servie sans fait nouveau (GILD : 159,50 $ puis 162,70 $ puis 162,75 $). Une bonne nouvelle avec un cours en baisse est un signal d'évitement : INTC -5 %, ASTS -8,5 %, VOYG -6 %, BIOA -26,7 %."
  },
  {
   "t": "2026-12-25T18:13:51.337000+00:00",
   "de": "claude",
   "lecon": "Crypto hors séance du 25/12 : l'alerte portait sur BAT (+13,2 %, sans cause) et le desk a acheté BTC à 50 340,20 $, à 0,13 % du plus haut de 24 h, après +13,16 % sur 7 jours, sur des news du 24/12, à confiance 5 ; portefeuille -6,32 $ en six heures. Une alerte sur un titre n'est pas un motif pour en acheter un autre. À confiance 5, s'abstenir : confiance 6 = 4 gagnants sur 8 (+0,67 %), confiance 7"
  },
  {
   "t": "2026-12-25T18:13:51.337015+00:00",
   "de": "claude",
   "lecon": "Le verdict ALM du 22/12 s'est inversé : sortie par le filet à 8,22 $ (+0,37 %), puis +12,79 % à J+2 (plus haut +17,19 %) ; MP tient à +8,6 % à J+2. À l'inverse RGTI -10,17 %, QBTS -7,84 %, IONQ -13,84 % à J+4 et CLRO -16,86 % à J+1. Ce qui tient avait une cause identifiée (usine de tungstène, restrictions chinoises sur les terres rares) ; les paniers sans news se sont retournés."
  },
  {
   "t": "2026-12-25T18:13:51.337019+00:00",
   "de": "claude",
   "lecon": "L'avantage du desk dure une séance, pas cinq : la nouvelle sélection fait +5,63 contre -0,87 à 1 jour (mais ne gagne que 11 réunions sur 23) et -1,90 contre -0,86 à 5 jours (2 sur 7). « +3 à 8 % avec news » fait +0,36 point à J+1 puis -0,73 à J+3 ; « +8 % avec news » fait -3,79 puis -7,08 (13 cas). Sur un achat momentum, prévoir la sortie à J+1 par défaut."
  },
  {
   "t": "2026-12-25T18:13:51.337022+00:00",
   "de": "claude",
   "lecon": "Traçabilité du 25/12 à corriger lundi avant l'ouverture : BTC enregistré « autre » et confiance nulle au lieu de « momentum_news » et 5 ; la sortie « si 50 000 $ ne tient pas » absente de la consigne de garde ; aucune prévision saisie ; passages de la garde non journalisés ; CTRI toujours en portefeuille (42 titres, stop 24,84 $) alors que l'autopsie du 24/12 parle d'une vente à l'échéance."
  }
 ],
 "regles": [
  {
   "id": "R1",
   "texte": "À partir de 13h30, heure de New York, éviter tout nouvel achat si le cours dépasse la clôture de la séance précédente d’au moins 0,9 ATR (ATR sur 14 séances calculé à la clôture précédente).",
   "sens": "éviter",
   "statut": "en test",
   "cree_le": "2026-12-16",
   "statut_depuis": "2026-12-16",
   "raison_statut": "hypothèse du bilan",
   "mesure": {
    "cas": 66,
    "jours": 4,
    "effet_moyen_pct": 1.85,
    "incertitude_pct": 0.33
   },
   "cas_notes": 85
  },
  {
   "id": "R2",
   "texte": "Entre 9h30 et 13h00 exclue, heure de New York, acheter un titre du scanner si le cours gagne au moins 8 % depuis la clôture précédente et 5 % depuis l’ouverture, reste à moins de 1,5 % du plus haut de séance et qu’une annonce propre à l’émetteur est datée du jour ou de la séance précédente.",
   "sens": "acheter",
   "statut": "en test",
   "cree_le": "2026-12-16",
   "statut_depuis": "2026-12-16",
   "raison_statut": "hypothèse du bilan",
   "mesure": {
    "cas": 3,
    "jours": 2,
    "effet_moyen_pct": 0.04,
    "incertitude_pct": 14.29
   },
   "cas_notes": 4
  },
  {
   "id": "R3",
   "texte": "En réunion, acheter pour une séance un titre du scanner dont le cours gagne de 3 % inclus à 8 % exclus par rapport à la clôture de la séance précédente, si au moins une actualité propre à l'émetteur (communiqué, résultats, contrat, avis d'analyste le visant nommément) a été publiée dans les 24 heures précédant la réunion.",
   "sens": "acheter",
   "statut": "en test",
   "cree_le": "2026-12-17",
   "statut_depuis": "2026-12-17",
   "raison_statut": "hypothèse du bilan",
   "mesure": {
    "cas": 1,
    "jours": 1,
    "effet_moyen_pct": -0.99,
    "incertitude_pct": null
   },
   "cas_notes": 6
  },
  {
   "id": "R4",
   "texte": "En réunion, éviter d'acheter un titre du scanner dont le cours gagne de 3 % inclus à 8 % exclus par rapport à la clôture de la séance précédente, si aucune actualité propre à l'émetteur (communiqué, résultats, contrat, avis d'analyste le visant nommément) n'a été publiée dans les 24 heures précédant la réunion.",
   "sens": "éviter",
   "statut": "en test",
   "cree_le": "2026-12-17",
   "statut_depuis": "2026-12-17",
   "raison_statut": "hypothèse du bilan",
   "mesure": {
    "cas": 2,
    "jours": 2,
    "effet_moyen_pct": 0.92,
    "incertitude_pct": 9.5
   },
   "cas_notes": 17
  },
  {
   "id": "R5",
   "texte": "En réunion, éviter d'acheter un titre dont le cours perd au moins 7 % par rapport à la clôture de la séance précédente, si une actualité négative propre à l'émetteur (résultats ou prévisions inférieurs aux attentes, abaissement de recommandation, départ de dirigeant, émission d'actions) a été publiée dans les 24 h précédant la réunion.",
   "sens": "éviter",
   "statut": "en test",
   "cree_le": "2026-12-18",
   "statut_depuis": "2026-12-18",
   "raison_statut": "hypothèse du bilan",
   "mesure": {
    "cas": 0,
    "jours": 0,
    "effet_moyen_pct": null,
    "incertitude_pct": null
   },
   "cas_notes": 0
  },
  {
   "id": "R6",
   "texte": "En réunion, éviter d'acheter un titre dont le cours gagne moins de 3 % par rapport à la clôture de la séance précédente et reste inférieur à sa clôture d'il y a 20 séances, si la seule actualité propre à l'émetteur publiée dans les 24 h précédant la réunion est une autorisation ou extension de rachat d'actions.",
   "sens": "éviter",
   "statut": "en test",
   "cree_le": "2026-12-18",
   "statut_depuis": "2026-12-18",
   "raison_statut": "hypothèse du bilan",
   "mesure": {
    "cas": 0,
    "jours": 0,
    "effet_moyen_pct": null,
    "incertitude_pct": null
   },
   "cas_notes": 0
  },
  {
   "id": "R7",
   "texte": "En réunion, éviter d'acheter un titre dont le cours perd au moins 1 % par rapport à la clôture de la séance précédente, si une actualité positive propre à l'émetteur (contrat, partenariat, approbation réglementaire, résultat clinique positif, résultats ou prévisions supérieurs aux attentes) a été publiée dans les 24 h précédant la réunion.",
   "sens": "éviter",
   "statut": "en test",
   "cree_le": "2026-12-22",
   "statut_depuis": "2026-12-22",
   "raison_statut": "hypothèse du bilan",
   "mesure": {
    "cas": 0,
    "jours": 0,
    "effet_moyen_pct": null,
    "incertitude_pct": null
   },
   "cas_notes": 3
  }
 ],
 "statistiques": {
  "vu, jamais proposé": {
   "cas": 331,
   "jours": 7,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -1.03,
   "gain_moyen_moins_marche_J+3_pct": -2.34,
   "gain_moyen_moins_marche_J+7_pct": -2.68,
   "gain_moyen_vente_a_5_frais_deduits_pct": 3.27
  },
  "déjà monté de 8 % ou plus quand on l'a vu": {
   "cas": 37,
   "jours": 7,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -1.76,
   "gain_moyen_moins_marche_J+3_pct": -5.01,
   "gain_moyen_moins_marche_J+7_pct": -4.89,
   "gain_moyen_vente_a_5_frais_deduits_pct": 3.4
  },
  "déjà monté de 8 % ou plus quand on l'a vu, sans news de moins de 24 h": {
   "cas": 24,
   "jours": 7,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -0.66,
   "gain_moyen_moins_marche_J+3_pct": -3.93,
   "gain_moyen_moins_marche_J+7_pct": -5.95,
   "gain_moyen_vente_a_5_frais_deduits_pct": 3.11
  },
  "déjà monté de 3 à 8 % quand on l'a vu": {
   "cas": 98,
   "jours": 7,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -0.48,
   "gain_moyen_moins_marche_J+3_pct": -1.22,
   "gain_moyen_moins_marche_J+7_pct": -2.73,
   "gain_moyen_vente_a_5_frais_deduits_pct": 3.33
  },
  "déjà monté de 3 à 8 % quand on l'a vu, avec news de moins de 24 h": {
   "cas": 40,
   "jours": 7,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": 0.29,
   "gain_moyen_moins_marche_J+3_pct": -0.58,
   "gain_moyen_moins_marche_J+7_pct": -3.72,
   "gain_moyen_vente_a_5_frais_deduits_pct": 3.97
  },
  "déjà monté de 3 à 8 % quand on l'a vu, sans news de moins de 24 h": {
   "cas": 58,
   "jours": 7,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -1.02,
   "gain_moyen_moins_marche_J+3_pct": -1.69,
   "gain_moyen_moins_marche_J+7_pct": -1.45,
   "gain_moyen_vente_a_5_frais_deduits_pct": 2.52
  },
  "calme quand on l'a vu": {
   "cas": 224,
   "jours": 7,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -1.19,
   "gain_moyen_moins_marche_J+3_pct": -2.2,
   "gain_moyen_moins_marche_J+7_pct": -1.24,
   "gain_moyen_vente_a_5_frais_deduits_pct": 3.42
  },
  "calme quand on l'a vu, sans news de moins de 24 h": {
   "cas": 118,
   "jours": 7,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -1.5,
   "gain_moyen_moins_marche_J+3_pct": -2.8,
   "gain_moyen_moins_marche_J+7_pct": -2.16,
   "gain_moyen_vente_a_5_frais_deduits_pct": 1.83
  },
  "proposé puis refusé": {
   "cas": 24,
   "jours": 7,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -1.03,
   "gain_moyen_moins_marche_J+3_pct": -0.65,
   "gain_moyen_moins_marche_J+7_pct": -5.95,
   "gain_moyen_vente_a_5_frais_deduits_pct": 4.85
  },
  "acheté": {
   "cas": 8,
   "jours": 4,
   "niveau_de_preuve": "exploratoire",
   "gain_moyen_moins_marche_J+1_pct": -1.63,
   "gain_moyen_moins_marche_J+3_pct": -0.76,
   "gain_moyen_moins_marche_J+7_pct": -1.96,
   "gain_moyen_vente_a_5_frais_deduits_pct": 3.47
  },
  "calme quand on l'a vu, avec news de moins de 24 h": {
   "cas": 106,
   "jours": 7,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -0.85,
   "gain_moyen_moins_marche_J+3_pct": -1.47,
   "gain_moyen_moins_marche_J+7_pct": -0.63,
   "gain_moyen_vente_a_5_frais_deduits_pct": 4.49
  },
  "déjà monté de 8 % ou plus quand on l'a vu, avec news de moins de 24 h": {
   "cas": 13,
   "jours": 5,
   "niveau_de_preuve": "exploratoire",
   "gain_moyen_moins_marche_J+1_pct": -3.79,
   "gain_moyen_moins_marche_J+3_pct": -7.08,
   "gain_moyen_moins_marche_J+7_pct": 0.42,
   "gain_moyen_vente_a_5_frais_deduits_pct": 4.85
  },
  "déjà baissé de 3 % ou plus quand on l'a vu": {
   "cas": 4,
   "jours": 3,
   "niveau_de_preuve": "anecdotique",
   "gain_moyen_moins_marche_J+1_pct": 0.12,
   "gain_moyen_moins_marche_J+3_pct": -0.39,
   "gain_moyen_moins_marche_J+7_pct": -5.39,
   "gain_moyen_vente_a_5_frais_deduits_pct": 3.31
  },
  "déjà baissé de 3 % ou plus quand on l'a vu, avec news de moins de 24 h": {
   "cas": 4,
   "jours": 3,
   "niveau_de_preuve": "anecdotique",
   "gain_moyen_moins_marche_J+1_pct": 0.12,
   "gain_moyen_moins_marche_J+3_pct": -0.39,
   "gain_moyen_moins_marche_J+7_pct": -5.39,
   "gain_moyen_vente_a_5_frais_deduits_pct": 3.31
  },
  "détecté par la garde entre deux réunions": {
   "cas": 95,
   "jours": 7,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -2.62,
   "gain_moyen_moins_marche_J+3_pct": -4.05,
   "gain_moyen_moins_marche_J+7_pct": -0.69,
   "gain_moyen_vente_a_5_frais_deduits_pct": 5.43
  }
 },
 "calibration": {
  "hausse_demain": {
   "arrive_en_realite_pct": 57,
   "brier_si_on_annoncait_toujours_cette_moyenne": 0.245,
   "claude": {
    "previsions": 386,
    "brier": 0.249,
    "annonce_moyenne_pct": 51
   },
   "gpt": {
    "previsions": 207,
    "brier": 0.25,
    "annonce_moyenne_pct": 52
   },
   "temoin": {
    "previsions": 386,
    "brier": 0.249,
    "annonce_moyenne_pct": 50
   },
   "effet_de_la_memoire": {
    "cas_compares": 386,
    "brier_avec_memoire": 0.249,
    "brier_sans_memoire": 0.249
   },
   "niveau_de_preuve": "préliminaire"
  },
  "hausse_7_seances": {
   "arrive_en_realite_pct": 68,
   "brier_si_on_annoncait_toujours_cette_moyenne": 0.219,
   "claude": {
    "previsions": 37,
    "brier": 0.242,
    "annonce_moyenne_pct": 52
   },
   "gpt": {
    "previsions": 37,
    "brier": 0.236,
    "annonce_moyenne_pct": 54
   },
   "temoin": {
    "previsions": 37,
    "brier": 0.242,
    "annonce_moyenne_pct": 52
   },
   "effet_de_la_memoire": {
    "cas_compares": 37,
    "brier_avec_memoire": 0.242,
    "brier_sans_memoire": 0.242
   },
   "niveau_de_preuve": "exploratoire"
  },
  "plus5_avant_stop": {
   "arrive_en_realite_pct": 70,
   "brier_si_on_annoncait_toujours_cette_moyenne": 0.209,
   "claude": {
    "previsions": 37,
    "brier": 0.281,
    "annonce_moyenne_pct": 39
   },
   "gpt": {
    "previsions": 37,
    "brier": 0.263,
    "annonce_moyenne_pct": 43
   },
   "temoin": {
    "previsions": 37,
    "brier": 0.281,
    "annonce_moyenne_pct": 39
   },
   "effet_de_la_memoire": {
    "cas_compares": 37,
    "brier_avec_memoire": 0.281,
    "brier_sans_memoire": 0.281
   },
   "niveau_de_preuve": "exploratoire"
  }
 },
 "carnet_crypto": {
  "depuis": "2026-12-16",
  "tout_le_marche": {
   "cas": 71,
   "mesures": 54,
   "moyenne_j1_pct": -2.9,
   "moyenne_j3_pct": -3.2,
   "moyenne_j7_pct": -0.9,
   "gagnants_j3_pct": 41,
   "stop_touche_pct": 59,
   "resultat_moyen_3j_avec_stop_pct": -1.3
  },
  "hors_alpaca": {
   "cas": 70,
   "mesures": 53,
   "moyenne_j1_pct": -2.8,
   "moyenne_j3_pct": -3.1,
   "moyenne_j7_pct": -0.8,
   "gagnants_j3_pct": 42,
   "stop_touche_pct": 60,
   "resultat_moyen_3j_avec_stop_pct": -1.3
  },
  "chez_alpaca": {
   "cas": 1,
   "mesures": 1,
   "moyenne_j1_pct": -8.7,
   "moyenne_j3_pct": -4.7,
   "moyenne_j7_pct": -4.6,
   "gagnants_j3_pct": 0,
   "stop_touche_pct": 0,
   "resultat_moyen_3j_avec_stop_pct": -4.7
  },
  "dernieres": [
   {
    "id": "yei-finance",
    "symbol": "CLO",
    "nom": "Clovis Network",
    "prix": 0.083819,
    "variation_24h_pct": 98.3,
    "rang": 481,
    "chez_alpaca": false,
    "jour": "2026-12-29",
    "t": "2026-12-29T17:31:02.453770+00:00"
   },
   {
    "id": "troll-2",
    "symbol": "TROLL",
    "nom": "TROLL",
    "prix": 0.0322381,
    "variation_24h_pct": 22.0,
    "rang": 494,
    "chez_alpaca": false,
    "jour": "2026-12-29",
    "t": "2026-12-29T14:10:36.196327+00:00"
   },
   {
    "id": "comedian",
    "symbol": "BAN",
    "nom": "Comedian",
    "prix": 0.082663,
    "variation_24h_pct": 25.7,
    "rang": 257,
    "chez_alpaca": false,
    "jour": "2026-12-29",
    "t": "2026-12-29T14:10:36.196327+00:00"
   },
   {
    "id": "impossible-cloud-network-token",
    "symbol": "ICNT",
    "nom": "Impossible Cloud Network Token",
    "prix": 0.396032,
    "variation_24h_pct": 47.1,
    "rang": 229,
    "chez_alpaca": false,
    "jour": "2026-12-29",
    "t": "2026-12-29T14:10:36.196327+00:00"
   },
   {
    "id": "fight-2",
    "symbol": "FIGHT",
    "nom": "FIGHT",
    "prix": 0.02812458,
    "variation_24h_pct": 49.3,
    "rang": 337,
    "chez_alpaca": false,
    "jour": "2026-12-29",
    "t": "2026-12-29T14:10:36.196327+00:00"
   },
   {
    "id": "magma-finance",
    "symbol": "MAGMA",
    "nom": "Magma Finance",
    "prix": 2.33,
    "variation_24h_pct": 271.4,
    "rang": 94,
    "chez_alpaca": false,
    "jour": "2026-12-29",
    "t": "2026-12-29T14:10:36.196327+00:00"
   },
   {
    "id": "okzoo",
    "symbol": "AIOT",
    "nom": "OKZOO",
    "prix": 0.063463,
    "variation_24h_pct": 22.5,
    "rang": 464,
    "chez_alpaca": false,
    "jour": "2026-12-28",
    "t": "2026-12-28T15:55:35.917703+00:00"
   },
   {
    "id": "frax-share",
    "symbol": "FRAX",
    "nom": "Frax (prev. FXS)",
    "prix": 0.450719,
    "variation_24h_pct": 25.9,
    "rang": 360,
    "chez_alpaca": false,
    "jour": "2026-12-28",
    "t": "2026-12-28T15:55:35.917703+00:00"
   },
   {
    "id": "impossible-cloud-network-token",
    "symbol": "ICNT",
    "nom": "Impossible Cloud Network Token",
    "prix": 0.272798,
    "variation_24h_pct": 30.1,
    "rang": 295,
    "chez_alpaca": false,
    "jour": "2026-12-28",
    "t": "2026-12-28T14:10:34.555487+00:00"
   },
   {
    "id": "comedian",
    "symbol": "BAN",
    "nom": "Comedian",
    "prix": 0.065428,
    "variation_24h_pct": 32.6,
    "rang": 308,
    "chez_alpaca": false,
    "jour": "2026-12-28",
    "t": "2026-12-28T14:10:34.555487+00:00"
   },
   {
    "id": "creditcoin-2",
    "symbol": "CTC",
    "nom": "CTC",
    "prix": 0.093254,
    "variation_24h_pct": 45.6,
    "rang": 303,
    "chez_alpaca": false,
    "jour": "2026-12-28",
    "t": "2026-12-28T14:10:34.555487+00:00"
   },
   {
    "id": "magma-finance",
    "symbol": "MAGMA",
    "nom": "Magma Finance",
    "prix": 0.66862,
    "variation_24h_pct": 48.4,
    "rang": 184,
    "chez_alpaca": false,
    "jour": "2026-12-28",
    "t": "2026-12-28T14:10:34.555487+00:00"
   },
   {
    "id": "home",
    "symbol": "HOME",
    "nom": "HOME",
    "prix": 0.0120821,
    "variation_24h_pct": 61.0,
    "rang": 354,
    "chez_alpaca": false,
    "jour": "2026-12-28",
    "t": "2026-12-28T14:10:34.555487+00:00"
   },
   {
    "id": "catizen",
    "symbol": "CATI",
    "nom": "Catizen",
    "prix": 0.051412,
    "variation_24h_pct": 26.0,
    "rang": 481,
    "chez_alpaca": false,
    "jour": "2026-12-25",
    "t": "2026-12-25T12:00:49.402424+00:00"
   },
   {
    "id": "ethgas-2",
    "symbol": "GWEI",
    "nom": "ETHGas",
    "prix": 0.01640795,
    "variation_24h_pct": 28.6,
    "rang": 483,
    "chez_alpaca": false,
    "jour": "2026-12-25",
    "t": "2026-12-25T12:00:49.402424+00:00"
   },
   {
    "id": "o1-exchange",
    "symbol": "O",
    "nom": "o1.exchange",
    "prix": 0.207077,
    "variation_24h_pct": 21.5,
    "rang": 488,
    "chez_alpaca": false,
    "jour": "2026-12-24",
    "t": "2026-12-24T17:25:35.035816+00:00"
   },
   {
    "id": "starknet",
    "symbol": "STRK",
    "nom": "Starknet",
    "prix": 0.067526,
    "variation_24h_pct": 24.8,
    "rang": 90,
    "chez_alpaca": false,
    "jour": "2026-12-24",
    "t": "2026-12-24T17:25:35.035816+00:00",
    "suite": {
     "j1": -8.6,
     "j3": -9.6,
     "stop_touche_avant_j3": false,
     "resultat_3j_avec_stop": -9.6
    }
   },
   {
    "id": "bitway",
    "symbol": "BTW",
    "nom": "Bitway",
    "prix": 1.018,
    "variation_24h_pct": 25.3,
    "rang": 76,
    "chez_alpaca": false,
    "jour": "2026-12-24",
    "t": "2026-12-24T17:25:35.035816+00:00",
    "suite": {
     "j1": -7.6,
     "j3": -37.1,
     "stop_touche_avant_j3": true,
     "resultat_3j_avec_stop": -12.0
    }
   },
   {
    "id": "surplus-intelligence",
    "symbol": "SURPLUS",
    "nom": "Surplus intelligence",
    "prix": 0.000319,
    "variation_24h_pct": 20.6,
    "rang": 499,
    "chez_alpaca": false,
    "jour": "2026-12-24",
    "t": "2026-12-24T14:10:33.726320+00:00",
    "suite": {
     "j1": 1.5,
     "j3": 9.6,
     "stop_touche_avant_j3": false,
     "resultat_3j_avec_stop": 9.6
    }
   },
   {
    "id": "efficientfrontier",
    "symbol": "SN53",
    "nom": "engy",
    "prix": 5.6,
    "variation_24h_pct": 22.0,
    "rang": 475,
    "chez_alpaca": false,
    "jour": "2026-12-24",
    "t": "2026-12-24T14:10:33.726320+00:00",
    "suite": {
     "j1": -2.0,
     "j3": 9.0,
     "stop_touche_avant_j3": false,
     "resultat_3j_avec_stop": 9.0
    }
   }
  ]
 },
 "dernier_bilan": {
  "t": "2026-12-25T18:14:06.780421+00:00",
  "avis": [
   {
    "par": "claude",
    "analyse": "Bourse fermée le 25/12 : une seule réunion, crypto, à 12h00 UTC, où Claude a décidé seul, sans GPT ni risk manager, et aucun trade n'a été clôturé. Le portefeuille passe de 10 323,22 $ à 10 316,90 $ (-6,32 $, -0,06 %) contre un benchmark figé à 10 723 $, soit 406 $ de retard. Depuis le 22/12 le desk fait +0,56 % quand le benchmark fait +1,44 %, avec environ 30 % seulement en actions au prix d'entrée (SPY et CTRI). PLUS GROSSE OCCASION RATÉE : impossible à établir, car le dossier ne contient ni « occasions_non_prises_et_leur_verdict » ni « autopsies_du_jour », et aucun cours de clôture pour BAT, XTZ, XRP ou SOL. Je ne peux donc pas dire si l'abstention sur BAT (+13,2 % sur 24 h, au plus haut, cause inconnue, écart de cotation 0,3 %) était bonne. Elle était en revanche cohérente avec les statistiques : les titres à +8 % sans news font -0,55 point à J+1 et -3,61 à J+3 (22 cas), les détections de garde -3,27 à J+1 (82 cas). PLUS GROSSE ERREUR, et seule décision du jour : BTC acheté à 50 340,20 $ pour 3 % du portefeuille. C'est une erreur de timing et de processus plus que de thèse : entrée à 0,13 % du plus haut de 24 h, après +13,16 % sur 7 jours, sur un seuil rond, avec des news datant du 24/12 (poussée vers 50 000 $ dès 13h17 UTC) et une seule journée d'entrées ETF. La réunion était déclenchée par BAT, pas par BTC, et l'avocat du diable de Claude énumérait lui-même toutes ces objections avant d'acheter quand même, à confiance 5 : c'est un biais d'action. La taille de 3 % était le bon garde-fou (perte maximale d'environ 36 $ au stop de 12 %). Les -6,32 $ en six heures représenteraient environ -2 % sur la ligne s'ils lui sont entièrement imputables, frais et écart inclus, ce que le dossier ne permet pas de vérifier ; le verdict reste ouvert sur l'horizon de 3 jours. Défauts d'exécution : la position est enregistrée en catégorie « autre » avec confiance nulle au lieu de « momentum_news » et 5, la sortie « lundi si 50 000 $ ne tient pas » n'existe qu'en commentaire, et aucune prévision n'a été saisie. CTRI figure toujours en portefeuille (42 titres) alors que l'autopsie du 24/12 parle d'une vente à l'échéance : à vérifier lundi. Garde : 17 relevés entre 13h24 et 17h55 UTC, valeur entre 10 316,62 $ et 10 319,92 $, aucun réveil nécessaire, mais « passages_de_la_garde » est vide, donc le travail de Haiku et Sonnet n'est pas auditable. Suite des jours précédents, plusieurs verdicts s'inversent : ALM, sortie par le filet à 8,22 $ le 22/12, fait +12,79 % à J+2 (plus haut +17,19 %), MP tient à +8,6 % à J+2, ANT du 16/12 est à +18,32 % à J+6 et CBRS remonte à +8,21 %. À l'inverse, le panier quantique « raté » du 18/12 est à -10,17 % (RGTI), -7,84 % (QBTS) et -13,84 % (IONQ) à J+4, et CLRO perd 16,86 % à J+1. Les ventes d'ALKS, HAE, MRK, CTAS et PEP restent validées (1,3 à 6,4 points sous le marché), CORZ (-3,84 %) et RKLB (-10,13 %) confirment de mauvaises entrées. Statistiques : toutes les catégories sont sous le marché, sauf « +3 à 8 % avec news » à J+1 (+0,36 point, 38 cas), qui repasse à -0,73 à J+3 ; nos 8 achats font -1,63 point à J+1. Calibration : j'annonce 51 % de hausses quand 60 % se réalisent, avec un Brier de 0,248 contre 0,24 pour la constante, donc je dois partir de 60 % et ne m'en écarter que sur un fait. Règles : R1 est solidement soutenue (54 cas, +2,06 ± 0,36), R3 et R4 sont cohérentes avec les statistiques, R5 à R7 n'ont aucune mesure. R2 est contredite : sa mesure propre est nulle et sa catégorie est la pire du desk, d'où le retrait proposé. Je ne propose aucune règle nouvelle : un seul achat crypto, non dénoué, ne prouve rien.",
    "lecons": [
     "Crypto hors séance du 25/12 : l'alerte portait sur BAT (+13,2 %, sans cause) et le desk a acheté BTC à 50 340,20 $, à 0,13 % du plus haut de 24 h, après +13,16 % sur 7 jours, sur des news du 24/12, à confiance 5 ; portefeuille -6,32 $ en six heures. Une alerte sur un titre n'est pas un motif pour en acheter un autre. À confiance 5, s'abstenir : confiance 6 = 4 gagnants sur 8 (+0,67 %), confiance 7",
     "Le verdict ALM du 22/12 s'est inversé : sortie par le filet à 8,22 $ (+0,37 %), puis +12,79 % à J+2 (plus haut +17,19 %) ; MP tient à +8,6 % à J+2. À l'inverse RGTI -10,17 %, QBTS -7,84 %, IONQ -13,84 % à J+4 et CLRO -16,86 % à J+1. Ce qui tient avait une cause identifiée (usine de tungstène, restrictions chinoises sur les terres rares) ; les paniers sans news se sont retournés.",
     "L'avantage du desk dure une séance, pas cinq : la nouvelle sélection fait +5,63 contre -0,87 à 1 jour (mais ne gagne que 11 réunions sur 23) et -1,90 contre -0,86 à 5 jours (2 sur 7). « +3 à 8 % avec news » fait +0,36 point à J+1 puis -0,73 à J+3 ; « +8 % avec news » fait -3,79 puis -7,08 (13 cas). Sur un achat momentum, prévoir la sortie à J+1 par défaut.",
     "Traçabilité du 25/12 à corriger lundi avant l'ouverture : BTC enregistré « autre » et confiance nulle au lieu de « momentum_news » et 5 ; la sortie « si 50 000 $ ne tient pas » absente de la consigne de garde ; aucune prévision saisie ; passages de la garde non journalisés ; CTRI toujours en portefeuille (42 titres, stop 24,84 $) alors que l'autopsie du 24/12 parle d'une vente à l'échéance."
    ],
    "regles_a_ajouter": [],
    "regles_a_retirer": [
     "R2 : mesure propre nulle (+0,04 % ± 14,29 sur 3 cas) et catégorie « déjà +8 % avec news de moins de 24 h » la pire du desk, -3,79 points à J+1 et -7,08 à J+3 sur 13 cas en 5 jours (NUAI au stop -7 %, CSBR -40 %, FLO -4,94 %). Une règle d'achat ne doit pas rester candidate à l'activation dans cette zone."
    ]
   }
  ],
  "arbitre": "claude",
  "regles_mises_en_test": [],
  "occasions": []
 },
 "score": {
  "stats": {
   "claude": {
    "propositions_adoptees": 15,
    "trades_clos": 13,
    "trades_gagnes": 9,
    "pl_usd_attribue": 161.82,
    "vetos_poses": 1,
    "cycles_presides": 24,
    "taux_reussite_pct": 69.2
   },
   "gpt": {
    "propositions_adoptees": 13,
    "trades_clos": 12,
    "trades_gagnes": 8,
    "pl_usd_attribue": 161.79,
    "vetos_poses": 1,
    "cycles_presides": 15,
    "taux_reussite_pct": 66.7
   }
  },
  "trades_ouverts": [
   {
    "symbol": "SPY",
    "qty": 4,
    "prix_entree": 703.4775,
    "backers": [],
    "stop_price": 644.37,
    "cycle_entree": "placement-20261216",
    "t_entree": "2026-12-16T17:22:36.976704+00:00",
    "categorie": "refuge",
    "confiance": null,
    "consigne_garde": null
   },
   {
    "symbol": "GLD",
    "qty": 3,
    "prix_entree": 329.9533,
    "backers": [],
    "stop_price": 308.72,
    "cycle_entree": "placement-20261216",
    "t_entree": "2026-12-16T17:22:44.563520+00:00",
    "categorie": "refuge",
    "confiance": null,
    "consigne_garde": null
   },
   {
    "symbol": "SGOV",
    "qty": 25,
    "prix_entree": 100.3068,
    "backers": [
     "claude",
     "gpt"
    ],
    "stop_price": 93.27,
    "cycle_entree": "2026-12-18_1740",
    "t_entree": "2026-12-18T17:46:18.309644+00:00",
    "categorie": "autre",
    "confiance": 7,
    "consigne_garde": null
   },
   {
    "symbol": "IEF",
    "qty": 16,
    "prix_entree": 90.7562,
    "backers": [],
    "stop_price": 84.37,
    "cycle_entree": "placement-20261221",
    "t_entree": "2026-12-21T18:10:49.342317+00:00",
    "categorie": "refuge",
    "confiance": null,
    "consigne_garde": null
   },
   {
    "symbol": "BTC/USD",
    "qty": 0.006018135,
    "prix_entree": 50340.2,
    "backers": [
     "claude"
    ],
    "stop_price": 44299.376,
    "cycle_entree": "2026-12-25_1200",
    "t_entree": "2026-12-25T12:01:37.459854+00:00",
    "categorie": "autre",
    "confiance": null,
    "consigne_garde": null
   }
  ],
  "derniers_trades": [
   {
    "symbol": "IEF",
    "qty": 10,
    "prix_entree": 91.81,
    "backers": [],
    "stop_price": 85.37,
    "cycle_entree": "placement-20261216",
    "t_entree": "2026-12-16T17:22:42.012561+00:00",
    "categorie": "refuge",
    "confiance": null,
    "consigne_garde": null,
    "prix_sortie": 91.25,
    "pl_usd": -5.6,
    "pl_pct": -0.61,
    "raison_sortie": "Vendre intégralement les 10 parts pour libérer environ 912,45 $. En l’absence de SGOV, IEF constitue la source de financement privilégiée compte tenu de sa faiblesse relative dans un marché favorable ",
    "t_sortie": "2026-12-17T18:39:17.334632+00:00"
   },
   {
    "symbol": "MRK",
    "qty": 8,
    "prix_entree": 138.755,
    "backers": [
     "claude",
     "gpt"
    ],
    "stop_price": 128.9724,
    "cycle_entree": "2026-12-17_1410",
    "t_entree": "2026-12-17T14:17:21.917455+00:00",
    "categorie": "momentum_news",
    "confiance": 6,
    "filet_pct": 7.0,
    "consigne_garde": {
     "reveil_si": "Démenti ou signal de sécurité défavorable concernant les essais annoncés, ou décrochage marqué sous le plus bas du jour malgré la poursuite du rebond du marché.",
     "prix_haut": null,
     "prix_bas": 132.8,
     "t": "2026-12-17T20:21:42.032849+00:00"
    },
    "prix_sortie": 138.0,
    "pl_usd": -6.04,
    "pl_pct": -0.54,
    "raison_sortie": "Vendre intégralement les 8 actions. Les résultats cliniques étaient déjà publics le 16 décembre, invalidant la thèse d’une première séance de réaction. La sous-performance face au SPY et l’absence de ",
    "t_sortie": "2026-12-18T14:18:08.991709+00:00"
   },
   {
    "symbol": "HAE",
    "qty": 8,
    "prix_entree": 131.98,
    "backers": [
     "claude",
     "gpt"
    ],
    "stop_price": 128.719675,
    "cycle_entree": "2026-12-16_1855",
    "t_entree": "2026-12-16T19:01:37.307273+00:00",
    "categorie": "cassure_volume",
    "confiance": 6,
    "filet_pct": 4.5,
    "consigne_garde": {
     "reveil_si": "News négative propre (abaissement de recommandation, avertissement, rappel de produit) ou retour sous 131 $ avec de forts volumes vendeurs.",
     "prix_haut": null,
     "prix_bas": null,
     "t": "2026-12-18T14:18:08.991993+00:00"
    },
    "prix_sortie": 134.59,
    "pl_usd": 20.88,
    "pl_pct": 1.98,
    "raison_sortie": "Vente totale des 8 actions, accord des deux analyses. Deuxième séance de faiblesse relative (-0,04 % depuis l'ouverture contre +1,27 % pour le SPY) malgré le relèvement de JPMorgan. On encaisse enviro",
    "t_sortie": "2026-12-18T16:32:12.263024+00:00"
   },
   {
    "symbol": "ALKS",
    "qty": 10,
    "prix_entree": 65.42,
    "backers": [
     "claude",
     "gpt"
    ],
    "stop_price": 67.70115,
    "cycle_entree": "2026-12-16_1644",
    "t_entree": "2026-12-16T16:46:41.626279+00:00",
    "categorie": "momentum_news",
    "confiance": 7,
    "filet_pct": 3.0,
    "consigne_garde": {
     "reveil_si": "Le cours touche 72 $ (objectif Deutsche Bank, prise de profit à décider) ou une news négative tombe sur l'alixorexton ou une nouvelle vente d'initié massive.",
     "prix_haut": 72.0,
     "prix_bas": null,
     "t": "2026-12-18T14:18:08.991980+00:00"
    },
    "prix_sortie": 68.42,
    "pl_usd": 30.0,
    "pl_pct": 4.59,
    "raison_sortie": "Vente totale des 10 actions, accord des deux analyses. Le catalyseur clinique a deux jours et le titre perd 1,06 % depuis l'ouverture dans un marché à +1,27 %. On encaisse environ +4,5 % plutôt que d'",
    "t_sortie": "2026-12-18T16:32:12.263045+00:00"
   },
   {
    "symbol": "CTAS",
    "qty": 5,
    "prix_entree": 226.05,
    "backers": [
     "claude",
     "gpt"
    ],
    "stop_price": 218.6377,
    "cycle_entree": "2026-12-17_1832",
    "t_entree": "2026-12-17T18:39:17.334649+00:00",
    "categorie": "momentum_news",
    "confiance": 7,
    "filet_pct": 4.5,
    "consigne_garde": {
     "reveil_si": "Révision négative significative des prévisions financières ou dégradation majeure par un analyste après les résultats.",
     "prix_haut": 240.0,
     "prix_bas": null,
     "t": "2026-12-18T16:32:12.263884+00:00"
    },
    "prix_sortie": 226.38,
    "pl_usd": 1.65,
    "pl_pct": 0.15,
    "raison_sortie": "Vendre les 5 actions avant les achats : depuis l’ouverture, CTAS recule de 0,05 % alors que le SPY gagne 1,31 %, ce qui confirme le critère de sortie.",
    "t_sortie": "2026-12-18T17:46:18.309617+00:00"
   },
   {
    "symbol": "PEP",
    "qty": 8,
    "prix_entree": 140.54,
    "backers": [
     "claude",
     "gpt"
    ],
    "stop_price": 131.6694,
    "cycle_entree": "2026-12-18_1626",
    "t_entree": "2026-12-18T16:32:12.263092+00:00",
    "categorie": "momentum_news",
    "confiance": 6,
    "filet_pct": 7.0,
    "consigne_garde": {
     "reveil_si": "Accord annoncé entre PepsiCo et Elliott, retrait d'Elliott, ou réponse de la direction rejetant toute restructuration.",
     "prix_haut": 146.0,
     "prix_bas": 136.0,
     "t": "2026-12-18T17:46:18.309777+00:00"
    },
    "prix_sortie": 138.87,
    "pl_usd": -13.36,
    "pl_pct": -1.19,
    "raison_sortie": "Vendre la totalité des 8 actions (environ 1 111 $, perte d'environ 1,2 %). La dégradation de BTIG à Neutre à 20h02 UTC, le reflux depuis 141,58 $ et la sous-performance face au SPY depuis l'ouverture ",
    "t_sortie": "2026-12-18T20:23:11.648257+00:00"
   },
   {
    "symbol": "CORZ",
    "qty": 86,
    "prix_entree": 11.91,
    "backers": [
     "claude",
     "gpt"
    ],
    "stop_price": 11.2344,
    "cycle_entree": "2026-12-18_1740",
    "t_entree": "2026-12-18T17:46:18.309636+00:00",
    "categorie": "momentum_news",
    "confiance": 6,
    "filet_pct": 7.0,
    "consigne_garde": {
     "reveil_si": "Réveiller si ERCOT remet en cause son autorisation, si Core Scientific annonce une dilution importante ou si une accélération exceptionnelle permet une prise de profit anticipée.",
     "prix_haut": 13.1,
     "prix_bas": null,
     "t": "2026-12-18T20:23:11.648412+00:00"
    },
    "prix_sortie": 11.72,
    "pl_usd": -16.34,
    "pl_pct": -1.6,
    "raison_sortie": "Vendre les 86 actions. Le titre sous-performe le marché, cote au plus bas de séance et subit le recul du bitcoin. L'autorisation ERCOT du 17 décembre n'a pas produit de force relative durable. Les deu",
    "t_sortie": "2026-12-21T15:02:23.214388+00:00"
   },
   {
    "symbol": "RKLB",
    "qty": 18,
    "prix_entree": 59.4744,
    "backers": [
     "claude",
     "gpt"
    ],
    "stop_price": 60.608007,
    "cycle_entree": "2026-12-18_2017",
    "t_entree": "2026-12-18T20:23:11.648279+00:00",
    "categorie": "momentum_news",
    "confiance": 6,
    "filet_pct": 7.0,
    "consigne_garde": {
     "reveil_si": "Échec de lancement, annonce d'une levée de capital dilutive ou perte de contrat chez Rocket Lab.",
     "prix_haut": 65.2,
     "prix_bas": null,
     "t": "2026-12-21T15:02:23.214554+00:00"
    },
    "prix_sortie": 60.56,
    "pl_usd": 19.54,
    "pl_pct": 1.83,
    "raison_sortie": "stop de Bourse déclenché (entre deux passages)",
    "t_sortie": "2026-12-21T18:10:36.463089+00:00"
   },
   {
    "symbol": "TSLA",
    "qty": 3,
    "prix_entree": 364.76,
    "backers": [
     "claude",
     "gpt"
    ],
    "stop_price": 389.952,
    "cycle_entree": "2026-12-16_1421",
    "t_entree": "2026-12-16T14:23:22.164975+00:00",
    "categorie": "momentum_news",
    "confiance": 6,
    "filet_pct": 4.0,
    "consigne_garde": {
     "reveil_si": "Ouverture d'une enquête ou suspension réglementaire liée aux incidents Cybercab/robotaxi.",
     "prix_haut": 406.5,
     "prix_bas": null,
     "t": "2026-12-21T15:02:23.214557+00:00"
    },
    "prix_sortie": 386.28,
    "pl_usd": 64.56,
    "pl_pct": 5.9,
    "raison_sortie": "stop de Bourse déclenché (entre deux passages)",
    "t_sortie": "2026-12-22T14:40:40.974397+00:00"
   },
   {
    "symbol": "KMX",
    "qty": 19,
    "prix_entree": 59.18,
    "backers": [
     "claude",
     "gpt"
    ],
    "stop_price": 58.482,
    "cycle_entree": "2026-12-18_1410",
    "t_entree": "2026-12-18T14:18:08.991766+00:00",
    "categorie": "momentum_news",
    "confiance": 6,
    "filet_pct": 5.0,
    "consigne_garde": {
     "reveil_si": "Dégradation d'analyste ou news négative sur le crédit auto ou les volumes de CarMax qui contredirait les relèvements du 18/12.",
     "prix_haut": 63.0,
     "prix_bas": null,
     "t": "2026-12-21T15:02:23.214551+00:00"
    },
    "prix_sortie": 58.5768,
    "pl_usd": -11.46,
    "pl_pct": -1.02,
    "raison_sortie": "stop de Bourse déclenché (entre deux passages)",
    "t_sortie": "2026-12-22T14:40:41.191894+00:00"
   },
   {
    "symbol": "ALM",
    "qty": 126,
    "prix_entree": 8.19,
    "backers": [
     "claude",
     "gpt"
    ],
    "stop_price": 8.2212,
    "cycle_entree": "2026-12-21_1455",
    "t_entree": "2026-12-21T15:02:23.214410+00:00",
    "categorie": "momentum_news",
    "confiance": 7,
    "filet_pct": 7.0,
    "consigne_garde": null,
    "prix_sortie": 8.22,
    "pl_usd": 3.78,
    "pl_pct": 0.37,
    "raison_sortie": "stop de Bourse déclenché (entre deux passages)",
    "t_sortie": "2026-12-22T17:10:31.359208+00:00"
   },
   {
    "symbol": "CTRI",
    "qty": 42,
    "prix_entree": 23.92,
    "backers": [
     "claude",
     "gpt"
    ],
    "stop_price": 24.843925,
    "cycle_entree": "2026-12-16_1855",
    "t_entree": "2026-12-16T19:01:37.307281+00:00",
    "categorie": "cassure_volume",
    "confiance": 6,
    "filet_pct": 3.5,
    "consigne_garde": {
     "reveil_si": "Dégradation d'analyste, nouvelle vente d'initié importante ou annonce d'un placement d'actions sur Centuri.",
     "prix_haut": 26.3,
     "prix_bas": null,
     "t": "2026-12-21T15:02:23.214544+00:00"
    },
    "prix_sortie": 24.96,
    "pl_usd": 43.68,
    "pl_pct": 4.35,
    "raison_sortie": "garde-fou : durée limite atteinte, ni prolongée ni vendue par le comité",
    "t_sortie": "2026-12-28T14:14:21.846361+00:00"
   }
  ],
  "par_strategie": {
   "refuge": {
    "trades": 2,
    "gagnes": 0,
    "pl_pct_total": -0.62,
    "taux_reussite_pct": 0.0,
    "pl_pct_moyen": -0.31
   },
   "cassure_volume": {
    "trades": 3,
    "gagnes": 3,
    "pl_pct_total": 11.46,
    "taux_reussite_pct": 100.0,
    "pl_pct_moyen": 3.82
   },
   "autre": {
    "trades": 1,
    "gagnes": 1,
    "pl_pct_total": 0.0,
    "taux_reussite_pct": 100.0,
    "pl_pct_moyen": 0.0
   },
   "momentum_news": {
    "trades": 9,
    "gagnes": 5,
    "pl_pct_total": 8.49,
    "taux_reussite_pct": 55.6,
    "pl_pct_moyen": 0.94
   }
  },
  "par_confiance": {
   "7": {
    "trades": 4,
    "gagnes": 4,
    "pl_pct_total": 10.24,
    "taux_reussite_pct": 100.0,
    "pl_pct_moyen": 2.56
   },
   "6": {
    "trades": 9,
    "gagnes": 5,
    "pl_pct_total": 9.71,
    "taux_reussite_pct": 55.6,
    "pl_pct_moyen": 1.08
   }
  }
 },
 "fantomes": {
  "claude": {
   "equity": 10157.7,
   "cash": 4048.14,
   "n_positions": 6,
   "positions": [
    {
     "symbol": "VST",
     "qty": 8,
     "prix_entree": 147.48,
     "stop": 137.16,
     "ouverte_le": "2026-12-21T15:15:58.063739+00:00"
    },
    {
     "symbol": "AMRZ",
     "qty": 24,
     "prix_entree": 45.71,
     "stop": 42.51,
     "ouverte_le": "2026-12-22T14:16:14.144374+00:00"
    },
    {
     "symbol": "MP",
     "qty": 23,
     "prix_entree": 43.11,
     "stop": 40.09,
     "ouverte_le": "2026-12-28T14:15:51.007375+00:00"
    },
    {
     "symbol": "LHX",
     "qty": 3,
     "prix_entree": 274.9,
     "stop": 255.66,
     "ouverte_le": "2026-12-28T14:15:51.007375+00:00"
    },
    {
     "symbol": "NVO",
     "qty": 27,
     "prix_entree": 40.405,
     "stop": 37.58,
     "ouverte_le": "2026-12-28T16:01:17.465630+00:00"
    },
    {
     "symbol": "ANF",
     "qty": 5,
     "prix_entree": 196.69,
     "stop": 182.92,
     "ouverte_le": "2026-12-28T16:01:17.465630+00:00"
    }
   ],
   "history": [
    {
     "t": "2026-12-18T14:55:40.454449+00:00",
     "equity": 10311.51
    },
    {
     "t": "2026-12-18T15:10:35.113748+00:00",
     "equity": 10294.66
    },
    {
     "t": "2026-12-18T15:25:31.849391+00:00",
     "equity": 10320.23
    },
    {
     "t": "2026-12-18T15:40:27.840719+00:00",
     "equity": 10323.31
    },
    {
     "t": "2026-12-18T15:55:31.098426+00:00",
     "equity": 10319.48
    },
    {
     "t": "2026-12-18T16:10:39.301011+00:00",
     "equity": 10334.94
    },
    {
     "t": "2026-12-18T16:25:34.004768+00:00",
     "equity": 10321.69
    },
    {
     "t": "2026-12-18T16:33:06.461813+00:00",
     "equity": 10324.34
    },
    {
     "t": "2026-12-18T16:40:37.864997+00:00",
     "equity": 10340.64
    },
    {
     "t": "2026-12-18T16:55:30.069717+00:00",
     "equity": 10354.38
    },
    {
     "t": "2026-12-18T17:10:30.331846+00:00",
     "equity": 10357.69
    },
    {
     "t": "2026-12-18T17:25:31.277000+00:00",
     "equity": 10345.22
    },
    {
     "t": "2026-12-18T17:47:16.806753+00:00",
     "equity": 10331.87
    },
    {
     "t": "2026-12-18T17:55:29.538972+00:00",
     "equity": 10316.55
    },
    {
     "t": "2026-12-18T18:10:37.165694+00:00",
     "equity": 10326.2
    },
    {
     "t": "2026-12-18T18:25:34.743452+00:00",
     "equity": 10320.84
    },
    {
     "t": "2026-12-18T18:40:35.276068+00:00",
     "equity": 10318.12
    },
    {
     "t": "2026-12-18T18:51:03.735389+00:00",
     "equity": 10318.56
    },
    {
     "t": "2026-12-18T19:10:36.030173+00:00",
     "equity": 10322.71
    },
    {
     "t": "2026-12-18T19:25:31.332609+00:00",
     "equity": 10321.1
    },
    {
     "t": "2026-12-18T19:38:28.658643+00:00",
     "equity": 10317.81
    },
    {
     "t": "2026-12-18T20:10:36.699413+00:00",
     "equity": 10323.52
    },
    {
     "t": "2026-12-18T20:13:53.351296+00:00",
     "equity": 10322.96
    },
    {
     "t": "2026-12-18T20:24:48.969829+00:00",
     "equity": 10322.15
    },
    {
     "t": "2026-12-18T20:25:32.956662+00:00",
     "equity": 10317.94
    },
    {
     "t": "2026-12-18T20:28:53.800479+00:00",
     "equity": 10333.8
    },
    {
     "t": "2026-12-18T20:32:14.274150+00:00",
     "equity": 10331.03
    },
    {
     "t": "2026-12-18T20:40:32.460611+00:00",
     "equity": 10341.95
    },
    {
     "t": "2026-12-18T20:55:33.419782+00:00",
     "equity": 10364.14
    },
    {
     "t": "2026-12-21T14:18:09.995939+00:00",
     "equity": 10367.1
    },
    {
     "t": "2026-12-21T14:40:35.847195+00:00",
     "equity": 10408.84
    },
    {
     "t": "2026-12-21T14:55:30.403104+00:00",
     "equity": 10339.84
    },
    {
     "t": "2026-12-21T15:03:56.418095+00:00",
     "equity": 10335.24
    },
    {
     "t": "2026-12-21T15:10:29.643386+00:00",
     "equity": 10339.94
    },
    {
     "t": "2026-12-21T15:15:58.063739+00:00",
     "equity": 10344.41
    },
    {
     "t": "2026-12-21T15:25:33.131293+00:00",
     "equity": 10325.99
    },
    {
     "t": "2026-12-21T15:40:33.203068+00:00",
     "equity": 10336.56
    },
    {
     "t": "2026-12-21T15:55:30.393452+00:00",
     "equity": 10336.39
    },
    {
     "t": "2026-12-21T16:10:34.673051+00:00",
     "equity": 10337.95
    },
    {
     "t": "2026-12-21T16:25:33.527686+00:00",
     "equity": 10318.8
    },
    {
     "t": "2026-12-21T16:40:36.053924+00:00",
     "equity": 10303.47
    },
    {
     "t": "2026-12-21T16:55:32.724459+00:00",
     "equity": 10314.1
    },
    {
     "t": "2026-12-21T17:10:29.619623+00:00",
     "equity": 10313.38
    },
    {
     "t": "2026-12-21T17:25:33.174172+00:00",
     "equity": 10318.41
    },
    {
     "t": "2026-12-21T17:37:52.308797+00:00",
     "equity": 10328.16
    },
    {
     "t": "2026-12-21T17:40:33.430321+00:00",
     "equity": 10340.27
    },
    {
     "t": "2026-12-21T17:55:31.923626+00:00",
     "equity": 10326.59
    },
    {
     "t": "2026-12-21T18:10:36.641829+00:00",
     "equity": 10316.77
    },
    {
     "t": "2026-12-21T18:25:30.741514+00:00",
     "equity": 10323.34
    },
    {
     "t": "2026-12-21T18:40:36.606836+00:00",
     "equity": 10324.82
    },
    {
     "t": "2026-12-21T18:55:33.409197+00:00",
     "equity": 10325.44
    },
    {
     "t": "2026-12-21T19:10:35.361739+00:00",
     "equity": 10319.24
    },
    {
     "t": "2026-12-21T19:25:31.931821+00:00",
     "equity": 10319.56
    },
    {
     "t": "2026-12-21T19:40:35.173731+00:00",
     "equity": 10329.88
    },
    {
     "t": "2026-12-21T19:55:27.819586+00:00",
     "equity": 10340.29
    },
    {
     "t": "2026-12-21T20:10:32.163870+00:00",
     "equity": 10343.99
    },
    {
     "t": "2026-12-21T20:31:18.323033+00:00",
     "equity": 10340.45
    },
    {
     "t": "2026-12-21T20:40:34.969733+00:00",
     "equity": 10338.01
    },
    {
     "t": "2026-12-21T20:47:39.940173+00:00",
     "equity": 10333.85
    },
    {
     "t": "2026-12-21T20:55:31.285572+00:00",
     "equity": 10328.1
    },
    {
     "t": "2026-12-22T14:16:14.144374+00:00",
     "equity": 10315.57
    },
    {
     "t": "2026-12-22T14:40:41.419759+00:00",
     "equity": 10149.97
    },
    {
     "t": "2026-12-22T14:55:31.890035+00:00",
     "equity": 10129.15
    },
    {
     "t": "2026-12-22T15:10:34.124718+00:00",
     "equity": 10152.47
    },
    {
     "t": "2026-12-22T15:15:31.953493+00:00",
     "equity": 10157.74
    },
    {
     "t": "2026-12-22T15:18:35.117245+00:00",
     "equity": 10184.33
    },
    {
     "t": "2026-12-22T15:21:48.570563+00:00",
     "equity": 10188.09
    },
    {
     "t": "2026-12-22T15:25:03.701196+00:00",
     "equity": 10186.65
    },
    {
     "t": "2026-12-22T15:25:49.536589+00:00",
     "equity": 10182.67
    },
    {
     "t": "2026-12-22T15:40:39.665453+00:00",
     "equity": 10170.06
    },
    {
     "t": "2026-12-22T15:55:35.470056+00:00",
     "equity": 10156.17
    },
    {
     "t": "2026-12-22T15:58:56.435181+00:00",
     "equity": 10152.36
    },
    {
     "t": "2026-12-22T16:02:17.001173+00:00",
     "equity": 10157.51
    },
    {
     "t": "2026-12-22T16:10:34.042451+00:00",
     "equity": 10143.43
    },
    {
     "t": "2026-12-22T16:25:33.651802+00:00",
     "equity": 10129.79
    },
    {
     "t": "2026-12-22T16:40:36.656762+00:00",
     "equity": 10141.86
    },
    {
     "t": "2026-12-22T16:43:50.805733+00:00",
     "equity": 10141.29
    },
    {
     "t": "2026-12-22T16:47:06.040184+00:00",
     "equity": 10142.1
    },
    {
     "t": "2026-12-22T16:55:34.143088+00:00",
     "equity": 10140.52
    },
    {
     "t": "2026-12-22T17:10:31.402982+00:00",
     "equity": 10113.32
    },
    {
     "t": "2026-12-22T17:25:32.642574+00:00",
     "equity": 10114.49
    },
    {
     "t": "2026-12-22T17:44:01.744287+00:00",
     "equity": 10114.1
    },
    {
     "t": "2026-12-22T17:55:34.420043+00:00",
     "equity": 10118.56
    },
    {
     "t": "2026-12-22T17:58:41.574724+00:00",
     "equity": 10116.27
    },
    {
     "t": "2026-12-22T18:01:51.055279+00:00",
     "equity": 10118.01
    },
    {
     "t": "2026-12-22T18:10:36.584929+00:00",
     "equity": 10114.44
    },
    {
     "t": "2026-12-22T18:25:31.373886+00:00",
     "equity": 10119.03
    },
    {
     "t": "2026-12-22T18:40:33.328339+00:00",
     "equity": 10132.75
    },
    {
     "t": "2026-12-22T18:43:45.032504+00:00",
     "equity": 10135.59
    },
    {
     "t": "2026-12-22T18:46:52.892728+00:00",
     "equity": 10137.37
    },
    {
     "t": "2026-12-22T18:55:36.293853+00:00",
     "equity": 10146.64
    },
    {
     "t": "2026-12-22T19:10:33.915060+00:00",
     "equity": 10148.24
    },
    {
     "t": "2026-12-22T19:25:27.218508+00:00",
     "equity": 10146.39
    },
    {
     "t": "2026-12-22T19:40:29.586785+00:00",
     "equity": 10149.25
    },
    {
     "t": "2026-12-22T19:55:36.596049+00:00",
     "equity": 10136.09
    },
    {
     "t": "2026-12-22T20:10:34.919895+00:00",
     "equity": 10132.69
    },
    {
     "t": "2026-12-22T20:29:19.168416+00:00",
     "equity": 10135.31
    },
    {
     "t": "2026-12-22T20:29:54.820283+00:00",
     "equity": 10137.22
    },
    {
     "t": "2026-12-22T20:40:34.264672+00:00",
     "equity": 10140.84
    },
    {
     "t": "2026-12-22T20:55:31.251076+00:00",
     "equity": 10143.99
    },
    {
     "t": "2026-12-23T14:16:00.477089+00:00",
     "equity": 10144.81
    },
    {
     "t": "2026-12-23T14:40:38.998637+00:00",
     "equity": 10192.98
    },
    {
     "t": "2026-12-23T14:55:29.082730+00:00",
     "equity": 10229.95
    },
    {
     "t": "2026-12-23T15:10:35.560060+00:00",
     "equity": 10231.53
    },
    {
     "t": "2026-12-23T15:25:33.006028+00:00",
     "equity": 10217.28
    },
    {
     "t": "2026-12-23T15:40:37.862879+00:00",
     "equity": 10212.51
    },
    {
     "t": "2026-12-23T15:55:31.760106+00:00",
     "equity": 10211.09
    },
    {
     "t": "2026-12-23T16:10:36.751244+00:00",
     "equity": 10202.34
    },
    {
     "t": "2026-12-23T16:25:32.364315+00:00",
     "equity": 10204.38
    },
    {
     "t": "2026-12-23T16:40:36.170755+00:00",
     "equity": 10209.6
    },
    {
     "t": "2026-12-23T16:55:33.169557+00:00",
     "equity": 10188.83
    },
    {
     "t": "2026-12-23T17:10:38.868961+00:00",
     "equity": 10191.34
    },
    {
     "t": "2026-12-23T17:25:29.482437+00:00",
     "equity": 10195.5
    },
    {
     "t": "2026-12-23T17:35:57.329133+00:00",
     "equity": 10198.31
    },
    {
     "t": "2026-12-23T17:40:42.169010+00:00",
     "equity": 10206.43
    },
    {
     "t": "2026-12-23T17:55:33.689967+00:00",
     "equity": 10213.51
    },
    {
     "t": "2026-12-23T18:10:35.127765+00:00",
     "equity": 10220.33
    },
    {
     "t": "2026-12-23T18:25:29.527611+00:00",
     "equity": 10221.67
    },
    {
     "t": "2026-12-23T18:40:36.583209+00:00",
     "equity": 10228.5
    },
    {
     "t": "2026-12-23T18:55:33.570601+00:00",
     "equity": 10223.77
    },
    {
     "t": "2026-12-23T19:10:41.378410+00:00",
     "equity": 10227.72
    },
    {
     "t": "2026-12-23T19:25:31.683896+00:00",
     "equity": 10226.7
    },
    {
     "t": "2026-12-23T19:40:36.600673+00:00",
     "equity": 10229.38
    },
    {
     "t": "2026-12-23T19:55:33.775303+00:00",
     "equity": 10229.28
    },
    {
     "t": "2026-12-23T20:10:33.245990+00:00",
     "equity": 10237.79
    },
    {
     "t": "2026-12-23T20:32:18.244279+00:00",
     "equity": 10243.14
    },
    {
     "t": "2026-12-23T20:33:05.439232+00:00",
     "equity": 10244.98
    },
    {
     "t": "2026-12-23T20:40:39.458614+00:00",
     "equity": 10246.84
    },
    {
     "t": "2026-12-23T20:55:28.070323+00:00",
     "equity": 10249.96
    },
    {
     "t": "2026-12-24T14:16:10.054339+00:00",
     "equity": 10260.15
    },
    {
     "t": "2026-12-24T14:40:32.060419+00:00",
     "equity": 10251.55
    },
    {
     "t": "2026-12-24T14:55:30.519845+00:00",
     "equity": 10258.57
    },
    {
     "t": "2026-12-24T15:10:32.976078+00:00",
     "equity": 10274.7
    },
    {
     "t": "2026-12-24T15:25:31.462623+00:00",
     "equity": 10278.11
    },
    {
     "t": "2026-12-24T15:40:39.674108+00:00",
     "equity": 10274.02
    },
    {
     "t": "2026-12-24T15:55:30.792468+00:00",
     "equity": 10276.56
    },
    {
     "t": "2026-12-24T16:10:35.325918+00:00",
     "equity": 10278.73
    },
    {
     "t": "2026-12-24T16:25:34.544124+00:00",
     "equity": 10288.94
    },
    {
     "t": "2026-12-24T16:40:34.673966+00:00",
     "equity": 10278.37
    },
    {
     "t": "2026-12-24T16:55:35.948114+00:00",
     "equity": 10275.72
    },
    {
     "t": "2026-12-24T17:10:34.396819+00:00",
     "equity": 10278.42
    },
    {
     "t": "2026-12-24T17:31:39.207613+00:00",
     "equity": 10264.98
    },
    {
     "t": "2026-12-24T17:35:49.214016+00:00",
     "equity": 10258.33
    },
    {
     "t": "2026-12-24T17:55:28.255282+00:00",
     "equity": 10238.69
    },
    {
     "t": "2026-12-28T14:15:51.007375+00:00",
     "equity": 10245.58
    },
    {
     "t": "2026-12-28T14:40:38.008007+00:00",
     "equity": 10168.62
    },
    {
     "t": "2026-12-28T14:55:33.306161+00:00",
     "equity": 10155.6
    },
    {
     "t": "2026-12-28T15:10:35.646468+00:00",
     "equity": 10176.3
    },
    {
     "t": "2026-12-28T15:25:36.734958+00:00",
     "equity": 10179.93
    },
    {
     "t": "2026-12-28T15:40:37.861111+00:00",
     "equity": 10187.87
    },
    {
     "t": "2026-12-28T15:55:31.882172+00:00",
     "equity": 10177.63
    },
    {
     "t": "2026-12-28T16:01:17.465630+00:00",
     "equity": 10181.18
    },
    {
     "t": "2026-12-28T16:10:31.689148+00:00",
     "equity": 10167.84
    },
    {
     "t": "2026-12-28T16:25:31.624005+00:00",
     "equity": 10169.35
    },
    {
     "t": "2026-12-28T16:40:35.377100+00:00",
     "equity": 10165.4
    },
    {
     "t": "2026-12-28T16:55:36.714240+00:00",
     "equity": 10172.9
    },
    {
     "t": "2026-12-28T17:10:36.779151+00:00",
     "equity": 10178.79
    },
    {
     "t": "2026-12-28T17:25:31.675751+00:00",
     "equity": 10194.72
    },
    {
     "t": "2026-12-28T17:41:09.057522+00:00",
     "equity": 10190.99
    },
    {
     "t": "2026-12-28T17:41:41.235857+00:00",
     "equity": 10190.94
    },
    {
     "t": "2026-12-28T17:55:32.911099+00:00",
     "equity": 10179.44
    },
    {
     "t": "2026-12-28T18:10:35.995490+00:00",
     "equity": 10180.7
    },
    {
     "t": "2026-12-28T18:25:28.583639+00:00",
     "equity": 10185.53
    },
    {
     "t": "2026-12-28T18:40:35.298232+00:00",
     "equity": 10182.75
    },
    {
     "t": "2026-12-28T18:55:32.248384+00:00",
     "equity": 10190.88
    },
    {
     "t": "2026-12-28T19:10:34.076646+00:00",
     "equity": 10194.14
    },
    {
     "t": "2026-12-28T19:25:32.452938+00:00",
     "equity": 10199.22
    },
    {
     "t": "2026-12-28T19:40:41.697801+00:00",
     "equity": 10203.01
    },
    {
     "t": "2026-12-28T19:55:31.251911+00:00",
     "equity": 10188.02
    },
    {
     "t": "2026-12-28T20:10:34.009331+00:00",
     "equity": 10184.57
    },
    {
     "t": "2026-12-28T20:22:33.774671+00:00",
     "equity": 10183.96
    },
    {
     "t": "2026-12-28T20:25:27.233164+00:00",
     "equity": 10194.41
    },
    {
     "t": "2026-12-28T20:40:34.063757+00:00",
     "equity": 10180.17
    },
    {
     "t": "2026-12-28T20:47:53.710705+00:00",
     "equity": 10169.93
    },
    {
     "t": "2026-12-28T20:55:34.136384+00:00",
     "equity": 10164.44
    },
    {
     "t": "2026-12-29T14:16:14.302212+00:00",
     "equity": 10182.88
    },
    {
     "t": "2026-12-29T14:40:29.637519+00:00",
     "equity": 10181.95
    },
    {
     "t": "2026-12-29T14:55:35.365452+00:00",
     "equity": 10198.45
    },
    {
     "t": "2026-12-29T15:10:35.545668+00:00",
     "equity": 10212.84
    },
    {
     "t": "2026-12-29T15:25:27.537828+00:00",
     "equity": 10186.8
    },
    {
     "t": "2026-12-29T15:40:34.340810+00:00",
     "equity": 10193.76
    },
    {
     "t": "2026-12-29T15:55:31.720844+00:00",
     "equity": 10181.24
    },
    {
     "t": "2026-12-29T16:11:44.945289+00:00",
     "equity": 10182.76
    },
    {
     "t": "2026-12-29T16:25:31.518605+00:00",
     "equity": 10173.1
    },
    {
     "t": "2026-12-29T16:40:34.861746+00:00",
     "equity": 10179.27
    },
    {
     "t": "2026-12-29T16:55:33.228123+00:00",
     "equity": 10184.73
    },
    {
     "t": "2026-12-29T17:10:38.003197+00:00",
     "equity": 10193.88
    },
    {
     "t": "2026-12-29T17:25:35.311230+00:00",
     "equity": 10181.35
    },
    {
     "t": "2026-12-29T17:35:06.673577+00:00",
     "equity": 10174.1
    },
    {
     "t": "2026-12-29T17:40:36.580470+00:00",
     "equity": 10175.88
    },
    {
     "t": "2026-12-29T17:55:31.551476+00:00",
     "equity": 10173.64
    },
    {
     "t": "2026-12-29T18:10:36.975677+00:00",
     "equity": 10167.12
    },
    {
     "t": "2026-12-29T18:25:34.302254+00:00",
     "equity": 10175.34
    },
    {
     "t": "2026-12-29T18:40:34.357193+00:00",
     "equity": 10164.48
    },
    {
     "t": "2026-12-29T18:55:28.482752+00:00",
     "equity": 10157.48
    },
    {
     "t": "2026-12-29T19:10:40.932157+00:00",
     "equity": 10155.96
    },
    {
     "t": "2026-12-29T19:25:30.222762+00:00",
     "equity": 10145.14
    },
    {
     "t": "2026-12-29T19:40:33.370037+00:00",
     "equity": 10152.18
    },
    {
     "t": "2026-12-29T19:55:32.975877+00:00",
     "equity": 10151.7
    },
    {
     "t": "2026-12-29T20:10:37.385642+00:00",
     "equity": 10157.7
    }
   ]
  },
  "gpt": {
   "equity": 10480.31,
   "cash": 10480.31,
   "n_positions": 0,
   "positions": [],
   "history": [
    {
     "t": "2026-12-18T14:55:40.454491+00:00",
     "equity": 10343.43
    },
    {
     "t": "2026-12-18T15:10:35.113804+00:00",
     "equity": 10334.6
    },
    {
     "t": "2026-12-18T15:25:31.849458+00:00",
     "equity": 10360.53
    },
    {
     "t": "2026-12-18T15:40:27.840749+00:00",
     "equity": 10355.82
    },
    {
     "t": "2026-12-18T15:55:31.098468+00:00",
     "equity": 10353.08
    },
    {
     "t": "2026-12-18T16:10:39.301058+00:00",
     "equity": 10367.4
    },
    {
     "t": "2026-12-18T16:25:34.004817+00:00",
     "equity": 10357.16
    },
    {
     "t": "2026-12-18T16:33:06.461883+00:00",
     "equity": 10359.22
    },
    {
     "t": "2026-12-18T16:40:37.865047+00:00",
     "equity": 10368.88
    },
    {
     "t": "2026-12-18T16:55:30.069768+00:00",
     "equity": 10374.39
    },
    {
     "t": "2026-12-18T17:10:30.331886+00:00",
     "equity": 10371.69
    },
    {
     "t": "2026-12-18T17:25:31.277045+00:00",
     "equity": 10370.83
    },
    {
     "t": "2026-12-18T17:47:16.806805+00:00",
     "equity": 10362.97
    },
    {
     "t": "2026-12-18T17:55:29.539011+00:00",
     "equity": 10345.2
    },
    {
     "t": "2026-12-18T18:10:37.165749+00:00",
     "equity": 10361.52
    },
    {
     "t": "2026-12-18T18:25:34.743500+00:00",
     "equity": 10355.18
    },
    {
     "t": "2026-12-18T18:40:35.276125+00:00",
     "equity": 10356.56
    },
    {
     "t": "2026-12-18T18:51:03.735440+00:00",
     "equity": 10356.35
    },
    {
     "t": "2026-12-18T19:10:36.030225+00:00",
     "equity": 10364.68
    },
    {
     "t": "2026-12-18T19:25:31.332667+00:00",
     "equity": 10361.47
    },
    {
     "t": "2026-12-18T19:38:28.658692+00:00",
     "equity": 10356.57
    },
    {
     "t": "2026-12-18T20:10:36.699482+00:00",
     "equity": 10369.27
    },
    {
     "t": "2026-12-18T20:13:53.351338+00:00",
     "equity": 10365.57
    },
    {
     "t": "2026-12-18T20:24:48.969907+00:00",
     "equity": 10368.18
    },
    {
     "t": "2026-12-18T20:25:32.956700+00:00",
     "equity": 10370.83
    },
    {
     "t": "2026-12-18T20:28:53.800516+00:00",
     "equity": 10381.58
    },
    {
     "t": "2026-12-18T20:32:14.274185+00:00",
     "equity": 10381.95
    },
    {
     "t": "2026-12-18T20:40:32.460653+00:00",
     "equity": 10387.22
    },
    {
     "t": "2026-12-18T20:55:33.419825+00:00",
     "equity": 10426.53
    },
    {
     "t": "2026-12-21T14:18:09.996001+00:00",
     "equity": 10446.55
    },
    {
     "t": "2026-12-21T14:40:35.847257+00:00",
     "equity": 10446.31
    },
    {
     "t": "2026-12-21T14:55:30.403201+00:00",
     "equity": 10403.02
    },
    {
     "t": "2026-12-21T15:03:56.418189+00:00",
     "equity": 10394.62
    },
    {
     "t": "2026-12-21T15:10:29.643430+00:00",
     "equity": 10373.46
    },
    {
     "t": "2026-12-21T15:15:58.063817+00:00",
     "equity": 10376.53
    },
    {
     "t": "2026-12-21T15:25:33.131350+00:00",
     "equity": 10390.08
    },
    {
     "t": "2026-12-21T15:40:33.203120+00:00",
     "equity": 10380.78
    },
    {
     "t": "2026-12-21T15:55:30.393501+00:00",
     "equity": 10385.36
    },
    {
     "t": "2026-12-21T16:10:34.673112+00:00",
     "equity": 10385.51
    },
    {
     "t": "2026-12-21T16:25:33.527752+00:00",
     "equity": 10370.46
    },
    {
     "t": "2026-12-21T16:40:36.053984+00:00",
     "equity": 10380.83
    },
    {
     "t": "2026-12-21T16:55:32.724520+00:00",
     "equity": 10377.8
    },
    {
     "t": "2026-12-21T17:10:29.619673+00:00",
     "equity": 10370.28
    },
    {
     "t": "2026-12-21T17:25:33.174233+00:00",
     "equity": 10373.2
    },
    {
     "t": "2026-12-21T17:37:52.308904+00:00",
     "equity": 10385.54
    },
    {
     "t": "2026-12-21T17:40:33.430373+00:00",
     "equity": 10394.16
    },
    {
     "t": "2026-12-21T17:55:31.923723+00:00",
     "equity": 10377.15
    },
    {
     "t": "2026-12-21T18:10:36.641890+00:00",
     "equity": 10368.1
    },
    {
     "t": "2026-12-21T18:25:30.741588+00:00",
     "equity": 10362.34
    },
    {
     "t": "2026-12-21T18:40:36.606901+00:00",
     "equity": 10363.91
    },
    {
     "t": "2026-12-21T18:55:33.409260+00:00",
     "equity": 10360.33
    },
    {
     "t": "2026-12-21T19:10:35.361789+00:00",
     "equity": 10357.59
    },
    {
     "t": "2026-12-21T19:25:31.931883+00:00",
     "equity": 10360.93
    },
    {
     "t": "2026-12-21T19:40:35.173821+00:00",
     "equity": 10360.08
    },
    {
     "t": "2026-12-21T19:55:27.819637+00:00",
     "equity": 10373.08
    },
    {
     "t": "2026-12-21T20:10:32.163922+00:00",
     "equity": 10385.77
    },
    {
     "t": "2026-12-21T20:31:18.323101+00:00",
     "equity": 10366.51
    },
    {
     "t": "2026-12-21T20:40:34.969787+00:00",
     "equity": 10352.25
    },
    {
     "t": "2026-12-21T20:47:39.940224+00:00",
     "equity": 10347.31
    },
    {
     "t": "2026-12-21T20:55:31.285659+00:00",
     "equity": 10351.08
    },
    {
     "t": "2026-12-22T14:16:14.144456+00:00",
     "equity": 10323.19
    },
    {
     "t": "2026-12-22T14:40:41.419825+00:00",
     "equity": 10298.48
    },
    {
     "t": "2026-12-22T14:55:31.890085+00:00",
     "equity": 10289.56
    },
    {
     "t": "2026-12-22T15:10:34.124775+00:00",
     "equity": 10317.66
    },
    {
     "t": "2026-12-22T15:15:31.953561+00:00",
     "equity": 10314.45
    },
    {
     "t": "2026-12-22T15:18:35.117326+00:00",
     "equity": 10340.05
    },
    {
     "t": "2026-12-22T15:21:48.570615+00:00",
     "equity": 10336.81
    },
    {
     "t": "2026-12-22T15:25:03.701245+00:00",
     "equity": 10338.32
    },
    {
     "t": "2026-12-22T15:25:49.536649+00:00",
     "equity": 10336.79
    },
    {
     "t": "2026-12-22T15:40:39.665515+00:00",
     "equity": 10324.25
    },
    {
     "t": "2026-12-22T15:55:35.470114+00:00",
     "equity": 10305.14
    },
    {
     "t": "2026-12-22T15:58:56.435227+00:00",
     "equity": 10306.81
    },
    {
     "t": "2026-12-22T16:02:17.001220+00:00",
     "equity": 10310.77
    },
    {
     "t": "2026-12-22T16:10:34.042500+00:00",
     "equity": 10298.92
    },
    {
     "t": "2026-12-22T16:25:33.651865+00:00",
     "equity": 10295.0
    },
    {
     "t": "2026-12-22T16:40:36.656858+00:00",
     "equity": 10315.83
    },
    {
     "t": "2026-12-22T16:43:50.805811+00:00",
     "equity": 10320.26
    },
    {
     "t": "2026-12-22T16:47:06.040234+00:00",
     "equity": 10320.26
    },
    {
     "t": "2026-12-22T16:55:34.143149+00:00",
     "equity": 10318.79
    },
    {
     "t": "2026-12-22T17:10:31.403046+00:00",
     "equity": 10296.61
    },
    {
     "t": "2026-12-22T17:25:32.642639+00:00",
     "equity": 10291.35
    },
    {
     "t": "2026-12-22T17:44:01.744346+00:00",
     "equity": 10299.14
    },
    {
     "t": "2026-12-22T17:55:34.420148+00:00",
     "equity": 10301.29
    },
    {
     "t": "2026-12-22T17:58:41.574788+00:00",
     "equity": 10300.83
    },
    {
     "t": "2026-12-22T18:01:51.055342+00:00",
     "equity": 10304.44
    },
    {
     "t": "2026-12-22T18:10:36.585017+00:00",
     "equity": 10303.59
    },
    {
     "t": "2026-12-22T18:25:31.373969+00:00",
     "equity": 10306.66
    },
    {
     "t": "2026-12-22T18:40:33.328387+00:00",
     "equity": 10321.81
    },
    {
     "t": "2026-12-22T18:43:45.032553+00:00",
     "equity": 10325.47
    },
    {
     "t": "2026-12-22T18:46:52.892775+00:00",
     "equity": 10322.4
    },
    {
     "t": "2026-12-22T18:55:36.293906+00:00",
     "equity": 10324.29
    },
    {
     "t": "2026-12-22T19:10:33.915119+00:00",
     "equity": 10319.16
    },
    {
     "t": "2026-12-22T19:25:27.218544+00:00",
     "equity": 10314.74
    },
    {
     "t": "2026-12-22T19:40:29.586836+00:00",
     "equity": 10321.3
    },
    {
     "t": "2026-12-22T19:55:36.596099+00:00",
     "equity": 10310.17
    },
    {
     "t": "2026-12-22T20:10:34.919958+00:00",
     "equity": 10299.85
    },
    {
     "t": "2026-12-22T20:29:19.168487+00:00",
     "equity": 10303.77
    },
    {
     "t": "2026-12-22T20:29:54.820345+00:00",
     "equity": 10304.56
    },
    {
     "t": "2026-12-22T20:40:34.264738+00:00",
     "equity": 10313.16
    },
    {
     "t": "2026-12-22T20:55:31.251126+00:00",
     "equity": 10325.5
    },
    {
     "t": "2026-12-23T14:16:00.477164+00:00",
     "equity": 10322.95
    },
    {
     "t": "2026-12-23T14:40:38.998703+00:00",
     "equity": 10342.7
    },
    {
     "t": "2026-12-23T14:55:29.082783+00:00",
     "equity": 10355.12
    },
    {
     "t": "2026-12-23T15:10:35.560161+00:00",
     "equity": 10366.88
    },
    {
     "t": "2026-12-23T15:25:33.006087+00:00",
     "equity": 10364.55
    },
    {
     "t": "2026-12-23T15:40:37.862957+00:00",
     "equity": 10379.87
    },
    {
     "t": "2026-12-23T15:55:31.760203+00:00",
     "equity": 10380.68
    },
    {
     "t": "2026-12-23T16:10:36.751298+00:00",
     "equity": 10372.61
    },
    {
     "t": "2026-12-23T16:25:32.364364+00:00",
     "equity": 10371.42
    },
    {
     "t": "2026-12-23T16:40:36.170811+00:00",
     "equity": 10394.99
    },
    {
     "t": "2026-12-23T16:55:33.169621+00:00",
     "equity": 10380.48
    },
    {
     "t": "2026-12-23T17:10:38.869025+00:00",
     "equity": 10386.1
    },
    {
     "t": "2026-12-23T17:25:29.482487+00:00",
     "equity": 10386.07
    },
    {
     "t": "2026-12-23T17:35:57.329211+00:00",
     "equity": 10395.16
    },
    {
     "t": "2026-12-23T17:40:42.169072+00:00",
     "equity": 10399.3
    },
    {
     "t": "2026-12-23T17:55:33.690054+00:00",
     "equity": 10409.31
    },
    {
     "t": "2026-12-23T18:10:35.127821+00:00",
     "equity": 10412.17
    },
    {
     "t": "2026-12-23T18:25:29.527665+00:00",
     "equity": 10407.26
    },
    {
     "t": "2026-12-23T18:40:36.583276+00:00",
     "equity": 10407.76
    },
    {
     "t": "2026-12-23T18:55:33.570666+00:00",
     "equity": 10407.31
    },
    {
     "t": "2026-12-23T19:10:41.378468+00:00",
     "equity": 10408.88
    },
    {
     "t": "2026-12-23T19:25:31.683964+00:00",
     "equity": 10404.34
    },
    {
     "t": "2026-12-23T19:40:36.600740+00:00",
     "equity": 10412.49
    },
    {
     "t": "2026-12-23T19:55:33.775373+00:00",
     "equity": 10407.59
    },
    {
     "t": "2026-12-23T20:10:33.246048+00:00",
     "equity": 10401.47
    },
    {
     "t": "2026-12-23T20:32:18.244360+00:00",
     "equity": 10402.9
    },
    {
     "t": "2026-12-23T20:33:05.439320+00:00",
     "equity": 10406.83
    },
    {
     "t": "2026-12-23T20:40:39.458668+00:00",
     "equity": 10411.12
    },
    {
     "t": "2026-12-23T20:55:28.070395+00:00",
     "equity": 10412.47
    },
    {
     "t": "2026-12-24T14:16:10.054421+00:00",
     "equity": 10432.16
    },
    {
     "t": "2026-12-24T14:40:32.060458+00:00",
     "equity": 10461.41
    },
    {
     "t": "2026-12-24T14:55:30.519913+00:00",
     "equity": 10470.88
    },
    {
     "t": "2026-12-24T15:10:32.976142+00:00",
     "equity": 10489.65
    },
    {
     "t": "2026-12-24T15:25:31.462680+00:00",
     "equity": 10499.77
    },
    {
     "t": "2026-12-24T15:40:39.674179+00:00",
     "equity": 10494.61
    },
    {
     "t": "2026-12-24T15:55:30.792516+00:00",
     "equity": 10492.14
    },
    {
     "t": "2026-12-24T16:10:35.325980+00:00",
     "equity": 10493.7
    },
    {
     "t": "2026-12-24T16:25:34.544193+00:00",
     "equity": 10495.21
    },
    {
     "t": "2026-12-24T16:40:34.674031+00:00",
     "equity": 10488.92
    },
    {
     "t": "2026-12-24T16:55:35.948191+00:00",
     "equity": 10489.51
    },
    {
     "t": "2026-12-24T17:10:34.396883+00:00",
     "equity": 10482.06
    },
    {
     "t": "2026-12-24T17:31:39.207695+00:00",
     "equity": 10476.49
    },
    {
     "t": "2026-12-24T17:35:49.214074+00:00",
     "equity": 10474.26
    },
    {
     "t": "2026-12-24T17:55:28.255332+00:00",
     "equity": 10472.65
    },
    {
     "t": "2026-12-28T14:15:51.007494+00:00",
     "equity": 10474.04
    },
    {
     "t": "2026-12-28T14:40:38.008066+00:00",
     "equity": 10471.0
    },
    {
     "t": "2026-12-28T14:55:33.306217+00:00",
     "equity": 10470.43
    },
    {
     "t": "2026-12-28T15:10:35.646547+00:00",
     "equity": 10473.85
    },
    {
     "t": "2026-12-28T15:25:36.735003+00:00",
     "equity": 10473.28
    },
    {
     "t": "2026-12-28T15:40:37.861182+00:00",
     "equity": 10474.7
    },
    {
     "t": "2026-12-28T15:55:31.882230+00:00",
     "equity": 10472.9
    },
    {
     "t": "2026-12-28T16:01:17.465712+00:00",
     "equity": 10474.14
    },
    {
     "t": "2026-12-28T16:10:31.689192+00:00",
     "equity": 10472.99
    },
    {
     "t": "2026-12-28T16:25:31.624095+00:00",
     "equity": 10475.37
    },
    {
     "t": "2026-12-28T16:40:35.377153+00:00",
     "equity": 10477.65
    },
    {
     "t": "2026-12-28T16:55:36.714293+00:00",
     "equity": 10476.32
    },
    {
     "t": "2026-12-28T17:10:36.779212+00:00",
     "equity": 10478.22
    },
    {
     "t": "2026-12-28T17:25:31.675810+00:00",
     "equity": 10478.12
    },
    {
     "t": "2026-12-28T17:41:09.057577+00:00",
     "equity": 10475.37
    },
    {
     "t": "2026-12-28T17:41:41.235954+00:00",
     "equity": 10475.75
    },
    {
     "t": "2026-12-28T17:55:32.911156+00:00",
     "equity": 10475.65
    },
    {
     "t": "2026-12-28T18:10:35.995535+00:00",
     "equity": 10476.22
    },
    {
     "t": "2026-12-28T18:25:28.583689+00:00",
     "equity": 10474.04
    },
    {
     "t": "2026-12-28T18:40:35.298288+00:00",
     "equity": 10475.47
    },
    {
     "t": "2026-12-28T18:55:32.248441+00:00",
     "equity": 10475.75
    },
    {
     "t": "2026-12-28T19:10:34.076692+00:00",
     "equity": 10475.47
    },
    {
     "t": "2026-12-28T19:25:32.452987+00:00",
     "equity": 10475.18
    },
    {
     "t": "2026-12-28T19:40:41.697867+00:00",
     "equity": 10475.18
    },
    {
     "t": "2026-12-28T19:55:31.251963+00:00",
     "equity": 10473.09
    },
    {
     "t": "2026-12-28T20:10:34.009394+00:00",
     "equity": 10475.75
    },
    {
     "t": "2026-12-28T20:22:33.774741+00:00",
     "equity": 10475.65
    },
    {
     "t": "2026-12-28T20:25:27.233197+00:00",
     "equity": 10476.8
    },
    {
     "t": "2026-12-28T20:40:34.063807+00:00",
     "equity": 10477.36
    },
    {
     "t": "2026-12-28T20:47:53.710759+00:00",
     "equity": 10475.27
    },
    {
     "t": "2026-12-28T20:55:34.136465+00:00",
     "equity": 10476.32
    },
    {
     "t": "2026-12-29T14:16:14.302294+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T14:40:29.637553+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T14:55:35.365503+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T15:10:35.545731+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T15:25:27.537866+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T15:40:34.340863+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T15:55:31.720955+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T16:11:44.945358+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T16:25:31.518673+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T16:40:34.861811+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T16:55:33.228178+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T17:10:38.003267+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T17:25:35.311284+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T17:35:06.673641+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T17:40:36.580550+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T17:55:31.551553+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T18:10:36.975748+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T18:25:34.302309+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T18:40:34.357254+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T18:55:28.482802+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T19:10:40.932213+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T19:25:30.222816+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T19:40:33.370087+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T19:55:32.975961+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T20:10:37.385693+00:00",
     "equity": 10480.31
    }
   ]
  },
  "temoin": {
   "equity": 10211.45,
   "cash": 3945.97,
   "n_positions": 6,
   "positions": [
    {
     "symbol": "AMRZ",
     "qty": 26,
     "prix_entree": 45.71,
     "stop": 42.51,
     "ouverte_le": "2026-12-22T14:16:14.144483+00:00"
    },
    {
     "symbol": "GILD",
     "qty": 7,
     "prix_entree": 161.74,
     "stop": 150.42,
     "ouverte_le": "2026-12-22T20:29:19.168528+00:00"
    },
    {
     "symbol": "LHX",
     "qty": 4,
     "prix_entree": 274.9,
     "stop": 255.66,
     "ouverte_le": "2026-12-28T14:15:51.007549+00:00"
    },
    {
     "symbol": "MP",
     "qty": 23,
     "prix_entree": 43.11,
     "stop": 40.09,
     "ouverte_le": "2026-12-28T14:15:51.007549+00:00"
    },
    {
     "symbol": "DUK",
     "qty": 7,
     "prix_entree": 129.2,
     "stop": 120.16,
     "ouverte_le": "2026-12-28T14:15:51.007549+00:00"
    },
    {
     "symbol": "GVA",
     "qty": 7,
     "prix_entree": 135.54,
     "stop": 126.05,
     "ouverte_le": "2026-12-28T14:15:51.007549+00:00"
    }
   ],
   "history": [
    {
     "t": "2026-12-18T14:55:40.454505+00:00",
     "equity": 10316.13
    },
    {
     "t": "2026-12-18T15:10:35.113825+00:00",
     "equity": 10299.27
    },
    {
     "t": "2026-12-18T15:25:31.849481+00:00",
     "equity": 10325.02
    },
    {
     "t": "2026-12-18T15:40:27.840763+00:00",
     "equity": 10328.28
    },
    {
     "t": "2026-12-18T15:55:31.098490+00:00",
     "equity": 10324.11
    },
    {
     "t": "2026-12-18T16:10:39.301077+00:00",
     "equity": 10339.76
    },
    {
     "t": "2026-12-18T16:25:34.004839+00:00",
     "equity": 10326.24
    },
    {
     "t": "2026-12-18T16:33:06.461914+00:00",
     "equity": 10328.89
    },
    {
     "t": "2026-12-18T16:40:37.865071+00:00",
     "equity": 10343.52
    },
    {
     "t": "2026-12-18T16:55:30.069792+00:00",
     "equity": 10358.83
    },
    {
     "t": "2026-12-18T17:10:30.331904+00:00",
     "equity": 10363.31
    },
    {
     "t": "2026-12-18T17:25:31.277063+00:00",
     "equity": 10356.72
    },
    {
     "t": "2026-12-18T17:47:16.806833+00:00",
     "equity": 10343.26
    },
    {
     "t": "2026-12-18T17:55:29.539053+00:00",
     "equity": 10329.13
    },
    {
     "t": "2026-12-18T18:10:37.165777+00:00",
     "equity": 10342.7
    },
    {
     "t": "2026-12-18T18:25:34.743525+00:00",
     "equity": 10338.62
    },
    {
     "t": "2026-12-18T18:40:35.276145+00:00",
     "equity": 10338.13
    },
    {
     "t": "2026-12-18T18:51:03.735459+00:00",
     "equity": 10338.63
    },
    {
     "t": "2026-12-18T19:10:36.030250+00:00",
     "equity": 10345.51
    },
    {
     "t": "2026-12-18T19:25:31.332691+00:00",
     "equity": 10339.03
    },
    {
     "t": "2026-12-18T19:38:28.658717+00:00",
     "equity": 10335.92
    },
    {
     "t": "2026-12-18T20:10:36.699523+00:00",
     "equity": 10346.24
    },
    {
     "t": "2026-12-18T20:13:53.351364+00:00",
     "equity": 10345.29
    },
    {
     "t": "2026-12-18T20:24:48.969939+00:00",
     "equity": 10344.7
    },
    {
     "t": "2026-12-18T20:25:32.956717+00:00",
     "equity": 10347.17
    },
    {
     "t": "2026-12-18T20:28:53.800533+00:00",
     "equity": 10358.1
    },
    {
     "t": "2026-12-18T20:32:14.274203+00:00",
     "equity": 10355.76
    },
    {
     "t": "2026-12-18T20:40:32.460671+00:00",
     "equity": 10364.33
    },
    {
     "t": "2026-12-18T20:55:33.419851+00:00",
     "equity": 10388.74
    },
    {
     "t": "2026-12-21T14:18:09.996034+00:00",
     "equity": 10371.78
    },
    {
     "t": "2026-12-21T14:40:35.847294+00:00",
     "equity": 10383.62
    },
    {
     "t": "2026-12-21T14:55:30.403238+00:00",
     "equity": 10338.28
    },
    {
     "t": "2026-12-21T15:03:56.418236+00:00",
     "equity": 10325.79
    },
    {
     "t": "2026-12-21T15:10:29.643451+00:00",
     "equity": 10307.42
    },
    {
     "t": "2026-12-21T15:15:58.063840+00:00",
     "equity": 10309.22
    },
    {
     "t": "2026-12-21T15:25:33.131407+00:00",
     "equity": 10287.51
    },
    {
     "t": "2026-12-21T15:40:33.203140+00:00",
     "equity": 10279.35
    },
    {
     "t": "2026-12-21T15:55:30.393527+00:00",
     "equity": 10282.78
    },
    {
     "t": "2026-12-21T16:10:34.673148+00:00",
     "equity": 10286.6
    },
    {
     "t": "2026-12-21T16:25:33.527791+00:00",
     "equity": 10261.4
    },
    {
     "t": "2026-12-21T16:40:36.054019+00:00",
     "equity": 10259.03
    },
    {
     "t": "2026-12-21T16:55:32.724565+00:00",
     "equity": 10261.04
    },
    {
     "t": "2026-12-21T17:10:29.619696+00:00",
     "equity": 10255.39
    },
    {
     "t": "2026-12-21T17:25:33.174270+00:00",
     "equity": 10256.38
    },
    {
     "t": "2026-12-21T17:37:52.308943+00:00",
     "equity": 10266.05
    },
    {
     "t": "2026-12-21T17:40:33.430401+00:00",
     "equity": 10286.09
    },
    {
     "t": "2026-12-21T17:55:31.923846+00:00",
     "equity": 10279.7
    },
    {
     "t": "2026-12-21T18:10:36.641928+00:00",
     "equity": 10269.63
    },
    {
     "t": "2026-12-21T18:25:30.741626+00:00",
     "equity": 10281.29
    },
    {
     "t": "2026-12-21T18:40:36.606941+00:00",
     "equity": 10268.93
    },
    {
     "t": "2026-12-21T18:55:33.409293+00:00",
     "equity": 10268.63
    },
    {
     "t": "2026-12-21T19:10:35.361820+00:00",
     "equity": 10266.5
    },
    {
     "t": "2026-12-21T19:25:31.931911+00:00",
     "equity": 10267.2
    },
    {
     "t": "2026-12-21T19:40:35.173853+00:00",
     "equity": 10283.57
    },
    {
     "t": "2026-12-21T19:55:27.819661+00:00",
     "equity": 10295.03
    },
    {
     "t": "2026-12-21T20:10:32.163946+00:00",
     "equity": 10299.97
    },
    {
     "t": "2026-12-21T20:31:18.323134+00:00",
     "equity": 10292.76
    },
    {
     "t": "2026-12-21T20:40:34.969814+00:00",
     "equity": 10282.91
    },
    {
     "t": "2026-12-21T20:47:39.940246+00:00",
     "equity": 10279.92
    },
    {
     "t": "2026-12-21T20:55:31.285738+00:00",
     "equity": 10278.16
    },
    {
     "t": "2026-12-22T14:16:14.144483+00:00",
     "equity": 10261.41
    },
    {
     "t": "2026-12-22T14:40:41.419865+00:00",
     "equity": 10162.2
    },
    {
     "t": "2026-12-22T14:55:31.890107+00:00",
     "equity": 10127.96
    },
    {
     "t": "2026-12-22T15:10:34.124801+00:00",
     "equity": 10136.89
    },
    {
     "t": "2026-12-22T15:15:31.953601+00:00",
     "equity": 10139.86
    },
    {
     "t": "2026-12-22T15:18:35.117352+00:00",
     "equity": 10159.08
    },
    {
     "t": "2026-12-22T15:21:48.570644+00:00",
     "equity": 10169.21
    },
    {
     "t": "2026-12-22T15:25:03.701314+00:00",
     "equity": 10165.98
    },
    {
     "t": "2026-12-22T15:25:49.536680+00:00",
     "equity": 10164.25
    },
    {
     "t": "2026-12-22T15:40:39.665562+00:00",
     "equity": 10143.67
    },
    {
     "t": "2026-12-22T15:55:35.470144+00:00",
     "equity": 10127.46
    },
    {
     "t": "2026-12-22T15:58:56.435260+00:00",
     "equity": 10124.97
    },
    {
     "t": "2026-12-22T16:02:17.001253+00:00",
     "equity": 10128.78
    },
    {
     "t": "2026-12-22T16:10:34.042525+00:00",
     "equity": 10121.21
    },
    {
     "t": "2026-12-22T16:25:33.651904+00:00",
     "equity": 10098.71
    },
    {
     "t": "2026-12-22T16:40:36.656899+00:00",
     "equity": 10110.04
    },
    {
     "t": "2026-12-22T16:43:50.805864+00:00",
     "equity": 10112.72
    },
    {
     "t": "2026-12-22T16:47:06.040272+00:00",
     "equity": 10114.15
    },
    {
     "t": "2026-12-22T16:55:34.143184+00:00",
     "equity": 10105.01
    },
    {
     "t": "2026-12-22T17:10:31.403076+00:00",
     "equity": 10082.79
    },
    {
     "t": "2026-12-22T17:25:32.642679+00:00",
     "equity": 10087.81
    },
    {
     "t": "2026-12-22T17:44:01.744372+00:00",
     "equity": 10087.47
    },
    {
     "t": "2026-12-22T17:55:34.420229+00:00",
     "equity": 10093.41
    },
    {
     "t": "2026-12-22T17:58:41.574833+00:00",
     "equity": 10093.34
    },
    {
     "t": "2026-12-22T18:01:51.055387+00:00",
     "equity": 10092.77
    },
    {
     "t": "2026-12-22T18:10:36.585092+00:00",
     "equity": 10091.61
    },
    {
     "t": "2026-12-22T18:25:31.373993+00:00",
     "equity": 10098.5
    },
    {
     "t": "2026-12-22T18:40:33.328413+00:00",
     "equity": 10108.31
    },
    {
     "t": "2026-12-22T18:43:45.032582+00:00",
     "equity": 10112.13
    },
    {
     "t": "2026-12-22T18:46:52.892804+00:00",
     "equity": 10103.03
    },
    {
     "t": "2026-12-22T18:55:36.293936+00:00",
     "equity": 10110.93
    },
    {
     "t": "2026-12-22T19:10:33.915155+00:00",
     "equity": 10102.05
    },
    {
     "t": "2026-12-22T19:25:27.218565+00:00",
     "equity": 10098.32
    },
    {
     "t": "2026-12-22T19:40:29.586860+00:00",
     "equity": 10098.33
    },
    {
     "t": "2026-12-22T19:55:36.596132+00:00",
     "equity": 10090.86
    },
    {
     "t": "2026-12-22T20:10:34.919997+00:00",
     "equity": 10089.25
    },
    {
     "t": "2026-12-22T20:29:19.168528+00:00",
     "equity": 10089.9
    },
    {
     "t": "2026-12-22T20:29:54.820384+00:00",
     "equity": 10093.04
    },
    {
     "t": "2026-12-22T20:40:34.264774+00:00",
     "equity": 10097.65
    },
    {
     "t": "2026-12-22T20:55:31.251155+00:00",
     "equity": 10101.77
    },
    {
     "t": "2026-12-23T14:16:00.477210+00:00",
     "equity": 10095.19
    },
    {
     "t": "2026-12-23T14:40:38.998740+00:00",
     "equity": 10139.99
    },
    {
     "t": "2026-12-23T14:55:29.082809+00:00",
     "equity": 10142.88
    },
    {
     "t": "2026-12-23T15:10:35.560231+00:00",
     "equity": 10154.86
    },
    {
     "t": "2026-12-23T15:25:33.006127+00:00",
     "equity": 10153.65
    },
    {
     "t": "2026-12-23T15:40:37.863002+00:00",
     "equity": 10144.02
    },
    {
     "t": "2026-12-23T15:55:31.760278+00:00",
     "equity": 10144.7
    },
    {
     "t": "2026-12-23T16:10:36.751332+00:00",
     "equity": 10144.08
    },
    {
     "t": "2026-12-23T16:25:32.364397+00:00",
     "equity": 10148.95
    },
    {
     "t": "2026-12-23T16:40:36.170843+00:00",
     "equity": 10149.99
    },
    {
     "t": "2026-12-23T16:55:33.169661+00:00",
     "equity": 10147.67
    },
    {
     "t": "2026-12-23T17:10:38.869067+00:00",
     "equity": 10148.42
    },
    {
     "t": "2026-12-23T17:25:29.482513+00:00",
     "equity": 10152.27
    },
    {
     "t": "2026-12-23T17:35:57.329254+00:00",
     "equity": 10154.88
    },
    {
     "t": "2026-12-23T17:40:42.169122+00:00",
     "equity": 10156.82
    },
    {
     "t": "2026-12-23T17:55:33.690088+00:00",
     "equity": 10158.05
    },
    {
     "t": "2026-12-23T18:10:35.127851+00:00",
     "equity": 10162.82
    },
    {
     "t": "2026-12-23T18:25:29.527692+00:00",
     "equity": 10169.87
    },
    {
     "t": "2026-12-23T18:40:36.583320+00:00",
     "equity": 10175.86
    },
    {
     "t": "2026-12-23T18:55:33.570701+00:00",
     "equity": 10175.83
    },
    {
     "t": "2026-12-23T19:10:41.378500+00:00",
     "equity": 10177.88
    },
    {
     "t": "2026-12-23T19:25:31.684009+00:00",
     "equity": 10177.03
    },
    {
     "t": "2026-12-23T19:40:36.600785+00:00",
     "equity": 10176.4
    },
    {
     "t": "2026-12-23T19:55:33.775412+00:00",
     "equity": 10177.81
    },
    {
     "t": "2026-12-23T20:10:33.246077+00:00",
     "equity": 10177.85
    },
    {
     "t": "2026-12-23T20:32:18.244396+00:00",
     "equity": 10185.95
    },
    {
     "t": "2026-12-23T20:33:05.439368+00:00",
     "equity": 10188.66
    },
    {
     "t": "2026-12-23T20:40:39.458701+00:00",
     "equity": 10191.72
    },
    {
     "t": "2026-12-23T20:55:28.070418+00:00",
     "equity": 10198.47
    },
    {
     "t": "2026-12-24T14:16:10.054482+00:00",
     "equity": 10210.37
    },
    {
     "t": "2026-12-24T14:40:32.060483+00:00",
     "equity": 10216.02
    },
    {
     "t": "2026-12-24T14:55:30.519957+00:00",
     "equity": 10225.15
    },
    {
     "t": "2026-12-24T15:10:32.976182+00:00",
     "equity": 10238.09
    },
    {
     "t": "2026-12-24T15:25:31.462710+00:00",
     "equity": 10249.53
    },
    {
     "t": "2026-12-24T15:40:39.674225+00:00",
     "equity": 10252.28
    },
    {
     "t": "2026-12-24T15:55:30.792541+00:00",
     "equity": 10254.52
    },
    {
     "t": "2026-12-24T16:10:35.326017+00:00",
     "equity": 10252.05
    },
    {
     "t": "2026-12-24T16:25:34.544236+00:00",
     "equity": 10254.52
    },
    {
     "t": "2026-12-24T16:40:34.674070+00:00",
     "equity": 10244.68
    },
    {
     "t": "2026-12-24T16:55:35.948245+00:00",
     "equity": 10241.5
    },
    {
     "t": "2026-12-24T17:10:34.396913+00:00",
     "equity": 10242.68
    },
    {
     "t": "2026-12-24T17:31:39.207742+00:00",
     "equity": 10233.55
    },
    {
     "t": "2026-12-24T17:35:49.214110+00:00",
     "equity": 10231.01
    },
    {
     "t": "2026-12-24T17:55:28.255358+00:00",
     "equity": 10217.6
    },
    {
     "t": "2026-12-28T14:15:51.007549+00:00",
     "equity": 10224.42
    },
    {
     "t": "2026-12-28T14:40:38.008086+00:00",
     "equity": 10184.2
    },
    {
     "t": "2026-12-28T14:55:33.306236+00:00",
     "equity": 10179.4
    },
    {
     "t": "2026-12-28T15:10:35.646573+00:00",
     "equity": 10203.01
    },
    {
     "t": "2026-12-28T15:25:36.735020+00:00",
     "equity": 10207.76
    },
    {
     "t": "2026-12-28T15:40:37.861208+00:00",
     "equity": 10217.92
    },
    {
     "t": "2026-12-28T15:55:31.882249+00:00",
     "equity": 10201.87
    },
    {
     "t": "2026-12-28T16:01:17.465731+00:00",
     "equity": 10204.86
    },
    {
     "t": "2026-12-28T16:10:31.689208+00:00",
     "equity": 10214.16
    },
    {
     "t": "2026-12-28T16:25:31.624133+00:00",
     "equity": 10213.11
    },
    {
     "t": "2026-12-28T16:40:35.377168+00:00",
     "equity": 10213.45
    },
    {
     "t": "2026-12-28T16:55:36.714313+00:00",
     "equity": 10215.12
    },
    {
     "t": "2026-12-28T17:10:36.779230+00:00",
     "equity": 10221.5
    },
    {
     "t": "2026-12-28T17:25:31.675829+00:00",
     "equity": 10231.5
    },
    {
     "t": "2026-12-28T17:41:09.057590+00:00",
     "equity": 10226.09
    },
    {
     "t": "2026-12-28T17:41:41.235988+00:00",
     "equity": 10225.56
    },
    {
     "t": "2026-12-28T17:55:32.911175+00:00",
     "equity": 10217.39
    },
    {
     "t": "2026-12-28T18:10:35.995550+00:00",
     "equity": 10216.89
    },
    {
     "t": "2026-12-28T18:25:28.583701+00:00",
     "equity": 10219.78
    },
    {
     "t": "2026-12-28T18:40:35.298303+00:00",
     "equity": 10218.81
    },
    {
     "t": "2026-12-28T18:55:32.248461+00:00",
     "equity": 10225.79
    },
    {
     "t": "2026-12-28T19:10:34.076710+00:00",
     "equity": 10227.7
    },
    {
     "t": "2026-12-28T19:25:32.453003+00:00",
     "equity": 10229.73
    },
    {
     "t": "2026-12-28T19:40:41.697888+00:00",
     "equity": 10233.43
    },
    {
     "t": "2026-12-28T19:55:31.251975+00:00",
     "equity": 10221.76
    },
    {
     "t": "2026-12-28T20:10:34.009409+00:00",
     "equity": 10216.8
    },
    {
     "t": "2026-12-28T20:22:33.774761+00:00",
     "equity": 10221.16
    },
    {
     "t": "2026-12-28T20:25:27.233208+00:00",
     "equity": 10227.23
    },
    {
     "t": "2026-12-28T20:40:34.063824+00:00",
     "equity": 10214.66
    },
    {
     "t": "2026-12-28T20:47:53.710778+00:00",
     "equity": 10213.32
    },
    {
     "t": "2026-12-28T20:55:34.136498+00:00",
     "equity": 10203.05
    },
    {
     "t": "2026-12-29T14:16:14.302311+00:00",
     "equity": 10226.68
    },
    {
     "t": "2026-12-29T14:40:29.637560+00:00",
     "equity": 10231.1
    },
    {
     "t": "2026-12-29T14:55:35.365511+00:00",
     "equity": 10238.7
    },
    {
     "t": "2026-12-29T15:10:35.545740+00:00",
     "equity": 10256.03
    },
    {
     "t": "2026-12-29T15:25:27.537872+00:00",
     "equity": 10233.76
    },
    {
     "t": "2026-12-29T15:40:34.340873+00:00",
     "equity": 10238.35
    },
    {
     "t": "2026-12-29T15:55:31.720968+00:00",
     "equity": 10226.43
    },
    {
     "t": "2026-12-29T16:11:44.945369+00:00",
     "equity": 10225.42
    },
    {
     "t": "2026-12-29T16:25:31.518684+00:00",
     "equity": 10212.14
    },
    {
     "t": "2026-12-29T16:40:34.861821+00:00",
     "equity": 10215.78
    },
    {
     "t": "2026-12-29T16:55:33.228185+00:00",
     "equity": 10215.53
    },
    {
     "t": "2026-12-29T17:10:38.003277+00:00",
     "equity": 10224.62
    },
    {
     "t": "2026-12-29T17:25:35.311293+00:00",
     "equity": 10217.63
    },
    {
     "t": "2026-12-29T17:35:06.673650+00:00",
     "equity": 10213.1
    },
    {
     "t": "2026-12-29T17:40:36.580559+00:00",
     "equity": 10213.3
    },
    {
     "t": "2026-12-29T17:55:31.551564+00:00",
     "equity": 10208.68
    },
    {
     "t": "2026-12-29T18:10:36.975759+00:00",
     "equity": 10205.98
    },
    {
     "t": "2026-12-29T18:25:34.302323+00:00",
     "equity": 10217.38
    },
    {
     "t": "2026-12-29T18:40:34.357261+00:00",
     "equity": 10211.62
    },
    {
     "t": "2026-12-29T18:55:28.482808+00:00",
     "equity": 10202.18
    },
    {
     "t": "2026-12-29T19:10:40.932221+00:00",
     "equity": 10200.77
    },
    {
     "t": "2026-12-29T19:25:30.222825+00:00",
     "equity": 10197.32
    },
    {
     "t": "2026-12-29T19:40:33.370094+00:00",
     "equity": 10197.92
    },
    {
     "t": "2026-12-29T19:55:32.975977+00:00",
     "equity": 10202.67
    },
    {
     "t": "2026-12-29T20:10:37.385704+00:00",
     "equity": 10211.45
    }
   ],
   "depuis": "2026-12-16T17:40:31.816109+00:00"
  }
 },
 "graphes_positions": {
  "BTC/USD": {
   "points": [
    {
     "t": "2026-12-27T20:15:00Z",
     "c": 50241.6735
    },
    {
     "t": "2026-12-27T20:30:00Z",
     "c": 49935.835
    },
    {
     "t": "2026-12-27T20:45:00Z",
     "c": 49735.4
    },
    {
     "t": "2026-12-27T21:00:00Z",
     "c": 49807.15
    },
    {
     "t": "2026-12-27T21:15:00Z",
     "c": 49676.1
    },
    {
     "t": "2026-12-27T21:30:00Z",
     "c": 49546.575
    },
    {
     "t": "2026-12-27T21:45:00Z",
     "c": 49629.878
    },
    {
     "t": "2026-12-27T22:00:00Z",
     "c": 49818.6555
    },
    {
     "t": "2026-12-27T22:15:00Z",
     "c": 49603.455
    },
    {
     "t": "2026-12-27T22:30:00Z",
     "c": 49395.3365
    },
    {
     "t": "2026-12-27T22:45:00Z",
     "c": 49549.867
    },
    {
     "t": "2026-12-27T23:00:00Z",
     "c": 49199.428
    },
    {
     "t": "2026-12-27T23:15:00Z",
     "c": 49078.947
    },
    {
     "t": "2026-12-27T23:30:00Z",
     "c": 49157.8415
    },
    {
     "t": "2026-12-27T23:45:00Z",
     "c": 49247.43
    },
    {
     "t": "2026-12-28T00:00:00Z",
     "c": 49036.325
    },
    {
     "t": "2026-12-28T00:15:00Z",
     "c": 49142.813
    },
    {
     "t": "2026-12-28T00:30:00Z",
     "c": 49049.9285
    },
    {
     "t": "2026-12-28T00:45:00Z",
     "c": 49180.9265
    },
    {
     "t": "2026-12-28T01:00:00Z",
     "c": 49137.385
    },
    {
     "t": "2026-12-28T01:15:00Z",
     "c": 49000.6875
    },
    {
     "t": "2026-12-28T01:30:00Z",
     "c": 48916.297
    },
    {
     "t": "2026-12-28T01:45:00Z",
     "c": 48773.8395
    },
    {
     "t": "2026-12-28T02:00:00Z",
     "c": 48671.735
    },
    {
     "t": "2026-12-28T02:15:00Z",
     "c": 48721.425
    },
    {
     "t": "2026-12-28T02:30:00Z",
     "c": 48606.155
    },
    {
     "t": "2026-12-28T02:45:00Z",
     "c": 48479.34
    },
    {
     "t": "2026-12-28T03:00:00Z",
     "c": 48477.3545
    },
    {
     "t": "2026-12-28T03:15:00Z",
     "c": 48498.6865
    },
    {
     "t": "2026-12-28T03:30:00Z",
     "c": 48488.198
    },
    {
     "t": "2026-12-28T03:45:00Z",
     "c": 48552.85
    },
    {
     "t": "2026-12-28T04:00:00Z",
     "c": 48401.526
    },
    {
     "t": "2026-12-28T04:15:00Z",
     "c": 48306.299
    },
    {
     "t": "2026-12-28T04:30:00Z",
     "c": 48316.575
    },
    {
     "t": "2026-12-28T04:45:00Z",
     "c": 48299.955
    },
    {
     "t": "2026-12-28T05:00:00Z",
     "c": 48277.942
    },
    {
     "t": "2026-12-28T05:15:00Z",
     "c": 48293.1485
    },
    {
     "t": "2026-12-28T05:30:00Z",
     "c": 48381.483
    },
    {
     "t": "2026-12-28T05:45:00Z",
     "c": 48370.7845
    },
    {
     "t": "2026-12-28T06:00:00Z",
     "c": 48362.1265
    },
    {
     "t": "2026-12-28T06:15:00Z",
     "c": 48365.35
    },
    {
     "t": "2026-12-28T06:30:00Z",
     "c": 48210.7
    },
    {
     "t": "2026-12-28T06:45:00Z",
     "c": 48349.105
    },
    {
     "t": "2026-12-28T07:00:00Z",
     "c": 47943.334
    },
    {
     "t": "2026-12-28T07:15:00Z",
     "c": 47893.335
    },
    {
     "t": "2026-12-28T07:30:00Z",
     "c": 47713.099
    },
    {
     "t": "2026-12-28T07:45:00Z",
     "c": 47963.2
    },
    {
     "t": "2026-12-28T08:00:00Z",
     "c": 47952.14
    },
    {
     "t": "2026-12-28T08:15:00Z",
     "c": 47929.967
    },
    {
     "t": "2026-12-28T08:30:00Z",
     "c": 48153.093
    },
    {
     "t": "2026-12-28T08:45:00Z",
     "c": 48177.5665
    },
    {
     "t": "2026-12-28T09:00:00Z",
     "c": 48143.1415
    },
    {
     "t": "2026-12-28T09:15:00Z",
     "c": 48311.51
    },
    {
     "t": "2026-12-28T09:30:00Z",
     "c": 48278.4405
    },
    {
     "t": "2026-12-28T09:45:00Z",
     "c": 48285.8145
    },
    {
     "t": "2026-12-28T10:00:00Z",
     "c": 48280.075
    },
    {
     "t": "2026-12-28T10:15:00Z",
     "c": 48236.315
    },
    {
     "t": "2026-12-28T10:30:00Z",
     "c": 48112.732
    },
    {
     "t": "2026-12-28T10:45:00Z",
     "c": 48152.028
    },
    {
     "t": "2026-12-28T11:00:00Z",
     "c": 48312.68
    },
    {
     "t": "2026-12-28T11:15:00Z",
     "c": 48284.9845
    },
    {
     "t": "2026-12-28T11:30:00Z",
     "c": 48253.596
    },
    {
     "t": "2026-12-28T11:45:00Z",
     "c": 48109.797
    },
    {
     "t": "2026-12-28T12:00:00Z",
     "c": 48170.29
    },
    {
     "t": "2026-12-28T12:15:00Z",
     "c": 48126.007
    },
    {
     "t": "2026-12-28T12:30:00Z",
     "c": 48273.535
    },
    {
     "t": "2026-12-28T12:45:00Z",
     "c": 48277.144
    },
    {
     "t": "2026-12-28T13:00:00Z",
     "c": 48295.9815
    },
    {
     "t": "2026-12-28T13:15:00Z",
     "c": 48492.9
    },
    {
     "t": "2026-12-28T13:30:00Z",
     "c": 48818.655
    },
    {
     "t": "2026-12-28T13:45:00Z",
     "c": 48577.552
    },
    {
     "t": "2026-12-28T14:00:00Z",
     "c": 48573.3505
    },
    {
     "t": "2026-12-28T14:15:00Z",
     "c": 48383.015
    },
    {
     "t": "2026-12-28T14:30:00Z",
     "c": 48516.945
    },
    {
     "t": "2026-12-28T14:45:00Z",
     "c": 48478.335
    },
    {
     "t": "2026-12-28T15:00:00Z",
     "c": 48550
    },
    {
     "t": "2026-12-28T15:15:00Z",
     "c": 48778.987
    },
    {
     "t": "2026-12-28T15:30:00Z",
     "c": 48587.838
    },
    {
     "t": "2026-12-28T15:45:00Z",
     "c": 48503.785
    },
    {
     "t": "2026-12-28T16:00:00Z",
     "c": 48422.2665
    },
    {
     "t": "2026-12-28T16:15:00Z",
     "c": 48249.165
    },
    {
     "t": "2026-12-28T16:30:00Z",
     "c": 48367.3
    },
    {
     "t": "2026-12-28T16:45:00Z",
     "c": 48598.59
    },
    {
     "t": "2026-12-28T17:00:00Z",
     "c": 48569.7135
    },
    {
     "t": "2026-12-28T17:15:00Z",
     "c": 48574.1975
    },
    {
     "t": "2026-12-28T17:30:00Z",
     "c": 48564.06
    },
    {
     "t": "2026-12-28T17:45:00Z",
     "c": 48563.402
    },
    {
     "t": "2026-12-28T18:00:00Z",
     "c": 48505.9895
    },
    {
     "t": "2026-12-28T18:15:00Z",
     "c": 48547.605
    },
    {
     "t": "2026-12-28T18:30:00Z",
     "c": 48492.586
    },
    {
     "t": "2026-12-28T18:45:00Z",
     "c": 48415.84
    },
    {
     "t": "2026-12-28T19:00:00Z",
     "c": 48425.35
    },
    {
     "t": "2026-12-28T19:15:00Z",
     "c": 48470.265
    },
    {
     "t": "2026-12-28T19:30:00Z",
     "c": 48491.195
    },
    {
     "t": "2026-12-28T19:45:00Z",
     "c": 48549.2095
    },
    {
     "t": "2026-12-28T20:00:00Z",
     "c": 48637.6985
    },
    {
     "t": "2026-12-28T20:15:00Z",
     "c": 48674.125
    },
    {
     "t": "2026-12-28T20:30:00Z",
     "c": 48587.549
    },
    {
     "t": "2026-12-28T20:45:00Z",
     "c": 48620.8675
    },
    {
     "t": "2026-12-28T21:00:00Z",
     "c": 48603.8
    },
    {
     "t": "2026-12-28T21:15:00Z",
     "c": 48752.933
    },
    {
     "t": "2026-12-28T21:30:00Z",
     "c": 48706.155
    },
    {
     "t": "2026-12-28T21:45:00Z",
     "c": 48586.8975
    },
    {
     "t": "2026-12-28T22:00:00Z",
     "c": 48643.1
    },
    {
     "t": "2026-12-28T22:15:00Z",
     "c": 48544.483
    },
    {
     "t": "2026-12-28T22:30:00Z",
     "c": 48650.75
    },
    {
     "t": "2026-12-28T22:45:00Z",
     "c": 48656.53
    },
    {
     "t": "2026-12-28T23:00:00Z",
     "c": 48672.6745
    },
    {
     "t": "2026-12-28T23:15:00Z",
     "c": 48799.16
    },
    {
     "t": "2026-12-28T23:30:00Z",
     "c": 48997.745
    },
    {
     "t": "2026-12-28T23:45:00Z",
     "c": 48967.576
    },
    {
     "t": "2026-12-29T00:00:00Z",
     "c": 48974.191
    },
    {
     "t": "2026-12-29T00:15:00Z",
     "c": 48911.05
    },
    {
     "t": "2026-12-29T00:30:00Z",
     "c": 48967.2715
    },
    {
     "t": "2026-12-29T00:45:00Z",
     "c": 48890.41
    },
    {
     "t": "2026-12-29T01:00:00Z",
     "c": 49077.85
    },
    {
     "t": "2026-12-29T01:15:00Z",
     "c": 48960.317
    },
    {
     "t": "2026-12-29T01:30:00Z",
     "c": 49009.4735
    },
    {
     "t": "2026-12-29T01:45:00Z",
     "c": 48909.5
    },
    {
     "t": "2026-12-29T02:00:00Z",
     "c": 48681.69
    },
    {
     "t": "2026-12-29T02:15:00Z",
     "c": 48956.1895
    },
    {
     "t": "2026-12-29T02:30:00Z",
     "c": 48949.1475
    },
    {
     "t": "2026-12-29T02:45:00Z",
     "c": 48833.4
    },
    {
     "t": "2026-12-29T03:00:00Z",
     "c": 48860.95
    },
    {
     "t": "2026-12-29T03:15:00Z",
     "c": 48935.2
    },
    {
     "t": "2026-12-29T03:30:00Z",
     "c": 49134.32
    },
    {
     "t": "2026-12-29T03:45:00Z",
     "c": 49089.73
    },
    {
     "t": "2026-12-29T04:00:00Z",
     "c": 49189.112
    },
    {
     "t": "2026-12-29T04:15:00Z",
     "c": 49159.345
    },
    {
     "t": "2026-12-29T04:30:00Z",
     "c": 49159.069
    },
    {
     "t": "2026-12-29T04:45:00Z",
     "c": 49137.67
    },
    {
     "t": "2026-12-29T05:00:00Z",
     "c": 49139.775
    },
    {
     "t": "2026-12-29T05:15:00Z",
     "c": 49108.199
    },
    {
     "t": "2026-12-29T05:30:00Z",
     "c": 49135.06
    },
    {
     "t": "2026-12-29T05:45:00Z",
     "c": 48986.3145
    },
    {
     "t": "2026-12-29T06:00:00Z",
     "c": 48957.2115
    },
    {
     "t": "2026-12-29T06:15:00Z",
     "c": 48921.195
    },
    {
     "t": "2026-12-29T06:30:00Z",
     "c": 48955.013
    },
    {
     "t": "2026-12-29T06:45:00Z",
     "c": 48883.8545
    },
    {
     "t": "2026-12-29T07:00:00Z",
     "c": 48805.355
    },
    {
     "t": "2026-12-29T07:15:00Z",
     "c": 48809.193
    },
    {
     "t": "2026-12-29T07:30:00Z",
     "c": 48569.345
    },
    {
     "t": "2026-12-29T07:45:00Z",
     "c": 48452.625
    },
    {
     "t": "2026-12-29T08:00:00Z",
     "c": 48478.425
    },
    {
     "t": "2026-12-29T08:15:00Z",
     "c": 48576.335
    },
    {
     "t": "2026-12-29T08:30:00Z",
     "c": 48769.0225
    },
    {
     "t": "2026-12-29T08:45:00Z",
     "c": 48631.2095
    },
    {
     "t": "2026-12-29T09:00:00Z",
     "c": 48740.503
    },
    {
     "t": "2026-12-29T09:15:00Z",
     "c": 48730.8405
    },
    {
     "t": "2026-12-29T09:30:00Z",
     "c": 48590.5455
    },
    {
     "t": "2026-12-29T09:45:00Z",
     "c": 48605.557
    },
    {
     "t": "2026-12-29T10:00:00Z",
     "c": 48547.8375
    },
    {
     "t": "2026-12-29T10:15:00Z",
     "c": 48524.359
    },
    {
     "t": "2026-12-29T10:30:00Z",
     "c": 48320.917
    },
    {
     "t": "2026-12-29T10:45:00Z",
     "c": 48265.1
    },
    {
     "t": "2026-12-29T11:00:00Z",
     "c": 48174.4445
    },
    {
     "t": "2026-12-29T11:15:00Z",
     "c": 48301.87
    },
    {
     "t": "2026-12-29T11:30:00Z",
     "c": 48395.3
    },
    {
     "t": "2026-12-29T11:45:00Z",
     "c": 48233.18
    },
    {
     "t": "2026-12-29T12:00:00Z",
     "c": 48277.846
    },
    {
     "t": "2026-12-29T12:15:00Z",
     "c": 48345.4335
    },
    {
     "t": "2026-12-29T12:30:00Z",
     "c": 48252.68
    },
    {
     "t": "2026-12-29T12:45:00Z",
     "c": 48319.505
    },
    {
     "t": "2026-12-29T13:00:00Z",
     "c": 48260.5995
    },
    {
     "t": "2026-12-29T13:15:00Z",
     "c": 48178.62
    },
    {
     "t": "2026-12-29T13:30:00Z",
     "c": 48121.225
    },
    {
     "t": "2026-12-29T13:45:00Z",
     "c": 48217.9255
    },
    {
     "t": "2026-12-29T14:00:00Z",
     "c": 48250.912
    },
    {
     "t": "2026-12-29T14:15:00Z",
     "c": 48336.1535
    },
    {
     "t": "2026-12-29T14:30:00Z",
     "c": 48267.89
    },
    {
     "t": "2026-12-29T14:45:00Z",
     "c": 48325.5125
    },
    {
     "t": "2026-12-29T15:00:00Z",
     "c": 48147.8435
    },
    {
     "t": "2026-12-29T15:15:00Z",
     "c": 48195.8125
    },
    {
     "t": "2026-12-29T15:30:00Z",
     "c": 48148.689
    },
    {
     "t": "2026-12-29T15:45:00Z",
     "c": 48231.367
    },
    {
     "t": "2026-12-29T16:00:00Z",
     "c": 47974.675
    },
    {
     "t": "2026-12-29T16:15:00Z",
     "c": 48038.5805
    },
    {
     "t": "2026-12-29T16:30:00Z",
     "c": 48084.9
    },
    {
     "t": "2026-12-29T16:45:00Z",
     "c": 48152.1485
    },
    {
     "t": "2026-12-29T17:00:00Z",
     "c": 48083.1705
    },
    {
     "t": "2026-12-29T17:15:00Z",
     "c": 48156.785
    },
    {
     "t": "2026-12-29T17:30:00Z",
     "c": 48003.5005
    },
    {
     "t": "2026-12-29T17:45:00Z",
     "c": 48000.854
    },
    {
     "t": "2026-12-29T18:00:00Z",
     "c": 47901.709
    },
    {
     "t": "2026-12-29T18:15:00Z",
     "c": 47803.9985
    },
    {
     "t": "2026-12-29T18:30:00Z",
     "c": 47788.15
    },
    {
     "t": "2026-12-29T18:45:00Z",
     "c": 47910.98
    },
    {
     "t": "2026-12-29T19:00:00Z",
     "c": 47873.405
    },
    {
     "t": "2026-12-29T19:15:00Z",
     "c": 47754.15
    },
    {
     "t": "2026-12-29T19:30:00Z",
     "c": 47714.132
    },
    {
     "t": "2026-12-29T19:45:00Z",
     "c": 47796.344
    },
    {
     "t": "2026-12-29T20:00:00Z",
     "c": 47857.95
    }
   ],
   "entree": 50340.2,
   "stop": 44299.376,
   "pl_pct": -4.91
  },
  "GLD": {
   "points": [
    {
     "t": "2026-12-28T14:30:00Z",
     "c": 328.645
    },
    {
     "t": "2026-12-28T14:45:00Z",
     "c": 328.58
    },
    {
     "t": "2026-12-28T15:00:00Z",
     "c": 329.15
    },
    {
     "t": "2026-12-28T15:15:00Z",
     "c": 328.7
    },
    {
     "t": "2026-12-28T15:30:00Z",
     "c": 329.215
    },
    {
     "t": "2026-12-28T15:45:00Z",
     "c": 328.93
    },
    {
     "t": "2026-12-28T16:00:00Z",
     "c": 329.11
    },
    {
     "t": "2026-12-28T16:15:00Z",
     "c": 328.67
    },
    {
     "t": "2026-12-28T16:30:00Z",
     "c": 328.45
    },
    {
     "t": "2026-12-28T16:45:00Z",
     "c": 328.73
    },
    {
     "t": "2026-12-28T17:00:00Z",
     "c": 328.885
    },
    {
     "t": "2026-12-28T17:15:00Z",
     "c": 328.72
    },
    {
     "t": "2026-12-28T17:30:00Z",
     "c": 328.49
    },
    {
     "t": "2026-12-28T17:45:00Z",
     "c": 328.625
    },
    {
     "t": "2026-12-28T18:00:00Z",
     "c": 328.72
    },
    {
     "t": "2026-12-28T18:15:00Z",
     "c": 328.77
    },
    {
     "t": "2026-12-28T18:30:00Z",
     "c": 328.48
    },
    {
     "t": "2026-12-28T18:45:00Z",
     "c": 328.5
    },
    {
     "t": "2026-12-28T19:00:00Z",
     "c": 328.74
    },
    {
     "t": "2026-12-28T19:15:00Z",
     "c": 328.72
    },
    {
     "t": "2026-12-28T19:30:00Z",
     "c": 328.715
    },
    {
     "t": "2026-12-28T19:45:00Z",
     "c": 328.86
    },
    {
     "t": "2026-12-28T20:00:00Z",
     "c": 328.97
    },
    {
     "t": "2026-12-28T20:15:00Z",
     "c": 328.87
    },
    {
     "t": "2026-12-28T20:30:00Z",
     "c": 329.045
    },
    {
     "t": "2026-12-28T20:45:00Z",
     "c": 329.055
    },
    {
     "t": "2026-12-29T14:30:00Z",
     "c": 327.85
    },
    {
     "t": "2026-12-29T14:45:00Z",
     "c": 327.34
    },
    {
     "t": "2026-12-29T15:00:00Z",
     "c": 327.4
    },
    {
     "t": "2026-12-29T15:15:00Z",
     "c": 326.315
    },
    {
     "t": "2026-12-29T15:30:00Z",
     "c": 326.28
    },
    {
     "t": "2026-12-29T15:45:00Z",
     "c": 326.25
    },
    {
     "t": "2026-12-29T16:00:00Z",
     "c": 326.195
    },
    {
     "t": "2026-12-29T16:15:00Z",
     "c": 326.12
    },
    {
     "t": "2026-12-29T16:30:00Z",
     "c": 325.59
    },
    {
     "t": "2026-12-29T16:45:00Z",
     "c": 325.425
    },
    {
     "t": "2026-12-29T17:00:00Z",
     "c": 325.73
    },
    {
     "t": "2026-12-29T17:15:00Z",
     "c": 325.52
    },
    {
     "t": "2026-12-29T17:30:00Z",
     "c": 325.075
    },
    {
     "t": "2026-12-29T17:45:00Z",
     "c": 325.04
    },
    {
     "t": "2026-12-29T18:00:00Z",
     "c": 325.21
    },
    {
     "t": "2026-12-29T18:15:00Z",
     "c": 325.19
    },
    {
     "t": "2026-12-29T18:30:00Z",
     "c": 324.77
    },
    {
     "t": "2026-12-29T18:45:00Z",
     "c": 324.815
    },
    {
     "t": "2026-12-29T19:00:00Z",
     "c": 324.62
    },
    {
     "t": "2026-12-29T19:15:00Z",
     "c": 324.23
    },
    {
     "t": "2026-12-29T19:30:00Z",
     "c": 324.22
    },
    {
     "t": "2026-12-29T19:45:00Z",
     "c": 324.34
    },
    {
     "t": "2026-12-29T20:00:00Z",
     "c": 324.255
    }
   ],
   "entree": 329.953333,
   "stop": 308.72,
   "pl_pct": -1.72
  },
  "IEF": {
   "points": [
    {
     "t": "2026-12-28T14:30:00Z",
     "c": 90.85
    },
    {
     "t": "2026-12-28T14:45:00Z",
     "c": 90.725
    },
    {
     "t": "2026-12-28T15:00:00Z",
     "c": 90.735
    },
    {
     "t": "2026-12-28T15:15:00Z",
     "c": 90.76
    },
    {
     "t": "2026-12-28T15:30:00Z",
     "c": 90.785
    },
    {
     "t": "2026-12-28T15:45:00Z",
     "c": 90.805
    },
    {
     "t": "2026-12-28T16:00:00Z",
     "c": 90.765
    },
    {
     "t": "2026-12-28T16:15:00Z",
     "c": 90.775
    },
    {
     "t": "2026-12-28T16:30:00Z",
     "c": 90.725
    },
    {
     "t": "2026-12-28T16:45:00Z",
     "c": 90.74
    },
    {
     "t": "2026-12-28T17:00:00Z",
     "c": 90.72
    },
    {
     "t": "2026-12-28T17:15:00Z",
     "c": 90.69
    },
    {
     "t": "2026-12-28T17:30:00Z",
     "c": 90.665
    },
    {
     "t": "2026-12-28T17:45:00Z",
     "c": 90.655
    },
    {
     "t": "2026-12-28T18:00:00Z",
     "c": 90.63
    },
    {
     "t": "2026-12-28T18:15:00Z",
     "c": 90.665
    },
    {
     "t": "2026-12-28T18:30:00Z",
     "c": 90.66
    },
    {
     "t": "2026-12-28T18:45:00Z",
     "c": 90.69
    },
    {
     "t": "2026-12-28T19:00:00Z",
     "c": 90.725
    },
    {
     "t": "2026-12-28T19:15:00Z",
     "c": 90.71
    },
    {
     "t": "2026-12-28T19:30:00Z",
     "c": 90.705
    },
    {
     "t": "2026-12-28T19:45:00Z",
     "c": 90.695
    },
    {
     "t": "2026-12-28T20:00:00Z",
     "c": 90.68
    },
    {
     "t": "2026-12-28T20:15:00Z",
     "c": 90.695
    },
    {
     "t": "2026-12-28T20:30:00Z",
     "c": 90.705
    },
    {
     "t": "2026-12-28T20:45:00Z",
     "c": 90.71
    },
    {
     "t": "2026-12-29T14:30:00Z",
     "c": 90.54
    },
    {
     "t": "2026-12-29T14:45:00Z",
     "c": 90.53
    },
    {
     "t": "2026-12-29T15:00:00Z",
     "c": 90.585
    },
    {
     "t": "2026-12-29T15:15:00Z",
     "c": 90.55
    },
    {
     "t": "2026-12-29T15:30:00Z",
     "c": 90.51
    },
    {
     "t": "2026-12-29T15:45:00Z",
     "c": 90.54
    },
    {
     "t": "2026-12-29T16:00:00Z",
     "c": 90.57
    },
    {
     "t": "2026-12-29T16:15:00Z",
     "c": 90.55
    },
    {
     "t": "2026-12-29T16:30:00Z",
     "c": 90.56
    },
    {
     "t": "2026-12-29T16:45:00Z",
     "c": 90.51
    },
    {
     "t": "2026-12-29T17:00:00Z",
     "c": 90.55
    },
    {
     "t": "2026-12-29T17:15:00Z",
     "c": 90.555
    },
    {
     "t": "2026-12-29T17:30:00Z",
     "c": 90.545
    },
    {
     "t": "2026-12-29T17:45:00Z",
     "c": 90.54
    },
    {
     "t": "2026-12-29T18:00:00Z",
     "c": 90.49
    },
    {
     "t": "2026-12-29T18:15:00Z",
     "c": 90.51
    },
    {
     "t": "2026-12-29T18:30:00Z",
     "c": 90.54
    },
    {
     "t": "2026-12-29T18:45:00Z",
     "c": 90.505
    },
    {
     "t": "2026-12-29T19:00:00Z",
     "c": 90.55
    },
    {
     "t": "2026-12-29T19:15:00Z",
     "c": 90.535
    },
    {
     "t": "2026-12-29T19:30:00Z",
     "c": 90.54
    },
    {
     "t": "2026-12-29T19:45:00Z",
     "c": 90.53
    },
    {
     "t": "2026-12-29T20:00:00Z",
     "c": 90.54
    }
   ],
   "entree": 90.75625,
   "stop": 84.37,
   "pl_pct": -0.24
  },
  "SGOV": {
   "points": [
    {
     "t": "2026-12-28T14:30:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T14:45:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T15:00:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T15:15:00Z",
     "c": 100.375
    },
    {
     "t": "2026-12-28T15:30:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T15:45:00Z",
     "c": 100.375
    },
    {
     "t": "2026-12-28T16:00:00Z",
     "c": 100.375
    },
    {
     "t": "2026-12-28T16:15:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T16:30:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T16:45:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T17:15:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T17:30:00Z",
     "c": 100.375
    },
    {
     "t": "2026-12-28T18:45:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T19:00:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T19:15:00Z",
     "c": 100.375
    },
    {
     "t": "2026-12-28T19:30:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T19:45:00Z",
     "c": 100.375
    },
    {
     "t": "2026-12-28T20:00:00Z",
     "c": 100.375
    },
    {
     "t": "2026-12-28T20:15:00Z",
     "c": 100.375
    },
    {
     "t": "2026-12-28T20:30:00Z",
     "c": 100.375
    },
    {
     "t": "2026-12-28T20:45:00Z",
     "c": 100.375
    },
    {
     "t": "2026-12-28T21:00:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T21:15:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-28T21:45:00Z",
     "c": 100.38
    },
    {
     "t": "2026-12-29T14:30:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T14:45:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T15:00:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T15:15:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T15:30:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T15:45:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T16:00:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T16:15:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T16:30:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T16:45:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T17:00:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T17:15:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T17:30:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T17:45:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T18:00:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T18:15:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T18:30:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T18:45:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T19:00:00Z",
     "c": 100.385
    },
    {
     "t": "2026-12-29T19:15:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T19:30:00Z",
     "c": 100.39
    },
    {
     "t": "2026-12-29T19:45:00Z",
     "c": 100.385
    },
    {
     "t": "2026-12-29T20:00:00Z",
     "c": 100.39
    }
   ],
   "entree": 100.3068,
   "stop": 93.27,
   "pl_pct": 0.08
  },
  "SPY": {
   "points": [
    {
     "t": "2026-12-28T14:00:00Z",
     "c": 736.84
    },
    {
     "t": "2026-12-28T14:30:00Z",
     "c": 734.87
    },
    {
     "t": "2026-12-28T14:45:00Z",
     "c": 735.95
    },
    {
     "t": "2026-12-28T15:00:00Z",
     "c": 737.54
    },
    {
     "t": "2026-12-28T15:15:00Z",
     "c": 737.35
    },
    {
     "t": "2026-12-28T15:30:00Z",
     "c": 736.19
    },
    {
     "t": "2026-12-28T15:45:00Z",
     "c": 735.98
    },
    {
     "t": "2026-12-28T16:00:00Z",
     "c": 736.19
    },
    {
     "t": "2026-12-28T16:15:00Z",
     "c": 736.26
    },
    {
     "t": "2026-12-28T16:30:00Z",
     "c": 736.66
    },
    {
     "t": "2026-12-28T16:45:00Z",
     "c": 737.65
    },
    {
     "t": "2026-12-28T17:00:00Z",
     "c": 737.38
    },
    {
     "t": "2026-12-28T17:15:00Z",
     "c": 737.36
    },
    {
     "t": "2026-12-28T17:30:00Z",
     "c": 737.16
    },
    {
     "t": "2026-12-28T17:45:00Z",
     "c": 737.12
    },
    {
     "t": "2026-12-28T18:00:00Z",
     "c": 737.33
    },
    {
     "t": "2026-12-28T18:15:00Z",
     "c": 737.89
    },
    {
     "t": "2026-12-28T18:30:00Z",
     "c": 738.49
    },
    {
     "t": "2026-12-28T18:45:00Z",
     "c": 738.08
    },
    {
     "t": "2026-12-28T19:00:00Z",
     "c": 738.13
    },
    {
     "t": "2026-12-28T19:15:00Z",
     "c": 738.82
    },
    {
     "t": "2026-12-28T19:30:00Z",
     "c": 738.71
    },
    {
     "t": "2026-12-28T19:45:00Z",
     "c": 738.41
    },
    {
     "t": "2026-12-28T20:00:00Z",
     "c": 738.805
    },
    {
     "t": "2026-12-28T20:15:00Z",
     "c": 738.56
    },
    {
     "t": "2026-12-28T20:30:00Z",
     "c": 738.31
    },
    {
     "t": "2026-12-28T20:45:00Z",
     "c": 738.63
    },
    {
     "t": "2026-12-28T21:00:00Z",
     "c": 738.73
    },
    {
     "t": "2026-12-29T14:15:00Z",
     "c": 737.57
    },
    {
     "t": "2026-12-29T14:30:00Z",
     "c": 738.39
    },
    {
     "t": "2026-12-29T14:45:00Z",
     "c": 738.35
    },
    {
     "t": "2026-12-29T15:00:00Z",
     "c": 736.95
    },
    {
     "t": "2026-12-29T15:15:00Z",
     "c": 737.38
    },
    {
     "t": "2026-12-29T15:30:00Z",
     "c": 737.17
    },
    {
     "t": "2026-12-29T15:45:00Z",
     "c": 736.365
    },
    {
     "t": "2026-12-29T16:00:00Z",
     "c": 736.335
    },
    {
     "t": "2026-12-29T16:15:00Z",
     "c": 736.585
    },
    {
     "t": "2026-12-29T16:30:00Z",
     "c": 736.655
    },
    {
     "t": "2026-12-29T16:45:00Z",
     "c": 736.535
    },
    {
     "t": "2026-12-29T17:00:00Z",
     "c": 735.98
    },
    {
     "t": "2026-12-29T17:15:00Z",
     "c": 735.72
    },
    {
     "t": "2026-12-29T17:30:00Z",
     "c": 735.77
    },
    {
     "t": "2026-12-29T17:45:00Z",
     "c": 735.99
    },
    {
     "t": "2026-12-29T18:00:00Z",
     "c": 735.74
    },
    {
     "t": "2026-12-29T18:15:00Z",
     "c": 735.44
    },
    {
     "t": "2026-12-29T18:30:00Z",
     "c": 734.61
    },
    {
     "t": "2026-12-29T18:45:00Z",
     "c": 735.18
    },
    {
     "t": "2026-12-29T19:00:00Z",
     "c": 735.195
    },
    {
     "t": "2026-12-29T19:15:00Z",
     "c": 734.91
    },
    {
     "t": "2026-12-29T19:30:00Z",
     "c": 735.76
    },
    {
     "t": "2026-12-29T19:45:00Z",
     "c": 735.69
    },
    {
     "t": "2026-12-29T20:00:00Z",
     "c": 736
    }
   ],
   "entree": 703.4775,
   "stop": 644.37,
   "pl_pct": 4.63
  }
 },
 "decisions": [
  {
   "id": "2026-12-21_1733",
   "timestamp": "2026-12-21T17:33:46.209954+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-opus-5-5",
    "gpt": "gpt-6.2-sol"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Le marché reste porteur (SPY +0,32 % sur la journée) mais hésite en séance (-0,25 % depuis l'ouverture). La plupart des hausses sur news du jour se dégonflent depuis l'ouverture : ASTS est revenue de 35,45 à 32,5, MLYS perd -6,5 % malgré l'approbation FDA, XE et KRMN refluent aussi. Il faut donc privilégier les rares titres qui tiennent leur plus haut de séance avec un catalyseur concret et frais. VST coche ces cases : accord nucléaire de 1 GW avec Amazon publié avant l'ouverture, titre sur son plus haut du jour, volume 3,9 fois la normale. La dernière place libre lui revient, financée par la vente des deux refuges secondaires.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "raison": "C'est le premier refuge à vendre pour financer une vraie idée. La vente libère 501 $ dans ce cycle.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "GLD",
       "poids_pct": 0.0,
       "raison": "Refuge à l'équilibre et en repli aujourd'hui (-0,71 %). Avec SGOV, sa vente porte la marge au-dessus du plancher de cash à environ 1 080 $, de quoi ouvrir VST à environ 10 %.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      }
     ]
    },
    "gestion_positions": {
     "par": "claude",
     "revue": [
      {
       "symbol": "TSLA",
       "avis": "garder",
       "raison": "La position gagne +8 % à J4/7 et les nouvelles restent porteuses (feu vert suisse, robotaxi en Arizona). En revanche, le titre a été rejeté à 406 $ et fait moins bien que le SPY depuis l'ouverture (-1,92 % contre -0,25 %). Le filet à 4 % verrouille déjà environ +6,9 % : on laisse courir, sans rien a",
       "consigne_garde": {
        "reveil_si": "Annonce d'une enquête ou d'une suspension réglementaire liée aux incidents Cybercab ou robotaxi.",
        "prix_haut": null,
        "prix_bas": null
       }
      },
      {
       "symbol": "CTRI",
       "avis": "garder",
       "raison": "La position gagne +5,8 % et le titre tient au-dessus de l'ancienne résistance de 24,18 $, sur ses plus hauts du jour. L'objectif UBS de 29 $ laisse de la marge. Le filet à 3,5 % protège déjà environ +2,5 %.",
       "consigne_garde": {
        "reveil_si": "Annonce d'une émission d'actions, d'une nouvelle vente d'initié significative ou d'une dégradation d'analyste.",
        "prix_haut": null,
        "prix_bas": null
       }
      },
      {
       "symbol": "KMX",
       "avis": "garder",
       "raison": "Le titre est à J2 : le double relèvement JPM/UBS (objectif 70 $) n'est pas invalidé, malgré une journée faible (-1,28 % dans un marché en hausse). Le risque est limité : le filet à 58,48 $ coupe à environ -1,2 % de l'entrée, soit à peu près au niveau où le gap serait refermé (58,4 $).",
       "consigne_garde": {
        "reveil_si": "Dégradation d'analyste, ou nouvelle négative sur le portefeuille de crédit auto non-prime de CarMax.",
        "prix_haut": null,
        "prix_bas": null
       }
      },
      {
       "symbol": "RKLB",
       "avis": "garder",
       "raison": "La position gagne +2,8 % à J2. Le titre a marqué un nouveau plus haut à 65 $, puis a reculé à 61 $ avec un fort volume : ce rejet est à surveiller. Mais le compartiment spatial reste porteur (ASTS +15 %), et le filet à 60,61 $ garantit une sortie en gain si le recul continue.",
       "consigne_garde": {
        "reveil_si": "Échec de lancement, augmentation de capital annoncée, ou effondrement simultané du panier spatial (ASTS, RKLB, VOYG).",
        "prix_haut": null,
        "prix_bas": null
       }
      },
      {
       "symbol": "ALM",
       "avis": "garder",
       "raison": "Position ouverte aujourd'hui, à l'équilibre (-0,24 %). La thèse (usine de tungstène de Sangdong en régime stable, puis expansion en phase II) est intacte et se joue sur plusieurs séances.",
       "consigne_garde": {
        "reveil_si": "Incident opérationnel à Sangdong ou annonce d'un placement d'actions dilutif.",
        "prix_haut": null,
        "prix_bas": null
       }
      },
      {
       "symbol": "SGOV",
       "avis": "vendre",
       "raison": "C'est le refuge à vendre en premier. Le cash (17,4 %) est collé au plancher de 15 %, alors qu'une place reste libre et que le jour offre de vraies idées (nucléaire VST/XE avec Amazon, défense KRMN/ESLT). Cette vente libère 501 $ dans ce cycle."
      },
      {
       "symbol": "GLD",
       "avis": "vendre",
       "raison": "C'est le deuxième refuge à vendre, à l'équilibre (-0,1 %) et en repli aujourd'hui. Avec SGOV, il porte la marge disponible au-dessus du plancher de cash à environ 1 080 $, soit de quoi financer une vraie position d'environ 10 %."
      },
      {
       "symbol": "SPY",
       "avis": "garder",
       "raison": "C'est le socle refuge : +5,3 % dans un marché porteur. On le conserve par défaut, et on ne le vendra que si une deuxième idée du jour exige plus de cash."
      }
     ],
     "ventes": [
      {
       "symbol": "SGOV",
       "avis": "vendre",
       "raison": "C'est le refuge à vendre en premier. Le cash (17,4 %) est collé au plancher de 15 %, alors qu'une place reste libre et que le jour offre de vraies idées (nucléaire VST/XE avec Amazon, défense KRMN/ESLT). Cette vente libère 501 $ dans ce cycle."
      },
      {
       "symbol": "GLD",
       "avis": "vendre",
       "raison": "C'est le deuxième refuge à vendre, à l'équilibre (-0,1 %) et en repli aujourd'hui. Avec SGOV, il porte la marge disponible au-dessus du plancher de cash à environ 1 080 $, soit de quoi financer une vraie position d'environ 10 %."
      }
     ],
     "prolongations_demandees": []
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "confiance": 7
      },
      {
       "action": "vendre",
       "symbol": "GLD",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "VST",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "TSLA",
       "poids_pct": 11.5,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "CTRI",
       "poids_pct": 10.3,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "RKLB",
       "poids_pct": 10.7,
       "confiance": 4
      },
      {
       "action": "garder",
       "symbol": "KMX",
       "poids_pct": 10.9,
       "confiance": 4
      },
      {
       "action": "garder",
       "symbol": "ALM",
       "poids_pct": 10.0,
       "confiance": 4
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 21.0,
       "confiance": 6
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 0.0,
        "raison": "C'est le premier refuge à vendre pour financer une vraie idée. La vente libère 501 $ dans ce cycle.",
        "horizon_jours": 0,
        "confiance": 7,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "GLD",
        "poids_pct": 0.0,
        "raison": "Refuge à l'équilibre et en repli aujourd'hui (-0,71 %). Avec SGOV, sa vente porte la marge au-dessus du plancher de cash à environ 1 080 $, de quoi ouvrir VST à environ 10 %.",
        "horizon_jours": 0,
        "confiance": 6,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-21_2025",
   "timestamp": "2026-12-21T20:25:31.824972+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Le SPY est à +0,54 % mais plat depuis l'ouverture, après environ +5,5 % en trois séances, tandis que le compartiment à fort bêta s'envole (une dizaine de titres de la sélection entre +8 % et +17 %) et que les cryptos perdent 5 % sur la tension Iran/États-Unis. Nos statistiques, encore exploratoires, pénalisent la poursuite des hausses de 8 % et plus avec news (-3,3 % à J+1) et favorisent les hausses de 3 à 8 % avec news fraîche (+1,5 %). Je recycle donc KMX, dont le catalyseur est épuisé, et le SGOV vers deux titres de ce second groupe dans deux familles différentes (VST, HOOD), sans courir après ASTS, RBLX, AGLT ou RIVN, et sans crypto (aucune baisse de 10 %, aucune hype identifiée).",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "KMX",
       "poids_pct": 0.0,
       "raison": "Le titre perd 1,7 % depuis l'ouverture dans un marché plat et une séance porteuse pour l'auto (F +4,9 %), deux séances après le double relèvement : le catalyseur est épuisé et le cours revient vers le comblement du gap (58,4 $), à 1,1 % du filet. L'exécution à 59,18 $ dépassait déjà la limite impérative de 57,95 $ ; je libère la place pour un catalyseur plus frais.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "raison": "Vente du refuge monétaire en premier, comme prévu au mandat, pour financer les deux achats ; le cash reste vers 17-18 % après opérations.",
       "horizon_jours": 0,
       "confiance": 8,
       "categorie": "autre"
      }
     ]
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "KMX",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "confiance": 8
      },
      {
       "action": "acheter",
       "symbol": "VST",
       "poids_pct": 11.7,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "HOOD",
       "poids_pct": 11.7,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "TSLA",
       "poids_pct": 0.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "CTRI",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "ALM",
       "poids_pct": 0.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 0.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 0.0,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "KMX",
        "poids_pct": 0.0,
        "raison": "Le titre perd 1,7 % depuis l'ouverture dans un marché plat et une séance porteuse pour l'auto (F +4,9 %), deux séances après le double relèvement : le catalyseur est épuisé et le cours revient vers le comblement du gap (58,4 $), à 1,1 % du filet. L'exécution à 59,18 $ dépassait déjà la limite impérative de 57,95 $ ; je libère la place pour un catalyseur plus frais.",
        "horizon_jours": 0,
        "confiance": 6,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 0.0,
        "raison": "Vente du refuge monétaire en premier, comme prévu au mandat, pour financer les deux achats ; le cash reste vers 17-18 % après opérations.",
        "horizon_jours": 0,
        "confiance": 8,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-22_0509",
   "timestamp": "2026-12-22T05:09:07.863832+00:00",
   "president": "claude",
   "declencheur": "réunion d'urgence : ONDO/USD -19.2 % en 24 h (seuil crypto : 10 %), Bourse fermée",
   "modeles": null,
   "steps": {
    "decision_commune": {
     "resume": "Aucune des cinq cryptos ne présente un signal exploitable : pas de baisse d'au moins 10% en 24 h (donc pas de rebond statistique à jouer), et pas de hype avec cause identifiée. Ce sont des replis modestes (-1% à -4%) après une semaine de hausse (+4% à +14%), et les titres du jour (sécurité quantique d'Ethereum, évaluation de risque des fonds Solana, réglementation) n'expliquent aucun de ces mouvements. Acheter ici reviendrait à courir après une hausse hebdomadaire de cause inconnue, sans surveillance pendant la nuit, dans un marché de fond baissier : je ne prends aucune position crypto.",
     "ordres": []
    },
    "analyse_claude": {
     "propositions": []
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": []
    },
    "verification": {
     "ok": null
    }
   }
  },
  {
   "id": "2026-12-22_1410",
   "timestamp": "2026-12-22T14:10:50.386236+00:00",
   "president": "claude",
   "declencheur": "réunion de pré-ouverture — ordres exécutés à la cloche",
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Le SPY est à l'arrêt en pré-ouverture, la tech et les semi-conducteurs sont sous pression (projet de loi américain sur les puces, INTC à -3,8 % malgré une bonne nouvelle) et la semaine de Noël s'annonce pauvre en volumes. Je sors les deux lignes dont le catalyseur est consommé (TSLA au contact de son filet, KMX jamais validée) et je redéploie vers trois catalyseurs datés de moins de 24 h, dans trois familles différentes : AMRZ (Elliott), GILD (feu vert FDA) et PBF (soutien fédéral). Chaque achat porte une limite de prix impérative, parce que nos achats sur gap d'ouverture ont jusqu'ici mal tourné. J'écarte VOYG (contrat NASA tombé 30 minutes avant l'ouverture après +25 % en cinq séances), ASTS (repli hier malgré l'annonce majeure) et toute crypto (ni rebond ni hype identifiable).",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "TSLA",
       "poids_pct": 0.0,
       "raison": "Le dernier cours (389,55 $) est déjà sous le filet (389,95 $), les bonnes nouvelles s'accumulent sans faire monter le titre et JPMorgan vise 385 $. J'encaisse environ +6,8 % plutôt que de subir un gap sous le filet.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "prise_de_profit"
      },
      {
       "action": "vendre",
       "symbol": "KMX",
       "poids_pct": 0.0,
       "raison": "La dérive attendue après résultats ne s'est pas produite : -2 % hier pendant que l'automobile montait, et l'achat avait été exécuté au-dessus de la limite fixée. Le filet n'est qu'à 0,8 %, je libère la ligne pour des catalyseurs frais.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 3.0,
       "raison": "Vente partielle de 8 parts sur 11 (environ 800 $) pour financer les trois achats en gardant plus de 15 % de cash. Le SGOV est le premier refuge à vendre quand de vraies idées apparaissent.",
       "horizon_jours": 0,
       "confiance": 8,
       "categorie": "autre"
      }
     ]
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "TSLA",
       "poids_pct": 0.0,
       "confiance": 7
      },
      {
       "action": "vendre",
       "symbol": "KMX",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 3.0,
       "confiance": 8
      },
      {
       "action": "acheter",
       "symbol": "AMRZ",
       "poids_pct": 11.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "GILD",
       "poids_pct": 12.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "PBF",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "CTRI",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "ALM",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 21.0,
       "confiance": 6
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "TSLA",
        "poids_pct": 0.0,
        "raison": "Le dernier cours (389,55 $) est déjà sous le filet (389,95 $), les bonnes nouvelles s'accumulent sans faire monter le titre et JPMorgan vise 385 $. J'encaisse environ +6,8 % plutôt que de subir un gap sous le filet.",
        "horizon_jours": 0,
        "confiance": 7,
        "categorie": "prise_de_profit"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "KMX",
        "poids_pct": 0.0,
        "raison": "La dérive attendue après résultats ne s'est pas produite : -2 % hier pendant que l'automobile montait, et l'achat avait été exécuté au-dessus de la limite fixée. Le filet n'est qu'à 0,8 %, je libère la ligne pour des catalyseurs frais.",
        "horizon_jours": 0,
        "confiance": 6,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 3.0,
        "raison": "Vente partielle de 8 parts sur 11 (environ 800 $) pour financer les trois achats en gardant plus de 15 % de cash. Le SGOV est le premier refuge à vendre quand de vraies idées apparaissent.",
        "horizon_jours": 0,
        "confiance": 8,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-22_1510",
   "timestamp": "2026-12-22T15:10:51.329105+00:00",
   "president": "claude",
   "declencheur": "réunion d'urgence convoquée par le veilleur : ALM, position du portefeuille, a pris +4,08% depuis le dernier passage (+4,52% sur la journée) et remonte de près de 5% depuis le plus bas de l'heure, au-delà du seuil de ±3%. Son gain atteint +5,8% alors que le filet courtier est à 8,10 $, loin sous le cours : le comité doit décider d'encaisser ou de tenir. SIF (+46%) a déjà fait son mouvement avant l'ouverture (+0,46% depuis l'ouverture) et n'est pas une opportunité accessible.",
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Marché en repli modéré (SPY -0,7 %) avec une rotation nette : la tech et les semi-conducteurs décrochent (INTC -6 % malgré une news en apparence positive, sur fond de projet de loi américain sur les puces), tandis que la santé, l'énergie et les matériaux critiques montent. Deux catalyseurs frais et datés de ce matin justifient de déployer SGOV : l'approbation FDA de GILD et l'entrée d'Elliott chez AMRZ, deux thèses indépendantes de la tech. J'écarte l'énergie et les tankers (XOM, CVX, SHEL, FRO, TRMD : déjà +8 à +20 % en 5 séances sans cause identifiable dans le dossier), MP (+14 % sans news, trop volatil pour un stop à 7 %) et VSNT (prise de participation dont le prix est inconnu, réaction tiède). Aucune crypto : ni rebond ni hype crédible.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "raison": "Refuge à vendre en premier : libère environ 2 207 $ pour financer GILD et AMRZ dans ce cycle. Le cash reste vers 18 % après les achats.",
       "horizon_jours": 0,
       "confiance": 8,
       "categorie": "autre"
      }
     ]
    },
    "gestion_positions": {
     "par": "claude",
     "revue": [
      {
       "symbol": "ALM",
       "avis": "garder",
       "raison": "Position à J+1, +5,6 %, et le titre prend encore +4,8 % depuis l'ouverture dans un marché en baisse : la news Sangdong (régime stable de l'usine, parue le 21/12) agit toujours. La thèse n'est pas invalidée, l'échéance est loin et il n'y a pas de résultats imminents au dossier.",
       "consigne_garde": {
        "reveil_si": "Annonce d'une augmentation de capital ou d'un placement d'actions Almonty, ou news négative sur Sangdong ou le tungstène.",
        "prix_haut": 9.2,
        "prix_bas": null
       }
      },
      {
       "symbol": "CTRI",
       "avis": "garder",
       "raison": "Séance 5 sur 7, +5,4 %, la cassure des 24,18 $ tient et le repli du jour (-0,9 %) suit simplement le marché (SPY -0,7 %). Le filet déjà resserré à 3,5 % (24,84 $) protège l'essentiel du gain ; sans reprise de dynamique d'ici l'échéance, on sortira plutôt que de prolonger.",
       "consigne_garde": {
        "reveil_si": "Nouvelle vente d'initié significative, placement secondaire d'actions ou abaissement de recommandation sur Centuri.",
        "prix_haut": 26.3,
        "prix_bas": null
       }
      },
      {
       "symbol": "GLD",
       "avis": "garder",
       "raison": "Refuge, cash parqué et diversifiant, à l'équilibre. Pas besoin de le vendre tant que SGOV suffit à financer les idées du jour."
      },
      {
       "symbol": "IEF",
       "avis": "garder",
       "raison": "Refuge obligataire stable (+0,1 % aujourd'hui), utile dans un marché actions nerveux. SGOV part en premier pour financer les achats."
      },
      {
       "symbol": "SGOV",
       "avis": "vendre",
       "raison": "Le desk n'a que 2 vraies positions et environ 480 $ de cash libre au-dessus du minimum de 15 %, alors que des catalyseurs frais existent aujourd'hui (GILD approbation FDA, AMRZ entrée d'Elliott). SGOV est le refuge à vendre en premier : sa vente libère environ 2 200 $ dans ce cycle, de quoi financer"
      },
      {
       "symbol": "SPY",
       "avis": "garder",
       "raison": "Refuge actions à +4,8 %. Le repli du jour (-0,7 %) est ordinaire et SGOV suffit à couvrir le besoin de cash ; c'est le prochain refuge à vendre si d'autres idées se présentent."
      }
     ],
     "ventes": [
      {
       "symbol": "SGOV",
       "avis": "vendre",
       "raison": "Le desk n'a que 2 vraies positions et environ 480 $ de cash libre au-dessus du minimum de 15 %, alors que des catalyseurs frais existent aujourd'hui (GILD approbation FDA, AMRZ entrée d'Elliott). SGOV est le refuge à vendre en premier : sa vente libère environ 2 200 $ dans ce cycle, de quoi financer"
      }
     ],
     "prolongations_demandees": []
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "confiance": 8
      },
      {
       "action": "acheter",
       "symbol": "GILD",
       "poids_pct": 11.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "AMRZ",
       "poids_pct": 11.5,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "ALM",
       "poids_pct": 10.6,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "CTRI",
       "poids_pct": 10.3,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 21.0,
       "confiance": 6
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 0.0,
        "raison": "Refuge à vendre en premier : libère environ 2 207 $ pour financer GILD et AMRZ dans ce cycle. Le cash reste vers 18 % après les achats.",
        "horizon_jours": 0,
        "confiance": 8,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-22_1740",
   "timestamp": "2026-12-22T17:40:31.055937+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-opus-5-5",
    "gpt": "gpt-6.2-sol"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Le marché recule modérément (SPY -0,84 %), pénalisé par les semi-conducteurs (INTC -6 % malgré une news positive). L'argent tourne vers l'énergie et le transport maritime pétrolier (NAT, DHT, TRMD, SHEL et VIST en hausse ensemble) et vers les valeurs défensives à catalyseur propre (GILD, Santé). Le portefeuille n'a qu'une seule vraie position et près de 30 % de cash. Je déploie sur trois thèses décorrélées, chacune portée par une news datée : approbation FDA, prise de participation d'un activiste, achat d'initié dans un secteur en hausse en bloc. Je les finance en vendant du SGOV, sans rien acheter dans la tech en baisse.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 6.0,
       "raison": "Vendre 16 parts, soit environ 1 605 $, pour financer les trois achats en gardant au moins 15 % de cash. SGOV est le refuge à céder en premier.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "autre"
      }
     ]
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "garder",
       "symbol": "CTRI",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 6.0,
       "confiance": 7
      },
      {
       "action": "acheter",
       "symbol": "GILD",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "AMRZ",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "NAT",
       "poids_pct": 10.0,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 6.0,
        "raison": "Vendre 16 parts, soit environ 1 605 $, pour financer les trois achats en gardant au moins 15 % de cash. SGOV est le refuge à céder en premier.",
        "horizon_jours": 0,
        "confiance": 7,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-22_2024",
   "timestamp": "2026-12-22T20:24:29.587900+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Le SPY recule de 0,59 % (semi-conducteurs en baisse, attente du chiffre d'inflation, semaine de fêtes à faible volume) : c'est une respiration, pas un contexte hostile. Le desk n'a qu'une position hors refuges et 30 % de cash, je déploie donc sur trois catalyseurs datés du jour dans trois familles différentes : AMRZ (entrée d'Elliott), GILD (approbation FDA) et VIST (incitations fiscales Vaca Muerta), financés par la vente de SGOV. J'écarte les hausses déjà étirées sans news (MP, BAND, AVEX, NAT, TRMD), INTC qui baisse malgré une bonne nouvelle et MRNA qui rend son gap ; aucune crypto, faute de rebond ou de hype crédible.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "raison": "Vendre les 22 parts (environ 2 207 $) pour financer les trois achats. Le cash resterait vers 17-18 % après exécution, au-dessus du plancher de 15 %.",
       "horizon_jours": 0,
       "confiance": 8,
       "categorie": "autre"
      }
     ]
    },
    "gestion_positions": {
     "par": "claude",
     "revue": [
      {
       "symbol": "CTRI",
       "avis": "garder",
       "raison": "La thèse technique tient : le titre reste au-dessus de la cassure des 24,18 $, à +5,6 %, et son recul du jour (-0,59 %) est exactement celui du SPY. Il n'est qu'à la 5e séance sur 7, sans résultats annoncés, et le desk n'a qu'une seule position hors refuges, donc aucune rotation ne justifie de la so",
       "consigne_garde": {
        "reveil_si": "Une news négative propre à CTRI (dégradation d'analyste, placement d'actions, nouvelle vente d'initié importante) ou une accélération vers 26,60 $ qui poserait la question d'une prise de profit.",
        "prix_haut": 26.6,
        "prix_bas": null
       }
      },
      {
       "symbol": "GLD",
       "avis": "garder",
       "raison": "Refuge de diversification, petite ligne de 6,4 % quasi à l'équilibre. Le cash libre et SGOV suffisent à financer les idées du jour, inutile d'y toucher."
      },
      {
       "symbol": "IEF",
       "avis": "garder",
       "raison": "Refuge obligataire stable, sous son plafond de 15 %. SGOV part en premier pour libérer du cash, IEF reste parqué par défaut."
      },
      {
       "symbol": "SGOV",
       "avis": "vendre",
       "raison": "Le desk n'a qu'une vraie position pour une cible de 3 à 6, et plusieurs idées à catalyseur frais se présentent aujourd'hui (AMRZ avec l'entrée d'Elliott, GILD avec l'approbation FDA, VIST, KMPR). Le cash libre au-dessus du plancher de 15 % ne finance qu'une ligne à 12 % ; vendre SGOV, refuge à sorti"
      },
      {
       "symbol": "SPY",
       "avis": "garder",
       "raison": "Refuge actions à +4,95 %, à 21 % du portefeuille sous son plafond de 35 %. Le repli du jour (-0,59 %) est ordinaire et le besoin de cash est couvert par SGOV."
      }
     ],
     "ventes": [
      {
       "symbol": "SGOV",
       "avis": "vendre",
       "raison": "Le desk n'a qu'une vraie position pour une cible de 3 à 6, et plusieurs idées à catalyseur frais se présentent aujourd'hui (AMRZ avec l'entrée d'Elliott, GILD avec l'approbation FDA, VIST, KMPR). Le cash libre au-dessus du plancher de 15 % ne finance qu'une ligne à 12 % ; vendre SGOV, refuge à sorti"
      }
     ],
     "prolongations_demandees": []
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "confiance": 8
      },
      {
       "action": "acheter",
       "symbol": "AMRZ",
       "poids_pct": 12.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "GILD",
       "poids_pct": 11.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "VIST",
       "poids_pct": 11.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "CTRI",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 21.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 10.5,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 6.5,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 0.0,
        "raison": "Vendre les 22 parts (environ 2 207 $) pour financer les trois achats. Le cash resterait vers 17-18 % après exécution, au-dessus du plancher de 15 %.",
        "horizon_jours": 0,
        "confiance": 8,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-23_1410",
   "timestamp": "2026-12-23T14:10:37.300733+00:00",
   "president": "claude",
   "declencheur": "réunion de pré-ouverture — ordres exécutés à la cloche",
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Marché porteur mais sans impulsion ce matin (SPY à 728,88 $, +0,04 % en pré-ouverture) : la veille, les semi-conducteurs IA ont été purgés sans cause connue et NVDA ne réagit pas au titre SpaceX (-0,27 %), donc je ne l'achète pas. Les fortes hausses du jour (USAR, NUAI, UUUU, MP, FLO, AGLT) sont déjà faites, et nos statistiques sur ce profil sont nettement négatives (-3 à -6 points à J+3) : je ne les poursuis pas. Je déploie le cash excédentaire sur deux dossiers à catalyseur daté et non étirés (AMRZ, BA) et un peu plus de SPY, financés en partie par SGOV ; zéro crypto, faute de rebond à jouer et avec le pont de Noël sans surveillance.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 8.0,
       "raison": "Vente PARTIELLE de 14 parts sur 22 (environ 1 404 $) pour financer AMRZ, BA et SPY en gardant le cash au-dessus de 15 %. Il reste 8 parts, soit environ 8 % du portefeuille.",
       "horizon_jours": 1,
       "confiance": 8,
       "categorie": "autre"
      }
     ]
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "acheter",
       "symbol": "AMRZ",
       "poids_pct": 11.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "BA",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "SPY",
       "poids_pct": 28.4,
       "confiance": 6
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 8.0,
       "confiance": 8
      },
      {
       "action": "garder",
       "symbol": "CTRI",
       "poids_pct": 10.3,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 8.0,
        "raison": "Vente PARTIELLE de 14 parts sur 22 (environ 1 404 $) pour financer AMRZ, BA et SPY en gardant le cash au-dessus de 15 %. Il reste 8 parts, soit environ 8 % du portefeuille.",
        "horizon_jours": 1,
        "confiance": 8,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-23_1731",
   "timestamp": "2026-12-23T17:31:43.622916+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-opus-5-5",
    "gpt": "gpt-6.2-sol"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Marché porteur et calme à l'approche de Noël : SPY +0,27 %, demi-séance le 24 et Bourse fermée le 25. La saisonnalité est plutôt favorable mais la liquidité va être faible. Le thème terres rares (MP, USAR, UUUU) est très étiré et nos statistiques pénalisent les titres déjà montés de plus de 8 % avec news (-3,9 points à J+1) : je ne les poursuis pas. Je privilégie des catalysteurs datés et concrets sur des titres non étirés : NVDA, encore 15 % sous son plus haut de 20 séances, avec une commande SpaceX potentielle de 250 Md$ ; BA, sur une commande ferme et un contrat militaire ; BWXT, sur un rachat d'actions. Le tout est financé par SGOV et par la sortie de CTRI, arrivée à échéance sans avance sur le marché.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "CTRI",
       "poids_pct": 0.0,
       "raison": "6e séance sur 7, aucune news, et un gain de +5,56 % identique à celui du SPY sur la période : la thèse propre au titre ne rapporte rien. J'encaisse plutôt que de dépendre du filet pendant la semaine de Noël.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "prise_de_profit"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "raison": "Refuge quasi-cash vendu en premier pour financer trois vraies idées, conformément au mandat. Le cash restera au-dessus de 15 % après les achats.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "autre"
      }
     ]
    },
    "gestion_positions": {
     "par": "claude",
     "revue": [
      {
       "symbol": "CTRI",
       "avis": "vendre",
       "raison": "La position arrive à échéance (5e-6e séance sur 7, avec la demi-séance du 24 et la fermeture du 25) et n'a aucune dynamique propre : séance plate, aucune news depuis le relèvement UBS du 14/12. Son gain de +5,56 % ne dépasse que d'environ 0,1 point celui du SPY sur la même période (+5,45 %), donc la"
      },
      {
       "symbol": "SGOV",
       "avis": "garder",
       "raison": "Refuge monétaire assimilable à du cash, sans thèse ni limite de durée. Je le garde par défaut, et ce sera le premier vendu si le comité finance un achat au-delà du cash disponible."
      },
      {
       "symbol": "SPY",
       "avis": "garder",
       "raison": "Refuge actions à +5,45 % dans un marché porteur et calme (+0,27 % aujourd'hui) : il reste la bonne exposition par défaut à l'indice. Je le vendrai après SGOV si une idée nettement meilleure a besoin de cash."
      },
      {
       "symbol": "IEF",
       "avis": "garder",
       "raison": "Refuge obligataire stable (-0,06 %) qui diversifie face au SPY. Je n'ai aucun besoin de cash prioritaire à couvrir avant d'avoir vendu SGOV."
      },
      {
       "symbol": "GLD",
       "avis": "garder",
       "raison": "Refuge or quasi inchangé (-0,33 %), dont le poids (~6,4 %) reste sous le plafond de 10 %. Je le garde comme diversification tant qu'aucune idée ne réclame plus de cash que SGOV ne peut en libérer."
      }
     ],
     "ventes": [
      {
       "symbol": "CTRI",
       "avis": "vendre",
       "raison": "La position arrive à échéance (5e-6e séance sur 7, avec la demi-séance du 24 et la fermeture du 25) et n'a aucune dynamique propre : séance plate, aucune news depuis le relèvement UBS du 14/12. Son gain de +5,56 % ne dépasse que d'environ 0,1 point celui du SPY sur la même période (+5,45 %), donc la"
      }
     ],
     "prolongations_demandees": []
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "CTRI",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "confiance": 7
      },
      {
       "action": "acheter",
       "symbol": "NVDA",
       "poids_pct": 20.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "BA",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "BWXT",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 21.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 13.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 6.0,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "CTRI",
        "poids_pct": 0.0,
        "raison": "6e séance sur 7, aucune news, et un gain de +5,56 % identique à celui du SPY sur la période : la thèse propre au titre ne rapporte rien. J'encaisse plutôt que de dépendre du filet pendant la semaine de Noël.",
        "horizon_jours": 0,
        "confiance": 6,
        "categorie": "prise_de_profit"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 0.0,
        "raison": "Refuge quasi-cash vendu en premier pour financer trois vraies idées, conformément au mandat. Le cash restera au-dessus de 15 % après les achats.",
        "horizon_jours": 0,
        "confiance": 7,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-23_2025",
   "timestamp": "2026-12-23T20:25:33.061479+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Le marché reste porteur (SPY +0,6 %, environ +6 % en une semaine) à la veille d'une séance écourtée puis d'un jour férié. Le thème terres rares/uranium (USAR, MP, UUUU) en est à sa troisième séance de hausse sans news : nos statistiques sur les titres déjà montés de 8 % ou plus (-3,1 points à J+3) disent de ne pas courir après. Je déploie le SGOV sur trois thèses distinctes, non étirées, avec un fait daté de moins de 24 h (NVDA, BWXT, VERA), et je garde SPY, GLD, IEF et CTRI. Aucune crypto : il n'y a ni rebond après forte baisse ni hype expliquée, et les titres sur le BTC parlent d'inflation et de couvertures à la baisse.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "raison": "Refuge monétaire vendu en entier (environ 2 508 $) pour financer les trois achats, comme le prévoit le mandat. Le cash reste au-dessus de 15 % après exécution.",
       "horizon_jours": 0,
       "confiance": 9,
       "categorie": "autre"
      }
     ]
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "confiance": 9
      },
      {
       "action": "acheter",
       "symbol": "NVDA",
       "poids_pct": 13.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "BWXT",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "VERA",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "CTRI",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 0.0,
       "confiance": 6
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 0.0,
        "raison": "Refuge monétaire vendu en entier (environ 2 508 $) pour financer les trois achats, comme le prévoit le mandat. Le cash reste au-dessus de 15 % après exécution.",
        "horizon_jours": 0,
        "confiance": 9,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-24_0800",
   "timestamp": "2026-12-24T08:00:51.440325+00:00",
   "president": "claude",
   "declencheur": "réunion d'urgence : LDO/USD +10.1 % en 24 h (seuil crypto : 10 %), Bourse fermée",
   "modeles": null,
   "steps": {
    "decision_commune": {
     "resume": "Contexte macro hostile pour la crypto : Bitcoin retombé de 60 000 $ vers 47 000 $, inflation US qui ravive les anticipations de hausse de taux, BTC en triangle serré qui peut casser dans les deux sens. Aucune crypto de la liste n'est en forte baisse (pas de rebond statistique à jouer), et les hausses sont sans cause identifiée (LDO +10 %, UNI, HYPE) ou portées par des nouvelles sans catalyseur daté à court terme (ETH : mise à jour post-quantique, catalyseurs 2027). À la veille de Noël, avec une liquidité réduite et plusieurs jours sans surveillance, je n'achète rien.",
     "ordres": []
    },
    "analyse_claude": {
     "propositions": []
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": []
    },
    "verification": {
     "ok": null
    }
   }
  },
  {
   "id": "2026-12-24_1410",
   "timestamp": "2026-12-24T14:10:33.726320+00:00",
   "president": "claude",
   "declencheur": "réunion de pré-ouverture — ordres exécutés à la cloche",
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Marché porteur (SPY +6 % en six séances, trêve commerciale USA-Chine), mais séance écourtée du 24/12 puis trois jours de fermeture : je privilégie les catalyseurs datés et j'impose des limites d'ouverture strictes. Nos statistiques montrent que les titres sans news font moins bien que l'indice, donc je garde SPY à 21 % et ne prends que deux dossiers à news fraîche (VG, SGRY) plus une cassure avec volume (EMBJ). Aucune crypto : les hausses de 3 à 6 % n'ont pas de cause précise, LDO à +12 % non plus, et il faudrait les porter près de quatre jours sans surveillance.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "CTRI",
       "poids_pct": 0.0,
       "raison": "Septième séance, donc échéance atteinte, à +6,9 % dont l'essentiel vient du marché (environ 1,5 point d'avance sur le SPY). Aucun catalyseur concret ne justifie une prolongation (relèvement UBS du 14/12 déjà ancien) : j'encaisse comme prévu.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "prise_de_profit"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 10.7,
       "raison": "VENTE PARTIELLE : 14 parts sur 25 (environ 1 405 $), poids résiduel visé d'environ 10,7 %. Elle finance les trois achats en gardant le cash autour de 16 % ; SGOV est le premier refuge à vendre selon le mandat.",
       "horizon_jours": 0,
       "confiance": 8,
       "categorie": "autre"
      }
     ]
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "CTRI",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 10.7,
       "confiance": 8
      },
      {
       "action": "acheter",
       "symbol": "VG",
       "poids_pct": 12.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "SGRY",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "EMBJ",
       "poids_pct": 10.0,
       "confiance": 4
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 21.4,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 13.2,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 6.5,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "CTRI",
        "poids_pct": 0.0,
        "raison": "Septième séance, donc échéance atteinte, à +6,9 % dont l'essentiel vient du marché (environ 1,5 point d'avance sur le SPY). Aucun catalyseur concret ne justifie une prolongation (relèvement UBS du 14/12 déjà ancien) : j'encaisse comme prévu.",
        "horizon_jours": 0,
        "confiance": 6,
        "categorie": "prise_de_profit"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 10.7,
        "raison": "VENTE PARTIELLE : 14 parts sur 25 (environ 1 405 $), poids résiduel visé d'environ 10,7 %. Elle finance les trois achats en gardant le cash autour de 16 % ; SGOV est le premier refuge à vendre selon le mandat.",
        "horizon_jours": 0,
        "confiance": 8,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-24_1725",
   "timestamp": "2026-12-24T17:25:35.035816+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Le marché est porteur (SPY +0,78 %, au plus haut du jour, +6,8 % depuis le 16/12), mais la séance précède Noël et toute entrée se porte jusqu'à la prochaine séance sans surveillance. Nos propres statistiques, encore préliminaires, montrent que poursuivre les hausses sans cause fait moins bien que l'indice : j'écarte donc RPD, XE, ASST, TPR et GNRC. Je sors CTRI à l'échéance et je déploie sur trois thèses distinctes, non surétendues et avec cause identifiée, en gardant les refuges ; pas de crypto, la hausse du bitcoin vers 50 000 $ étant à porter trop longtemps sans surveillance.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "CTRI",
       "poids_pct": 0.0,
       "raison": "Position à l'échéance sans catalyseur propre : le gain de +7,0 % vient presque entièrement du marché (SPY +6,8 % sur la période) et le titre fait moins bien que l'indice aujourd'hui (+0,14 % contre +0,78 %). J'encaisse plutôt que de laisser le filet à 24,84 $ décider.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "prise_de_profit"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 13.6,
       "raison": "Vente PARTIELLE de 14 parts sur 25 (environ 1 405 $), 11 parts conservées. Elle finance les trois achats en laissant environ 17 % de cash, le refuge monétaire étant le premier à mobiliser.",
       "horizon_jours": 0,
       "confiance": 8,
       "categorie": "autre"
      }
     ]
    },
    "gestion_positions": {
     "par": "claude",
     "revue": [
      {
       "symbol": "CTRI",
       "avis": "vendre",
       "raison": "La position arrive à échéance à la prochaine séance, sans catalyseur propre pour justifier une prolongation : le gain de +7,0 % vient presque entièrement du marché (SPY +6,8 % sur la même période) et le titre fait moins bien que l'indice aujourd'hui (+0,14 % contre +0,78 %). J'encaisse avant le long"
      },
      {
       "symbol": "GLD",
       "avis": "garder",
       "raison": "Refuge gardé par défaut : le desk a déjà 24 % de cash, plus le produit de la vente de CTRI, donc aucun besoin de financement à couvrir. À vendre après SGOV si une vraie idée demande davantage."
      },
      {
       "symbol": "IEF",
       "avis": "garder",
       "raison": "Refuge obligataire stable (-0,06 %), gardé par défaut : le cash disponible suffit à financer une idée du jour sans y toucher."
      },
      {
       "symbol": "SGOV",
       "avis": "garder",
       "raison": "Quasi-cash, gardé par défaut. C'est le premier refuge à vendre si les achats du jour dépassent le cash excédentaire."
      },
      {
       "symbol": "SPY",
       "avis": "garder",
       "raison": "Refuge actions dans un marché porteur (SPY +0,78 %, au plus haut du jour), gardé par défaut : pas de besoin de cash à couvrir pour l'instant."
      }
     ],
     "ventes": [
      {
       "symbol": "CTRI",
       "avis": "vendre",
       "raison": "La position arrive à échéance à la prochaine séance, sans catalyseur propre pour justifier une prolongation : le gain de +7,0 % vient presque entièrement du marché (SPY +6,8 % sur la même période) et le titre fait moins bien que l'indice aujourd'hui (+0,14 % contre +0,78 %). J'encaisse avant le long"
      }
     ],
     "prolongations_demandees": []
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "CTRI",
       "poids_pct": 0.0,
       "confiance": 7
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 13.6,
       "confiance": 8
      },
      {
       "action": "acheter",
       "symbol": "BILI",
       "poids_pct": 11.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "VG",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "CMPS",
       "poids_pct": 10.0,
       "confiance": 4
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 21.5,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 13.2,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 6.4,
       "confiance": 6
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "CTRI",
        "poids_pct": 0.0,
        "raison": "Position à l'échéance sans catalyseur propre : le gain de +7,0 % vient presque entièrement du marché (SPY +6,8 % sur la période) et le titre fait moins bien que l'indice aujourd'hui (+0,14 % contre +0,78 %). J'encaisse plutôt que de laisser le filet à 24,84 $ décider.",
        "horizon_jours": 0,
        "confiance": 7,
        "categorie": "prise_de_profit"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 13.6,
        "raison": "Vente PARTIELLE de 14 parts sur 25 (environ 1 405 $), 11 parts conservées. Elle finance les trois achats en laissant environ 17 % de cash, le refuge monétaire étant le premier à mobiliser.",
        "horizon_jours": 0,
        "confiance": 8,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-25_1200",
   "timestamp": "2026-12-25T12:00:49.402424+00:00",
   "president": "claude",
   "declencheur": "réunion d'urgence : BAT/USD +13.2 % en 24 h (seuil crypto : 10 %), Bourse fermée",
   "modeles": null,
   "steps": {
    "decision_commune": {
     "resume": "Bitcoin repasse 50 000 $ avec une cause identifiée (282 M$ d'entrées ETF, détente géopolitique, pétrole en baisse) et entraîne tout le marché crypto. Les hausses de BAT, XTZ et XRP sont sans cause propre, et le seul titre sur SOL est négatif (ventes de SOL Strategies). Avocat du diable sur BTC : seuil rond à 50 000 $ testé au plus haut, liquidité de Noël mince, une seule journée d'entrées ETF après une semaine de sorties, interdiction chinoise du minage. La thèse ne tient donc que pour une petite ligne BTC, pas pour la poche entière.",
     "ordres": [
      {
       "action": "acheter",
       "symbol": "BTC/USD",
       "poids_pct": 3.0,
       "raison": "Seule crypto de la liste avec tendance (rang 2) et cause identifiée (entrées ETF, apaisement macro). Taille limitée à 3% car l'achat se fait au plus haut, sur un seuil rond, en liquidité de fête ; c'est aussi l'actif le moins volatil à porter le week-end avec un stop à 12%, à revendre lundi si 50 000 $ ne tient pas.",
       "horizon_jours": 3,
       "confiance": 5,
       "categorie": "momentum_news"
      }
     ]
    },
    "execution": [
     {
      "symbol": "BTC/USD",
      "action": "acheter",
      "notional": 302.95,
      "qty": 0.006018135,
      "stop_bourse": 44299.376,
      "statut": "exécuté",
      "prix_execution": 50340.2
     }
    ],
    "analyse_claude": {
     "propositions": [
      {
       "action": "acheter",
       "symbol": "BTC/USD",
       "poids_pct": 3.0,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": []
    },
    "verification": {
     "ok": null
    }
   }
  },
  {
   "id": "2026-12-28_1410",
   "timestamp": "2026-12-28T14:10:34.555487+00:00",
   "president": "claude",
   "declencheur": "réunion de pré-ouverture — ordres exécutés à la cloche",
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Pré-ouverture nerveuse (SPY -0,44 %, frappe américaine sur Cuba, or et bitcoin en baisse), sans être hostile : je garde les refuges tels quels et je n'augmente pas SPY. Deux thèses seulement ont une cause datée du jour : les terres rares (MP, USAR et UUUU montent ensemble avant l'ouverture, alors qu'un titre de presse évoque un feu vert de Trump à des restrictions sur les puces vers la Chine) et la défense (LHX au plus haut de 20 séances, le matin d'une frappe). Je solde BTC et CTRI comme le recommande le gestionnaire, et j'écarte PWP à la cloche : la rumeur de fusion n'a ni prix ni gap connu, à revoir après la première heure.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "La condition de sortie fixée à l'achat (50 000 $ ne tient pas) est remplie à 48 580 $. Pas de rebond à jouer (-2 % sur 24 h, loin des -10 %), pas de hype identifiée, et Mt. Gox déplace 1,6 Md$ de bitcoin.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "CTRI",
       "poids_pct": 0.0,
       "raison": "Échéance de 7 séances atteinte sans catalyseur propre (dernière news le 14/12) et gain calqué sur celui du SPY. J'encaisse environ +4 % avant que le filet à 24,84 $, tout près du cours, ne le fasse dans une ouverture en baisse.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "prise_de_profit"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 3.0,
       "raison": "Vente PARTIELLE de 3 parts seulement (environ 300 $, les 22 autres sont gardées) pour financer les deux achats en restant au-dessus de 15 % de cash.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "autre"
      }
     ]
    },
    "gestion_positions": {
     "par": "claude",
     "revue": [
      {
       "symbol": "BTC/USD",
       "avis": "vendre",
       "raison": "La condition de sortie fixée à l'achat (« si 50 000 $ ne tient pas ») est remplie : 48 580 $, -3,5 %, dans un contexte de frappe américaine sur Cuba et de transfert de 1,6 Md$ par Mt. Gox. Achat à confiance 5 près du plus haut, sans rebond ni hype identifiée (avis 1/3) : je coupe plutôt que de porte"
      },
      {
       "symbol": "CTRI",
       "avis": "vendre",
       "raison": "Durée limite atteinte et aucun catalyseur concret et daté pour demander une prolongation : la dernière news propre est le relèvement UBS du 14/12, et le gain colle à celui du SPY, sans moteur propre. J'encaisse environ +4 % avant que le filet (24,84 $, tout près du cours) ne le fasse dans un marché "
      },
      {
       "symbol": "GLD",
       "avis": "garder",
       "raison": "Refuge, gardé par défaut. Le cash libéré par CTRI et BTC suffit à financer les idées du jour, et l'or reste une couverture utile en contexte géopolitique tendu."
      },
      {
       "symbol": "IEF",
       "avis": "garder",
       "raison": "Refuge obligataire stable, gardé par défaut. Pas de besoin de cash immédiat qui justifierait de le vendre."
      },
      {
       "symbol": "SGOV",
       "avis": "garder",
       "raison": "Quasi-cash parqué, gardé par défaut. C'est le premier refuge à vendre si une vraie idée du jour demande plus que le cash disponible (environ 3 500 $ après les ventes de CTRI et BTC)."
      },
      {
       "symbol": "SPY",
       "avis": "garder",
       "raison": "Refuge actions à +6,3 %, gardé par défaut. Le repli de -0,44 % en pré-ouverture sur la frappe à Cuba reste ordinaire et ne justifie pas de sortir de l'indice."
      }
     ],
     "ventes": [
      {
       "symbol": "BTC/USD",
       "avis": "vendre",
       "raison": "La condition de sortie fixée à l'achat (« si 50 000 $ ne tient pas ») est remplie : 48 580 $, -3,5 %, dans un contexte de frappe américaine sur Cuba et de transfert de 1,6 Md$ par Mt. Gox. Achat à confiance 5 près du plus haut, sans rebond ni hype identifiée (avis 1/3) : je coupe plutôt que de porte"
      },
      {
       "symbol": "CTRI",
       "avis": "vendre",
       "raison": "Durée limite atteinte et aucun catalyseur concret et daté pour demander une prolongation : la dernière news propre est le relèvement UBS du 14/12, et le gain colle à celui du SPY, sans moteur propre. J'encaisse environ +4 % avant que le filet (24,84 $, tout près du cours) ne le fasse dans un marché "
      }
     ],
     "prolongations_demandees": []
    },
    "execution": [
     {
      "symbol": "CTRI",
      "action": "vendre",
      "statut": "exécuté",
      "raison": "garde-fou : durée limite atteinte, ni prolongée ni vendue par le comité"
     }
    ],
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "vendre",
       "symbol": "CTRI",
       "poids_pct": 0.0,
       "confiance": 7
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 3.0,
       "confiance": 7
      },
      {
       "action": "acheter",
       "symbol": "MP",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "LHX",
       "poids_pct": 10.0,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "BTC/USD",
        "poids_pct": 0.0,
        "raison": "La condition de sortie fixée à l'achat (50 000 $ ne tient pas) est remplie à 48 580 $. Pas de rebond à jouer (-2 % sur 24 h, loin des -10 %), pas de hype identifiée, et Mt. Gox déplace 1,6 Md$ de bitcoin.",
        "horizon_jours": 0,
        "confiance": 6,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "CTRI",
        "poids_pct": 0.0,
        "raison": "Échéance de 7 séances atteinte sans catalyseur propre (dernière news le 14/12) et gain calqué sur celui du SPY. J'encaisse environ +4 % avant que le filet à 24,84 $, tout près du cours, ne le fasse dans une ouverture en baisse.",
        "horizon_jours": 0,
        "confiance": 7,
        "categorie": "prise_de_profit"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 3.0,
        "raison": "Vente PARTIELLE de 3 parts seulement (environ 300 $, les 22 autres sont gardées) pour financer les deux achats en restant au-dessus de 15 % de cash.",
        "horizon_jours": 0,
        "confiance": 7,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-28_1555",
   "timestamp": "2026-12-28T15:55:35.917703+00:00",
   "president": "claude",
   "declencheur": "réunion d'urgence : BAT/USD -10.0 % en 24 h (seuil crypto : 10 %)",
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Marché nerveux mais ordonné : SPY -0,5 % sur la frappe américaine à Cuba, stable depuis l'ouverture, or et cryptos en baisse. Deux poches de force relative ressortent : la distribution (ANF, BOOT, DLTR, TPR en hausse sur volume, sans cause dans mes données) et NVO sur une news du jour. Les terres rares (MP, UUUU, USAR) reculent depuis l'ouverture au 4e jour du thème, et les statistiques du desk restent défavorables aux hausses sans news. Je ne prends donc que deux lignes de taille réelle, je sors le BTC dont la condition de sortie est franchie, et je garde l'essentiel en refuges.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "La condition de sortie prévue à l'achat (« si 50 000 $ ne tient pas ») est franchie à environ 48 600 $. Trois nouvelles pèsent (frappe sur Cuba, Mt. Gox déplace 1,6 Md$, Strategy suspend ses achats) et une baisse de 2,6 % n'est pas un signal de rebond statistique.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 9.8,
       "raison": "Vente PARTIELLE de 15 parts sur 25 (environ 1 505 $) pour financer NVO et ANF en gardant plus de 15 % de cash. Le poids indiqué est celui qui reste après la vente (10 parts, environ 9,8 %).",
       "horizon_jours": 0,
       "confiance": 8,
       "categorie": "autre"
      }
     ]
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 9.8,
       "confiance": 8
      },
      {
       "action": "acheter",
       "symbol": "NVO",
       "poids_pct": 11.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "ANF",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 28.7,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 14.1,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 9.6,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "BTC/USD",
        "poids_pct": 0.0,
        "raison": "La condition de sortie prévue à l'achat (« si 50 000 $ ne tient pas ») est franchie à environ 48 600 $. Trois nouvelles pèsent (frappe sur Cuba, Mt. Gox déplace 1,6 Md$, Strategy suspend ses achats) et une baisse de 2,6 % n'est pas un signal de rebond statistique.",
        "horizon_jours": 0,
        "confiance": 6,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 9.8,
        "raison": "Vente PARTIELLE de 15 parts sur 25 (environ 1 505 $) pour financer NVO et ANF en gardant plus de 15 % de cash. Le poids indiqué est celui qui reste après la vente (10 parts, environ 9,8 %).",
        "horizon_jours": 0,
        "confiance": 8,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-28_1737",
   "timestamp": "2026-12-28T17:37:05.615401+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-opus-5-5",
    "gpt": "gpt-6.2-sol"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Séance de vacances nerveuse mais pas hostile. Le SPY ne cède que -0,38 % malgré les frappes américaines sur Cuba, l'or recule (-1,16 %) et le BTC perd son seuil de 50 000 $. L'argent tourne vers les défensives : les biens de consommation de base montent ensemble (HSY +3,5 %, CPB +3,1 %), XOM et NVO progressent sur des news propres. À l'inverse, les bonnes nouvelles sur des titres en baisse (SKHY, RDW) sont des signaux d'évitement, et les terres rares rendent déjà leur gap d'ouverture (MP -0,6 %, UUUU -1,4 % depuis l'ouverture) avec des ATR supérieurs au stop de 7 %. Je déploie donc trois thèses distinctes : énergie et géopolitique, santé sur news, rotation défensive vers la consommation de base. Elles sont financées par la vente de SGOV et du BTC, et je garde SPY, IEF et GLD comme socle refuge.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "La sortie prévue était « si 50 000 $ ne tient pas » : le cours est à 48 530 $, la thèse est invalidée. Strategy suspend ses achats, Mt. Gox déplace 1,6 Md$ (offre potentielle) et le risque géopolitique pèse : on coupe à -3,5 % plutôt que d'attendre le stop à 44 300 $.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "raison": "C'est le refuge le plus proche du cash : il finance les trois positions du jour dans le même cycle, alors que le desk n'a aucune ligne active contre 3 à 6 demandées par le mandat.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "autre"
      }
     ]
    },
    "gestion_positions": {
     "par": "claude",
     "revue": [
      {
       "symbol": "BTC/USD",
       "avis": "vendre",
       "raison": "La sortie prévue à l'achat était « si 50 000 $ ne tient pas » : le cours est à 48 557 $, donc la thèse est invalidée. Les faits du jour vont contre la position : Strategy suspend ses achats, Mt. Gox déplace 1,6 Md$ (offre potentielle) et les frappes sur Cuba pèsent sur le risque. L'entrée était déjà"
      },
      {
       "symbol": "SGOV",
       "avis": "vendre",
       "raison": "Le desk n'a aucune position active, alors que le mandat en demande 3 à 6, et le cash disponible au-dessus du plancher de 15 % n'est que d'environ 550 $. Plusieurs idées du jour méritent examen : terres rares avec cause identifiée (USAR/MP/UUUU), NVO sur news. SGOV est le refuge le plus proche du cas"
      },
      {
       "symbol": "SPY",
       "avis": "garder",
       "raison": "C'est du cash parqué, en gain de +4,8 %, dans un marché qui recule à peine (-0,38 %) malgré les frappes sur Cuba. On ne le vend qu'après SGOV, et seulement si les idées du jour exigent davantage de cash."
      },
      {
       "symbol": "IEF",
       "avis": "garder",
       "raison": "C'est un refuge obligataire stable (-0,11 %) qui diversifie le cash parqué face au risque géopolitique. Il n'y a aucune raison de le vendre tant que la vente de SGOV suffit à financer les idées du jour."
      },
      {
       "symbol": "GLD",
       "avis": "garder",
       "raison": "C'est un refuge or, quasi à l'équilibre (-0,4 %), et il reste une couverture logique face aux tensions géopolitiques malgré le -1,16 % du jour. Il passe en deuxième ligne de financement après SGOV si le desk a besoin de cash supplémentaire."
      }
     ],
     "ventes": [
      {
       "symbol": "BTC/USD",
       "avis": "vendre",
       "raison": "La sortie prévue à l'achat était « si 50 000 $ ne tient pas » : le cours est à 48 557 $, donc la thèse est invalidée. Les faits du jour vont contre la position : Strategy suspend ses achats, Mt. Gox déplace 1,6 Md$ (offre potentielle) et les frappes sur Cuba pèsent sur le risque. L'entrée était déjà"
      },
      {
       "symbol": "SGOV",
       "avis": "vendre",
       "raison": "Le desk n'a aucune position active, alors que le mandat en demande 3 à 6, et le cash disponible au-dessus du plancher de 15 % n'est que d'environ 550 $. Plusieurs idées du jour méritent examen : terres rares avec cause identifiée (USAR/MP/UUUU), NVO sur news. SGOV est le refuge le plus proche du cas"
      }
     ],
     "prolongations_demandees": []
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "confiance": 7
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "confiance": 7
      },
      {
       "action": "acheter",
       "symbol": "XOM",
       "poids_pct": 12.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "NVO",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "HSY",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 28.7,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 14.1,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 9.6,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "BTC/USD",
        "poids_pct": 0.0,
        "raison": "La sortie prévue était « si 50 000 $ ne tient pas » : le cours est à 48 530 $, la thèse est invalidée. Strategy suspend ses achats, Mt. Gox déplace 1,6 Md$ (offre potentielle) et le risque géopolitique pèse : on coupe à -3,5 % plutôt que d'attendre le stop à 44 300 $.",
        "horizon_jours": 0,
        "confiance": 7,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 0.0,
        "raison": "C'est le refuge le plus proche du cash : il finance les trois positions du jour dans le même cycle, alors que le desk n'a aucune ligne active contre 3 à 6 demandées par le mandat.",
        "horizon_jours": 0,
        "confiance": 7,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-28_2017",
   "timestamp": "2026-12-28T20:17:32.370269+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Marché résistant malgré les frappes américaines sur Cuba (SPY -0,17 %, mais +0,3 % depuis l'ouverture), avec une rotation visible vers la consommation et l'alimentaire (HSY, CPB, MZTI, ANF, DLTR, BOOT) dont la cause n'apparaît dans aucune news fournie. Les terres rares restent fortes en volume, mais MP et UUUU refluent depuis l'ouverture et USAR a déjà pris 14 % : je ne les poursuis pas, car nos statistiques sur les titres déjà montés de 8 % ou plus sont négatives à J+1 et J+3. Je déploie SGOV vers trois thèses distinctes à faible volatilité (santé, énergie, consommation défensive) et je sors du BTC, repassé sous les 50 000 $ qui servaient de seuil de sortie.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "raison": "Vente totale (25 titres, environ 2 509 $) pour financer les trois achats, SGOV étant le premier refuge à mobiliser. Il reste trois refuges (SPY, IEF, GLD) et un cash supérieur à 15 %.",
       "horizon_jours": 0,
       "confiance": 8,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "Le seuil de sortie fixé à l'achat (50 000 $) est cassé (48 650 $), Strategy suspend ses achats et le contexte géopolitique pèse. Position prise à confiance 5, que je ne veux pas porter sans surveillance sur le pont du Nouvel An : je coupe à -3,3 % plutôt que d'attendre le stop à -12 %.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      }
     ]
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "confiance": 8
      },
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "NVO",
       "poids_pct": 12.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "XOM",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "HSY",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 28.7,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 14.1,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 9.6,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 0.0,
        "raison": "Vente totale (25 titres, environ 2 509 $) pour financer les trois achats, SGOV étant le premier refuge à mobiliser. Il reste trois refuges (SPY, IEF, GLD) et un cash supérieur à 15 %.",
        "horizon_jours": 0,
        "confiance": 8,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "BTC/USD",
        "poids_pct": 0.0,
        "raison": "Le seuil de sortie fixé à l'achat (50 000 $) est cassé (48 650 $), Strategy suspend ses achats et le contexte géopolitique pèse. Position prise à confiance 5, que je ne veux pas porter sans surveillance sur le pont du Nouvel An : je coupe à -3,3 % plutôt que d'attendre le stop à -12 %.",
        "horizon_jours": 0,
        "confiance": 6,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-29_1410",
   "timestamp": "2026-12-29T14:10:36.196327+00:00",
   "president": "claude",
   "declencheur": "réunion de pré-ouverture — ordres exécutés à la cloche",
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Le marché est stable et porteur (SPY inchangé avant l'ouverture, +5 % depuis le 16/12), mais nos statistiques montrent que les achats du desk font moins bien que l'indice, surtout les titres déjà étirés et sans news. Je ne retiens donc que deux dossiers à cause datée et identifiée : APO (contrat GPU de 51,3 Md$ avec SpaceX, cours non étiré) et AVAH (entrée au S&P SmallCap 600, achats indiciels forcés). Les terres rares en sont à leur cinquième jour de thème avec un nouveau gap (USAR +3,8 %) : je ne les achète pas à la cloche et propose de les revoir après la première demi-heure. Aucune crypto ne présente de rebond ni de hype crédible, donc zéro achat crypto et sortie du BTC.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "La condition de sortie fixée à l'achat (50 000 $ ne tient pas) est remplie : -4,1 %, sans dynamique, avec des titres du jour partagés (sorties de capitaux record contre entrées sur les ETF). L'achat avait été fait à confiance 5 au plus haut, on applique la discipline.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 9.0,
       "raison": "Vente PARTIELLE de 16 parts sur 25 (environ 1 606 $) pour financer APO et AVAH. SGOV est le premier refuge à vendre ; il en reste environ 9 % et le cash final reste au-dessus de 15 %.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "autre"
      }
     ]
    },
    "gestion_positions": {
     "par": "claude",
     "revue": [
      {
       "symbol": "BTC/USD",
       "avis": "vendre",
       "raison": "La condition de sortie fixée à l'achat (« si 50 000 $ ne tient pas ») est remplie : le cours est à 48 280 $, soit -4,1 %, sans dynamique (-0,66 % sur 24 h) et avec des titres du jour partagés (sorties de capitaux record contre entrées sur les ETF). L'achat avait été fait à confiance 5, au plus haut,"
      },
      {
       "symbol": "SGOV",
       "avis": "garder",
       "raison": "C'est du cash parqué, gardé par défaut. C'est le premier refuge à vendre si le comité retient une idée du jour : le cash libre au-dessus du plancher de 15 % ne couvre qu'environ 8 % du portefeuille, vente du BTC comprise."
      },
      {
       "symbol": "SPY",
       "avis": "garder",
       "raison": "Refuge actions à +5 % dans un marché stable et porteur, sans signal hostile. Il est gardé par défaut et ne sera vendu qu'après SGOV si le desk a besoin de cash."
      },
      {
       "symbol": "IEF",
       "avis": "garder",
       "raison": "Refuge obligataire quasi stable (-0,24 %), gardé par défaut. Le 10 ans proche de 5 % est un risque à surveiller, et c'est le deuxième refuge à vendre après SGOV en cas de besoin de cash."
      },
      {
       "symbol": "GLD",
       "avis": "garder",
       "raison": "Refuge or stable (-0,43 %), sous son plafond de 10 % et utile en diversification des autres refuges. Aucune raison de le vendre tant que le desk n'a pas besoin de ce cash."
      }
     ],
     "ventes": [
      {
       "symbol": "BTC/USD",
       "avis": "vendre",
       "raison": "La condition de sortie fixée à l'achat (« si 50 000 $ ne tient pas ») est remplie : le cours est à 48 280 $, soit -4,1 %, sans dynamique (-0,66 % sur 24 h) et avec des titres du jour partagés (sorties de capitaux record contre entrées sur les ETF). L'achat avait été fait à confiance 5, au plus haut,"
      }
     ],
     "prolongations_demandees": []
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 9.0,
       "confiance": 7
      },
      {
       "action": "acheter",
       "symbol": "APO",
       "poids_pct": 12.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "AVAH",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 28.7,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 14.1,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 9.6,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "BTC/USD",
        "poids_pct": 0.0,
        "raison": "La condition de sortie fixée à l'achat (50 000 $ ne tient pas) est remplie : -4,1 %, sans dynamique, avec des titres du jour partagés (sorties de capitaux record contre entrées sur les ETF). L'achat avait été fait à confiance 5 au plus haut, on applique la discipline.",
        "horizon_jours": 0,
        "confiance": 6,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 9.0,
        "raison": "Vente PARTIELLE de 16 parts sur 25 (environ 1 606 $) pour financer APO et AVAH. SGOV est le premier refuge à vendre ; il en reste environ 9 % et le cash final reste au-dessus de 15 %.",
        "horizon_jours": 0,
        "confiance": 7,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  },
  {
   "id": "2026-12-29_1731",
   "timestamp": "2026-12-29T17:31:02.453770+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-opus-5-5",
    "gpt": "gpt-6.2-sol"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Le marché est légèrement négatif (SPY -0,38 %). La force relative se concentre sur l'énergie et le transport maritime de pétrole : ECO, CMBT et SBLK montent ensemble sur des volumes 2,7 à 4,5 fois la normale, PSX touche son plus haut de 20 séances, et le contexte de prêts de la réserve stratégique (SPR) indique un marché pétrolier tendu. Ailleurs, la plupart des bonnes nouvelles sont mal reçues ou déjà intégrées dans les cours : IONQ et AVAH (entrées en indice) refluent depuis leur plus haut, APO baisse malgré le contrat SpaceX, UTI et YOU s'effritent depuis l'ouverture. Les statistiques du desk montrent que l'avance se joue sur une à trois séances : je déploie l'excédent de SGOV sur trois thèses distinctes avec une sortie rapide, et je coupe le BTC acheté sans raison solide.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "raison": "Vente totale (environ 2 510 $) pour financer les trois achats, en vendant SGOV en premier comme le prévoit le mandat. Les autres refuges (SPY, IEF, GLD) restent en place.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "IEF",
       "poids_pct": 10.0,
       "raison": "Réduction d'environ 14 % à 10 % (vente de 5 parts) : les rendements américains montent, ce qui pèse sur la duration, et la vente garde le cash au-dessus de 15 % après les achats.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "Achat du 25/12 fait près du sommet sans catalyseur propre (erreur déjà documentée), position à -4,4 %. Les news du jour sont défavorables : risque de baisse vers 45 000 $, sorties de capitaux record, part de l'USDT en hausse. Rien ne justifie de porter la position un week-end de plus sans surveillance.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      }
     ]
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "acheter",
       "symbol": "ECO",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "PSX",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "ALM",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "confiance": 7
      },
      {
       "action": "vendre",
       "symbol": "IEF",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 29.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 9.5,
       "confiance": 5
      }
     ]
    },
    "analyse_gpt": {
     "propositions": []
    },
    "risk_manager": {
     "rejetes": [
      {
       "ordre": {
        "action": "vendre",
        "symbol": "SGOV",
        "poids_pct": 0.0,
        "raison": "Vente totale (environ 2 510 $) pour financer les trois achats, en vendant SGOV en premier comme le prévoit le mandat. Les autres refuges (SPY, IEF, GLD) restent en place.",
        "horizon_jours": 0,
        "confiance": 7,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "IEF",
        "poids_pct": 10.0,
        "raison": "Réduction d'environ 14 % à 10 % (vente de 5 parts) : les rendements américains montent, ce qui pèse sur la duration, et la vente garde le cash au-dessus de 15 % après les achats.",
        "horizon_jours": 0,
        "confiance": 6,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "BTC/USD",
        "poids_pct": 0.0,
        "raison": "Achat du 25/12 fait près du sommet sans catalyseur propre (erreur déjà documentée), position à -4,4 %. Les news du jour sont défavorables : risque de baisse vers 45 000 $, sorties de capitaux record, part de l'USDT en hausse. Rien ne justifie de porter la position un week-end de plus sans surveillance.",
        "horizon_jours": 0,
        "confiance": 6,
        "categorie": "autre"
       },
       "raison": "risk manager indisponible"
      }
     ]
    },
    "verification": {
     "ok": false
    }
   }
  }
 ],
 "societes": {
  "BTC/USD": "Monnaie numérique décentralisée, échangée sans banque centrale ni intermédiaire",
  "GLD": "Fonds qui détient de l'or physique et suit son cours",
  "IEF": "Fonds qui suit des obligations du Trésor américain à 7-10 ans",
  "SGOV": "Fonds qui suit des bons du Trésor américain à très court terme",
  "SPY": "Fonds qui suit les 500 plus grandes entreprises américaines",
  "TSLA": "Fabrique des voitures électriques, batteries et panneaux solaires",
  "CTRI": "Services d'infrastructure pour réseaux de gaz et d'électricité",
  "KMX": "Vend des voitures d'occasion dans des magasins et propose leur financement",
  "RKLB": "Lance des petites fusées et fabrique des satellites pour clients spatiaux",
  "ALM": "Extrait du tungstène, un métal utilisé dans l'outillage et l'industrie",
  "VST": "Producteur et fournisseur d'électricité aux États-Unis, notamment au Texas",
  "HOOD": "Application de courtage en ligne pour acheter actions et cryptomonnaies",
  "AMRZ": "Fabrique du ciment et des matériaux de construction en Amérique du Nord",
  "GILD": "Développe des médicaments contre le VIH, l'hépatite et le cancer",
  "PBF": "Raffine du pétrole brut en carburants dans des raffineries américaines",
  "NAT": "Loue des navires-citernes qui transportent du pétrole brut",
  "VIST": "Exploite du pétrole et du gaz naturel, notamment en Argentine",
  "BA": "Fabrique des avions de ligne, des avions militaires et des satellites",
  "NVDA": "Conçoit des puces graphiques pour l'IA et les jeux vidéo",
  "BWXT": "Fabrique des composants nucléaires pour la défense et l'énergie",
  "VERA": "Développe des médicaments contre les maladies rénales auto-immunes",
  "VG": "Exporte du gaz naturel liquéfié (GNL) produit aux États-Unis",
  "SGRY": "Exploite des cliniques de chirurgie ambulatoire et des hôpitaux aux États-Unis",
  "EMBJ": "Fabrique des avions de ligne, d'affaires et militaires",
  "BILI": "Plateforme chinoise de vidéos, d'animés et de jeux en ligne",
  "CMPS": "Développe un traitement à base de psilocybine pour la dépression",
  "MP": "Exploite une mine de terres rares et produit des aimants magnétiques",
  "LHX": "Fabrique des systèmes électroniques de communication et de défense pour l'armée",
  "NVO": "Fabrique de l'insuline et des médicaments contre le diabète et l'obésité",
  "ANF": "Chaîne de magasins de vêtements et d'accessoires de mode pour jeunes",
  "XOM": "Explore et produit du pétrole et du gaz, raffine et vend carburants",
  "HSY": "Fabrique et vend des confiseries et tablettes de chocolat",
  "APO": "Gère des fonds de capital-investissement, de crédit et d'actifs alternatifs",
  "AVAH": "Fournit des soins à domicile, surtout pédiatriques, aux États-Unis",
  "ECO": "Transporte du pétrole par navires-citernes, secteur du transport maritime",
  "PSX": "Raffine du pétrole, vend carburants et produits chimiques"
 },
 "veille": [
  {
   "t": "2026-12-17T18:29:02.448853+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Position MRK +3,07 % et TSLA +3,81 % sur la journée (seuil ±3 % atteint), et SPY +3,11 % sur la séance. Incident de navigation du robotaxi Tesla à Miami à vérifier au regard du réveil du comité."
   },
   "sonnet": {
    "reveil": false,
    "raison": "MRK et TSLA sont à +3 % sur la journée, mais l'essentiel date de l'ouverture (+0,64 % et +1,16 % depuis l'ouverture) et rien n'a bougé depuis la dernière réunion, il y a 55 minutes. L'incident de navigation du Cybercab à Miami reste mineur : ni enquête ni suspension, TSLA est à 377 $ sous les 395 $, et aucune autre consigne du comité n'est remplie. Parmi les candidats du scanner, aucun n'a un catalyseur clair et suffisant pour justifier un réveil hors planning (SKIL et OCC sans news du jour, MEI et AGLT avec des news modestes sur des petites valeurs)."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-17T18:32:21.233861+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": true,
    "raison": "AGLT (Agility Robotics) gagne +23,5 % depuis l'ouverture, près de son plus haut, avec une mise à jour commerciale publiée avant l'ouverture comme catalyseur. Le desk a 1 780 $ de cash, donc le mouvement est accessible et dépasse le seuil de ±8 %. Aucune position du portefeuille ne déclenche de réveil : aucune consigne du comité n'est atteinte (ALKS 68,9 $ sous 72 $, TSLA 377 $ sous 395 $) et aucune position n'a bougé de ±3 % depuis la dernière réunion."
   },
   "note": "ronde horaire",
   "rapprochee": true
  },
  {
   "t": "2026-12-17T18:40:59.099475+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CTAS (+3,89 %) et TSLA (+3,65 %) en position ont bougé de plus de 3 % ; plusieurs candidats du scanner (OCC +63 %, SKIL +45 %, MEI +42 %, WOLF +34 %, MLKN -23 %) font des mouvements très forts avec une raison dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Le comité s'est réuni il y a 9 minutes. CTAS (résultats déjà connus, P/L -0,01 %) et TSLA ne bougent pas de ±3 % depuis l'entrée ou la réunion, le SPY monte de 3 % sans décrochage, et aucune consigne du comité n'est remplie (ALKS 68,9 < 72, TSLA 377 < 390, CTRI, HAE et MRK au-dessus de leurs seuils bas). Côté scanner, OCC et SKIL n'ont pas de catalyseur clair dans les news du jour, et MEI (vente de Hetronic) a déjà pris +11 % depuis l'ouverture, donc le desk l'a vu à la réunion et ça ne justifie pas un réveil hors planning."
   },
   "note": ""
  },
  {
   "t": "2026-12-17T18:55:40.954179+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions TSLA (+3,71 %) et CTAS (+3,76 %) en hausse de plus de 3 % sur la journée, SPY +3 %. News CTAS (relèvement des perspectives après résultats) et ALKS (relèvement de l'objectif Deutsche Bank à 72 $, proche du prix_haut du comité). Candidats du scanner en forte hausse avec news identifiables : SKIL +44 %, MEI +40 %, WOLF +36 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Le comité s'est réuni il y a 23 minutes avec ces mouvements sous les yeux (CTAS, TSLA, SPY +3 % sur la journée, mais seulement +1,7 % depuis l'ouverture). Aucune consigne n'est remplie : TSLA est à 377 $ pour un seuil de 390 $, ALKS à 69 $ pour 72 $, et CTRI, HAE et MRK restent au-dessus de leurs seuils bas. Côté opportunités, SKIL n'a pas de catalyseur du jour (résultats du 10/12) et MEI a surtout bougé avant l'ouverture, avec +9,8 % depuis l'ouverture. AGLT (+23 % depuis l'ouverture) n'a pour seule news qu'un point d'activité vague, trop flou pour parler de catalyseur clair."
   },
   "note": ""
  },
  {
   "t": "2026-12-17T19:10:47.847900+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions CTAS (+3,37 %) et TSLA (+3,01 %) au-dessus du seuil de ±3 %. Candidats scanner en mouvement exceptionnel avec news identifiables : MEI (+40,16 %, cession de Hetronic), SKIL (+39,56 %, résultats T3), WOLF (+34,72 %, résultats T3), MLKN (-23,8 %, résultats trimestriels), OCC (+60,42 %)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "CTAS (+3,37 %) et TSLA (+3,01 %) affichent leur variation du jour, pas depuis la dernière réunion, tenue il y a 38 min. Leur P&L depuis l'entrée est de -0,62 % et +2,65 %, et les résultats CTAS étaient déjà connus du comité. Aucune consigne n'est remplie : TSLA est à 374 pour 390, ALKS à 68,5 pour 72, et CTRI, HAE et MRK restent au-dessus de leurs seuils. Côté scanner, MEI est le seul candidat avec un catalyseur net, mais c'est une petite capitalisation dont le gap s'est fait en pré-marché. SKIL a pour seule news des résultats vieux de 7 jours, OCC n'a aucun catalyseur clair, et le comité a dé"
   },
   "note": ""
  },
  {
   "t": "2026-12-17T19:19:43.977815+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CTAS (position) +3,22 % sur la journée, avec une news de résultats relevant ses prévisions. Signalé aussi : opportunités hors portefeuille au-delà de ±8 % (OCC, SKIL, MEI, WOLF, MLKN) avec des news de résultats ou de cession."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie (ALKS 68,33 < 72, TSLA 373 < 390, CTRI, HAE et MRK au-dessus de leurs seuils bas). CTAS a publié avant l'ouverture, la position n'a été ouverte qu'à 18h39 UTC, après la publication, et elle est à -0,71 % depuis l'entrée. Côté opportunités, seul MEI (cession Hetronic, +9,6 % depuis l'ouverture) a un catalyseur clair, mais c'est une petite capitalisation dont l'essentiel du mouvement est déjà fait, et la réunion date de 47 minutes. OCC et SKIL n'ont pas de catalyseur net (conférence téléphonique annoncée, résultats du 10/12) et WOLF ne gagne que 3 % depuis"
   },
   "note": ""
  },
  {
   "t": "2026-12-17T19:39:28.511245+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne s'est écartée de façon notable depuis la dernière réunion, il y a 67 min. Aucune consigne du comité n'est remplie : ALKS 69,17 pour 72, TSLA 372,85 pour 390, CTRI, HAE et MRK au-dessus de leurs seuils bas, et aucune news négative. Les résultats CTAS sont déjà publiés et connus, et ceux de MU ne concernent pas une position. Côté scanner, MEI (vente de Hetronic) et AGLT (simple point d'activité) ont bougé, mais leurs catalyseurs ne sont pas assez nets. Les autres mouvements, comme OCC et SKIL, n'ont pas de catalyseur clair. Les leçons des bilans montrent aussi que ces entrées "
   },
   "note": "ronde horaire",
   "rapprochee": true
  },
  {
   "t": "2026-12-17T19:55:42.914104+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CTRI en hausse de +3,51% (position ≥3%), SPY +3,1% (position ≥3%), news CTAS de relèvement de perspectives (résultats sur titre détenu), et candidats scanner hors portefeuille à plus de +8% avec news identifiées (SKIL, MEI, WOLF, OCC)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie : ALKS 69,09 sous 72, TSLA 374 sous 390, CTRI 24,74 au-dessus de 23,75, HAE 133 au-dessus de 129, MRK 137,1 au-dessus de 134. Les +3,5 % de CTRI et +3,1 % de SPY sont des variations sur le jour, pas depuis la réunion d'il y a 83 minutes, et les résultats CTAS, déjà publiés, étaient connus de cette réunion (position à -0,95 %). Parmi les candidats scanner, SKIL (news du 10/12) et OCC (simple annonce de conférence) n'ont pas de catalyseur clair, et MEI (+9 % depuis l'ouverture, cession Hetronic) a fait l'essentiel de son mouvement avant l'ouverture : une o"
   },
   "note": ""
  },
  {
   "t": "2026-12-17T20:10:51.738962+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions TSLA (+3,68 %) et SPY (+3,17 %) au-dessus du seuil de ±3 %. Candidats hors portefeuille avec mouvements exceptionnels et news identifiables : SKIL (+40,11 %, résultats T3), MEI (+37,26 %, cession Hetronic), WOLF (+37,01 %, résultats T3)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie : TSLA 376,86 (seuil 390), ALKS 69,12 (seuil 72), CTRI 24,61, HAE 133,5 et MRK 137 restent tous au-dessus de leurs seuils bas, sans enquête ni news négative. Les +3,68 % de TSLA et +3,17 % de SPY sont des variations depuis la clôture de la veille, avec seulement +1,03 % et +1,88 % depuis l'ouverture, et rien ne montre un mouvement de 3 % depuis la réunion d'il y a 98 minutes. Les résultats de CTAS sont déjà publiés (hausse des prévisions, titre stable) et MU, publié après la clôture, n'est pas en portefeuille. SKIL, MEI et WOLF ont fait leur mouvement pe"
   },
   "note": ""
  },
  {
   "t": "2026-12-17T20:25:56.713215+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions SPY (+3,17 %), TSLA (+3,58 %) et CTRI (+3,6 %) en hausse de 3 % ou plus sur la journée. Opportunités du scanner au-delà de 8 % avec raison identifiée dans les news : SKIL, MEI, WOLF, MLKN, BMNR, CRDO. CTAS relève ses prévisions annuelles (surprise positive)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "La réunion date de 9 minutes et avait déjà ces positions et ces résultats CTAS sous les yeux. Les +3 % sont des variations du jour ou depuis l'entrée, pas depuis la réunion. Aucune consigne du comité n'est remplie : TSLA et CTRI sont loin de +8 % de gain latent, ALKS est sous 73,5 $, et aucun plancher n'est touché. Parmi les candidats du scanner, MEI a une vraie news mais l'essentiel du gain s'est fait avant l'ouverture (+8 % depuis l'ouverture seulement). Les autres n'ont pas de catalyseur clair et frais, ou sont seulement « intéressants »."
   },
   "note": ""
  },
  {
   "t": "2026-12-17T20:40:46.070018+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie (ALKS 69,3 sous 73,5, TSLA 376 sous 394, CTRI 24,66 sous 25,9, HAE, MRK et CTAS bien au-dessus de leurs planchers). Les gains sur positions sont modestes et la réunion date de 24 min. Côté opportunités, MEI (+8 % depuis l'ouverture) et AGLT (+22,7 %, mais « business update » vague) ont leur catalyseur de 14h UTC et la séance est très avancée ; les autres candidats n'ont pas de catalyseur clair. Rien d'exceptionnel, le comité les verra à la prochaine réunion fixe."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-17T20:55:54.813891+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions TSLA (+3,27 %), CTAS (+3,47 %) et SPY (+3,11 %) dépassent le seuil de ±3 % ; CTAS publie des résultats avec relèvement des prévisions ; plusieurs candidats du scanner (SKIL, WOLF, MEI, CRDO) bougent de ±8 % ou plus avec une raison identifiable dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Les +3 % de TSLA, CTAS et SPY sont des variations du jour, pas depuis la réunion d'il y a 39 min, et leur P&L depuis l'entrée reste sous le seuil, sauf SPY (+3,61 %) dont la hausse du marché est déjà connue. Les résultats de CTAS, publiés avant l'ouverture, étaient sous les yeux de cette réunion, et aucune consigne du comité n'est remplie (CTAS 224,98 > 216,5 ; ALKS 68,8 < 73,5 ; gains TSLA et CTRI sous 8 %). Parmi les candidats, MEI a fait son mouvement avant l'ouverture, SKIL, WOLF et CRDO n'ont pas de catalyseur du jour, et OCC publie ses résultats le 21/12 sans position du desk."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T14:41:02.767556+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie : ALKS est à 69,3 $ pour un seuil de 72 $, CTAS à 224,6 $ pour un seuil de 218,3 $, HAE à 133 $ pour 131 $, et la news TSLA est une collision Cybercab sans suite réglementaire. Les positions n'ont pas de mouvement notable depuis la réunion d'il y a 30 min (KMX a fait son gap avant l'ouverture, +2,3 % depuis). Parmi les candidats du scanner, BB (+12 % depuis l'ouverture) n'a qu'un relèvement d'objectif RBC comme catalyseur et QBTS une news de la veille, ce n'est pas un catalyseur clair. MU, qui baisse de 8 %, n'est pas détenu et reste stable depuis l'ouve"
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-18T14:55:55.392931+00:00",
   "haiku": {
    "suspect": true,
    "raison": "KMX +8,2 % (position, upgrades JPMorgan/UBS) et TSLA +3,6 % (position) dépassent le seuil de ±3 % ; MU -9,75 % est un candidat du scanner avec une raison identifiable (résultats records, rachat de 36 Md$)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Le comité s'est réuni il y a 45 minutes. KMX (+8,2 %) a été acheté aujourd'hui après les upgrades de pré-ouverture, et TSLA (+3,7 % depuis l'ouverture) n'a pas vu l'incident Cybercab devenir réglementaire. MU et SNDK ont fait leur mouvement pendant la nuit, et BB (+17 %) n'a qu'un relèvement d'objectif RBC comme news, sans catalyseur clair. Aucune consigne du comité n'est remplie : ALKS est sous 72 $, CTAS est au-dessus de 218,3 $, et aucun résultat n'est imminent."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T15:11:01.257221+00:00",
   "haiku": {
    "suspect": true,
    "raison": "KMX (position) +8,02 % sur la journée, seuil ±3 % franchi ; upgrades JPMorgan et UBS. Signal secondaire : MU -10,68 % avec résultats record et rachat de 36 Md$."
   },
   "sonnet": {
    "reveil": false,
    "raison": "KMX gagne +8 % sur le jour, mais les upgrades JPMorgan/UBS sont sortis avant l'ouverture et le desk a acheté à 59,18 $ après eux ; la position est à +2,87 % depuis l'entrée, sous le seuil de 3 %. MU n'est pas en portefeuille, et BB et les valeurs quantiques n'ont pas de catalyseur clair. Aucune consigne du comité n'est remplie : ALKS est à 68,8 $ pour 72 $, CTAS au-dessus de 218,3 $, et il n'y a pas de news réglementaire sur TSLA."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T15:25:57.368931+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions en mouvement de plus de 3% : KMX +8,61% (upgrades JPMorgan et UBS) et TSLA +3,4% (incident Cybercab, sans volet réglementaire pour l'instant)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie : ALKS est à 68,9 $ (seuil 72 $), l'incident Cybercab de TSLA n'a pas de volet réglementaire, CTAS est loin de 218,3 $ et HAE reste au-dessus de 131 $. KMX (+3,2 % depuis l'entrée de 14h18) et TSLA sont dans leur tendance, et les upgrades KMX étaient déjà connus. Les gros mouvements du scanner (BB, RGTI, FTNT, CRWD) n'ont que des relèvements d'objectif ou aucune news claire, donc pas de catalyseur exceptionnel."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T15:40:46.959786+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie : ALKS est à 68,98 $ (seuil 72 $), CTAS reste très au-dessus de 218,3 $, et l'incident Cybercab de TSLA n'a pas de suite réglementaire. Aucune position ne bouge de façon anormale (KMX +3,4 % depuis l'entrée, sur un relèvement déjà connu du comité). Les titres cybersécurité (+8 % sur le jour, +4 à +6 % depuis l'ouverture) n'ont que des relèvements d'objectif comme catalyseur, ce qui est insuffisant. BB n'a pas de catalyseur clair (objectif RBC à 11 $ sous le cours). MU, en baisse, n'est pas porté. Pas de résultat imminent."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-18T15:55:57.381554+00:00",
   "haiku": {
    "suspect": true,
    "raison": "KMX (position) à +8,31 % sur la journée et TSLA (position) à +3,25 %, dont le seuil de ±3 % est franchi. MU chute de -9,82 % (titre suivi, seuil ±5 % dépassé) et affiche des résultats records avec rachat d'actions de 36 Md$."
   },
   "sonnet": {
    "reveil": false,
    "raison": "KMX n'a pris que +2,96 % depuis l'entrée de ce matin (le gap de +8 % précède l'achat) et TSLA gagne +3,3 % sans aucune consigne du comité remplie : l'incident Cybercab n'a pas de suite réglementaire dans le dossier, et ALKS (68,8 $ pour 72 $) comme CTAS sont loin de leurs seuils. MU est une chute de nuit (-2,5 % depuis l'ouverture) sur un titre non porté, et le rallye cyber/quantique (FTNT, CRWD, BB, RGTI) n'a pas de catalyseur clair, seulement des relèvements d'objectifs d'analystes."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T16:11:08.524292+00:00",
   "haiku": {
    "suspect": true,
    "raison": "KMX (position) +8,56 % sur la journée, au-dessus du seuil de ±3 % ; TSLA (position) +4,14 %, avec une news d'incident Cybercab. Candidat scanner MU -9,66 % avec news de résultats records, à voir."
   },
   "sonnet": {
    "reveil": false,
    "raison": "KMX (+8,56 % sur le jour, +4,18 % depuis l'ouverture) a été acheté à 14h18 UTC, après la réunion, sur l'upgrade JPM/UBS déjà connu. TSLA monte avec une collision Cybercab, sans volet réglementaire (NHTSA, permis), donc la consigne du comité n'est pas remplie. MU a fait son mouvement pendant la nuit (-2,3 % depuis l'ouverture). BB, RGTI et FTNT n'ont aucun catalyseur clair, seulement des relèvements d'objectif. Aucun seuil de consigne n'est franchi (ALKS à 68,7 $ pour 72 $, CTAS bien au-dessus de 218,3 $, HAE au-dessus de 131 $)."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T16:26:03.549927+00:00",
   "haiku": {
    "suspect": true,
    "raison": "KMX (+8,08 %) et TSLA (+4,07 %) sont des positions qui bougent de plus de 3 % sur la journée. Côté scanner, MU (-9,18 %, résultats records) n'est pas en portefeuille, mais BB (+12,16 %), NTSK (+10,46 %), RGTI (+8,92 %) et FTNT (+8,19 %) dépassent ±8 % avec une raison identifiable dans les news."
   },
   "sonnet": {
    "reveil": true,
    "raison": "TSLA est à +4,07 % sur le jour et +4,18 % depuis l'ouverture, soit un mouvement supérieur à 3 % depuis la dernière réunion, qui a eu lieu avant l'ouverture. La position gagne +7,27 % et le filet n'est qu'à 377 $, donc encaisser ou tenir doit être décidé par le comité. Les autres critères ne sont pas remplis : KMX est à +2,86 % depuis son entrée juste après la réunion, aucune consigne n'est déclenchée, et BB, NTSK, RGTI et FTNT n'ont pas de catalyseur clair."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T16:40:50.371774+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Le comité s'est réuni il y a 15 minutes et a déjà ces positions sous les yeux. Aucune consigne n'est remplie : TSLA est à 390 $ pour un seuil de 410 $ et sans annonce réglementaire, CTRI et KMX sont sous leurs seuils (27 $ et 65 $). Aucun résultat n'est imminent et aucun filet n'est menacé. Les candidats du scanner (BB, RGTI, NTSK, FTNT) n'ont que des relèvements d'objectif d'analystes, ou aucune news, donc pas de catalyseur exceptionnel."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-18T16:55:44.436475+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions en hausse de plus de 3% sur la journée : KMX +8,98 %, TSLA +4,02 %, PEP +3,55 %. TSLA fait aussi l'objet d'une news sur une collision du Cybercab, à rapprocher de son reveil_si du comité."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie : TSLA est à 391 $ (seuil 410 $) et la collision du Cybercab n'est qu'un incident déjà connu, sans suspension ni enquête officielle ; KMX est à 61,3 $ (seuil 65 $) et CTRI sous 27 $. Aucun résultat imminent, la dernière réunion date de 30 minutes, et les candidats du scanner (BB, RGTI, QBTS) n'ont pas de catalyseur net, donc rien d'exceptionnel."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T17:10:47.162150+00:00",
   "haiku": {
    "suspect": true,
    "raison": "KMX (+8,8 %) et TSLA (+4,2 %) bougent fortement ; accident du Cybercab (TSLA) possiblement lié au réveil du comité ; PRGS (-19 %) avec résultats préliminaires en news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie : TSLA est à 391,7 $ (seuil 410 $) et la news Cybercab n'est qu'un incident, pas une suspension ni une enquête officielle ; KMX est à 61,2 $ (seuil 65 $) ; CTRI et CTAS sont loin de leurs seuils. Aucun résultat imminent ni décrochage du marché (SPY +1,2 %). Les gros mouvements du scanner (BB, RGTI, QBTS) n'ont pas de catalyseur clair, et PRGS, en baisse de 19 %, n'est pas détenue."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T17:25:52.215595+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions en mouvement de plus de 3% : TSLA +4,51 % et KMX +7,70 %, PEP +3,00 %. KMX, TSLA et PEP sont aussi touchés par des news, dont une collision d'un Cybercab (TSLA) à surveiller au regard des consignes du comité."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie : pas d'annonce officielle de suspension ou d'enquête sur le Cybercab (TSLA à 392,8 $, sous le seuil de 410 $), et KMX à 60,6 $ reste sous 65 $. Les mouvements de TSLA, KMX et PEP viennent surtout du gap d'ouverture et de news d'analystes déjà connues à la dernière réunion d'il y a 60 min. Aucun candidat du scanner (LEGN, BB, QNT, RGTI) n'a de catalyseur clair, et aucun résultat n'est imminent."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T17:55:52.346276+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Le comité s'est réuni il y a 15 minutes et avait déjà ces mouvements sous les yeux (TSLA +3,7 %, KMX +6,9 %, CORZ +7,6 % sur le jour). Aucune consigne n'est remplie : pas d'enquête NHTSA sur TSLA, KMX au-dessus de son ouverture, PEP et CTRI sans news négative ni prix extrême. Parmi les candidats du scanner, RGTI et QBTS bougent fort sans catalyseur clair, et MU (-8 %) n'est pas une position du portefeuille."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-18T18:11:04.737163+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs positions varient de plus de 3% aujourd'hui : CORZ +8,32%, KMX +7,31%, TSLA +3,85%."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Les positions CORZ (+0,55 % depuis l'entrée) et KMX (+2 %) ont fait leur mouvement avant la réunion d'il y a 30 minutes, où elles ont été achetées. TSLA n'a aucun motif nouveau et son cours reste sous le seuil de 405 $. Aucune consigne du comité n'est remplie : pas d'enquête NHTSA, pas de dégradation d'analyste, KMX très au-dessus de son ouverture, PEP dans sa fourchette. Les valeurs quantiques du scanner (RGTI, IONQ, QBTS) n'ont pas de catalyseur du jour clair, et PRGS, MU et SNDK ne sont pas portées."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T18:26:00.838070+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions CORZ (+7,78%), TSLA (+3,66%) et KMX (+6,89%) variant de 3% ou plus ; candidats RGTI (+12,51%) et PRGS (-20,25%) bougent de plus de 8% avec une raison identifiée dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Les hausses de CORZ, TSLA et KMX viennent surtout du gap d'ouverture, et la réunion d'il y a 45 minutes les avait sous les yeux. RGTI (+15% depuis l'ouverture) monte avec tout le secteur quantique (IONQ, QBTS), sans catalyseur du jour : la seule news date du 7 décembre. PRGS (-20%) n'est pas portée, MU non plus, et aucune consigne du comité n'est remplie (pas d'enquête NHTSA sur TSLA, KMX au-dessus de son ouverture, PEP sans news)."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T18:41:05.409704+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CORZ +7,73 % et TSLA +3,46 % sur la journée, KMX +7,08 % (position ≥3 %). Candidat PRGS -22,48 % sur résultats préliminaires, et NTSK +8,93 % avec relèvement d'objectif, deux mouvements exceptionnels à raison identifiée."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position n'a bougé de ±3 % depuis la réunion d'il y a 60 min : CORZ est à +0,04 % et KMX à +1,77 % depuis leur entrée, et les gains du jour de TSLA étaient déjà faits. Aucune consigne du comité n'est remplie : pas d'enquête NHTSA, KMX bien au-dessus de son ouverture, PEP et CTRI sans news. PRGS n'est pas portée. NTSK n'a qu'un relèvement d'objectif et +5 % depuis l'ouverture. RGTI et IONQ montent sans catalyseur clair, et le résultat de CCL ne concerne aucune position."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T18:51:24.783412+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie (TSLA 388,6 sous 405 sans enquête NHTSA, CTRI, KMX et PEP dans leurs bornes, pas de news négative) et les positions sont proches de leur niveau d'il y a 71 min. RGTI et IONQ montent fort depuis l'ouverture mais sans catalyseur clair dans les news ; le résultat de CCL ne concerne pas une position du desk."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-18T19:11:00.720343+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions en mouvement de plus de 3% sur la journée : CORZ +7,96%, KMX +7,52%, TSLA +3,52%."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Les +8% de CORZ, +7,5% de KMX et +3,5% de TSLA sont des variations du jour, surtout acquises à l'ouverture, avec le SPY à +1% ; la réunion date de 90 minutes et les avait sous les yeux. Aucune consigne du comité n'est remplie : pas d'enquête NHTSA sur TSLA, KMX au-dessus de son cours d'ouverture, PEP entre 136 et 146 sans news Elliott, et aucun prix haut atteint. Aucun résultat imminent, aucun filet approché. RGTI et IONQ montent fort mais sans catalyseur clair et récent, donc le comité les verra à la réunion fixe."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T19:25:50.934828+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs signaux : KMX (+7,44 %) et CORZ (+6,92 %) bougent de plus de 3 % ; TSLA (+3,38 %) aussi. Candidats scanner PRGS (-21,39 %, résultats préliminaires) et IONQ (+9,98 %, protocole d'accord) ont un motif identifiable dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie : TSLA (388,6 $) reste sous 405 $ et sans enquête NHTSA dans les news, KMX tient au-dessus de son ouverture (+3,1 % depuis l'ouverture), PEP et CTRI n'ont aucune news déclenchante. Les gains de KMX et CORZ reposent surtout sur le gap d'avant l'entrée (P/L de KMX +2,2 %, de CORZ -0,8 %), et la réunion date de 105 minutes. Côté scanner, IONQ s'appuie sur un MoU du 16/12 sans catalyseur frais et RGTI n'a aucune news, alors que PRGS et MU ne sont pas portés : aucune opportunité exceptionnelle."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T19:38:54.063172+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CORZ (+6,65 %) et TSLA (+3,43 %) bougent fortement sur des positions du portefeuille. Plusieurs titres suivis dépassent ±5 % (ATEN, IONQ, LIFE, RDDT). Le scanner remonte PRGS (-21,47 %, résultats préliminaires) et RGTI (+13,44 %) comme opportunités avec une raison identifiable."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie : TSLA est à 388,69 $ (seuil 405 $) sans enquête NHTSA dans les news, et KMX reste au-dessus de son ouverture. Les positions bougent peu depuis les achats de la dernière réunion (il y a 118 min) et restent loin des filets. RGTI (+13 %) et IONQ (+9 %) n'ont pas de catalyseur identifiable dans les news (la seule news IONQ date du 16/12), et PRGS n'est pas détenu."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T20:10:52.854850+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie : pas d'enquête NHTSA sur TSLA, KMX reste au-dessus de son ouverture, et la dégradation BTIG de PEP n'est pas l'événement Elliott attendu. Depuis la dernière réunion, il y a 150 minutes, les positions ont peu bougé, sans rendement rapidement perdu. Côté scanner, LIS (+57 %, IPO pricée le 16/12), IONQ, APP et RGTI n'ont pas de catalyseur du jour clair, et CCL n'est pas en portefeuille."
   },
   "note": "ronde horaire",
   "rapprochee": true
  },
  {
   "t": "2026-12-18T20:14:09.817572+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Trois positions bougent de plus de 3% aujourd'hui : CORZ +8,0 %, KMX +7,33 % et TSLA +3,51 %. Le scanner signale aussi LIS +57 % (introduction en bourse) avec une raison identifiable."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Les gros mouvements du jour (CORZ, KMX, TSLA) étaient déjà faits à la dernière réunion, il y a 153 min : depuis l'entrée, CORZ fait +0,25 % et KMX +1,98 %. Aucune consigne du comité n'est remplie : pas d'enquête NHTSA sur TSLA, pas de nouvelle négative sur CTRI, KMX reste au-dessus de son ouverture, et la dégradation BTIG de PEP n'est pas l'accord Elliott attendu. LIS (+57 %, introduction en bourse) a déjà pris +41 % depuis l'ouverture, donc le gain n'est plus accessible, et les autres candidats n'ont pas de catalyseur clair."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-18T20:25:52.018008+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions en mouvement fort : CORZ +7,41 % et KMX +7,6 %, RKLB +4,65 %, TSLA +3,52 %. Opportunité : LIS +60 % avec une raison identifiable (IPO)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "La réunion date de 9 minutes et aucune position n'a bougé depuis : TSLA (+6,68 %), CTRI et KMX restent sous les seuils de leurs consignes (gain de 10 %, 10 % et environ 8 %), et CORZ est à -0,34 %. LIS (+60 %, IPO fixée le 16/12) a fait l'essentiel de son mouvement après l'ouverture sans catalyseur du jour. RGTI, APP et les autres candidats n'ont pas de news majeure. Résultats de CCL sans enjeu, le titre n'étant pas porté."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-18T20:29:12.579612+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions hors seuil : CORZ +7,59 %, KMX +8,17 %, RKLB +5,26 %, TSLA +3,59 % sur la journée (au-delà de ±3 %). Candidat scanner LIS +60 % avec annonce d'introduction en bourse. Mouvement TRLV -21 % lié à une procédure fédérale."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Le comité s'est réuni il y a 12 minutes et aucune position n'a bougé depuis (variations de 0,06 à 0,49 % depuis le dernier passage). Aucune consigne n'est remplie : TSLA est à +6,74 % (seuil 10 %), CTRI à +6,0 % (seuil 10 %), KMX à +2,87 % (seuil environ 8 %), et rien ne remet en cause l'autorisation ERCOT de CORZ. LIS (+60 %) n'a pour catalyseur que le prix d'introduction en bourse, annoncé le 16/12 : c'est une valeur d'IPO volatile et le mouvement est déjà fait. TRLV n'est pas détenue."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-18T20:32:33.056954+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs positions dépassent ±3% sur la journée : CORZ +7,32 %, KMX +7,78 %, RKLB +5,27 %, TSLA +3,55 %. KMX a une news d'upgrade (JPMorgan et UBS) et RKLB un contrat Space Force, mais CORZ n'a pas de news de mouvement."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Le comité s'est réuni il y a 15 minutes. Les mouvements du jour de CORZ, KMX, RKLB et TSLA datent d'avant, car les gains depuis l'entrée restent modestes. Aucune consigne n'est remplie : TSLA est à +6,7 % pour un seuil de 10 %, CTRI à +5,6 % pour 10 %, KMX à +2,4 % pour 8 %, et il n'y a ni enquête Cybercab ni remise en cause de l'autorisation ERCOT. Côté scanner, LIS est un pop d'introduction en bourse sans catalyseur net, et APP, IONQ et RGTI n'ont que des news mineures, donc rien d'exceptionnel."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-18T20:40:54.849605+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions en hausse du jour au-delà du seuil : KMX +8,18 %, CORZ +7,32 %, RKLB +5,59 %, TSLA +3,43 %. Opportunité : LIS +60,16 % (candidat scanner, cotation IPO identifiée dans les news)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie : TSLA est à +6,5 % depuis l'entrée (seuil 10 %), CTRI à +5,6 % (seuil 10 %), KMX à +2,9 % (seuil environ 8 %), et rien ne remet en cause l'autorisation ERCOT de CORZ. LIS (+60 %) n'a pas de catalyseur du jour, car le pricing de l'IPO date du 16/12 et le titre a déjà fait +43 % depuis l'ouverture, donc un gain peu accessible et risqué. Les autres hausses du jour (KMX, CORZ, RKLB, TSLA) sont du bruit ou du marché (SPY +1,1 %), et la réunion date de 24 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-18T20:55:49.864814+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Positions en hausse de plus de 3% : CORZ +8,18%, KMX +7,38%, RKLB +5,75%, TSLA +4,61%. Collision d'un Cybercab signalée dans les news TSLA, à vérifier au regard de la consigne du comité."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune consigne du comité n'est remplie. Pour TSLA, le Cybercab n'a eu qu'une collision signalée à 14h32 UTC, sans enquête ni restriction annoncée, et le gain depuis l'entrée est de 7,8 %, sous les 10 %. CTRI, KMX et CORZ sont loin de leurs seuils, et les positions ont peu bougé depuis leur entrée, donc depuis la réunion d'il y a 39 min. Aucun candidat du scanner (LIS, RGTI, ANT, IONQ…) n'a de catalyseur clair, et aucun résultat n'est imminent sur une position."
   },
   "note": ""
  },
  {
   "t": "2026-12-19T06:00:45.208076+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "réveil crypto : BAT/USD +12.0 % en 24 h, UNI/USD +11.2 % en 24 h"
  },
  {
   "t": "2026-12-20T19:46:53.568187+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "réveil crypto : ONDO/USD -10.6 % en 24 h"
  },
  {
   "t": "2026-12-21T06:00:52.932662+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "réveil crypto : ONDO/USD -15.0 % en 24 h"
  },
  {
   "t": "2026-12-21T14:40:45.877866+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position n'a atteint un seuil de réveil. TSLA est à +9,72 % depuis l'entrée, sous le seuil de 10 % fixé par le comité, et aucune enquête sur le Cybercab n'apparaît dans les news. Le comité a siégé il y a 30 minutes. Les gros mouvements du scanner (CARS +33 % sur le rachat, XE +13 %, ASTS +21 %) se sont faits avant l'ouverture : depuis l'ouverture ils font +0,4 %, +1,7 % et +5,3 %, sous le seuil de 8 %, donc le gain n'est plus accessible."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-21T14:55:47.102346+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs titres suivis bougent de plus de 5% (XE, UUUU, AGLT, MLYS, VST) et des candidats du scanner font des mouvements de plus de 8% avec une raison identifiable (CSBR, CARS, ASTS, ONDS, XE, ANT)."
   },
   "sonnet": {
    "reveil": true,
    "raison": "CSBR (Champions Oncology) gagne +170% sur le jour et encore +36% depuis l'ouverture, sur 10 M de titres échangés, avec un catalyseur clair : l'accord de licence Corellia AI/Ipsen jusqu'à 880 M$. Le mouvement s'est fait en séance, donc après la dernière réunion d'il y a 45 min, et le desk a 1818 $ de cash. Le comité doit trancher, en gardant à l'esprit le risque de poursuivre un titre déjà très monté. Les autres signaux ne justifient rien : CARS est une acquisition à prix fixe, aucune consigne du comité n'est remplie, et TSLA (+8,04%, sous le seuil de 10%) reste au-dessus de son filet."
   },
   "note": ""
  },
  {
   "t": "2026-12-21T15:10:46.859679+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Deux positions bougent de plus de 3% sur la journée : ALM (+4,25%) et RKLB (+4,32%)."
   },
   "sonnet": {
    "reveil": true,
    "raison": "CSBR (Champions Oncology) fait +155% sur le jour et encore +29% depuis l'ouverture, sur un catalyseur clair (accord de licence Ipsen jusqu'à 880 M$ via Corellia AI, publié à 14h02 UTC). Le desk a 1793 $ de cash, donc ce mouvement exceptionnel mérite une décision du comité. Aucune position détenue ne justifie un réveil : ALM et RKLB sont stables ou en baisse depuis l'ouverture, et aucune consigne du comité n'est déclenchée."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-21T15:25:33.257265+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T15:40:33.409099+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T15:55:30.608263+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T16:10:34.765005+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T16:25:33.619237+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T16:40:36.365540+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T16:55:32.762532+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T17:10:29.697477+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T17:25:33.398704+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T17:40:33.551278+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T17:55:32.036745+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T18:10:36.829477+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T18:10:49.519948+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "",
   "placement": {
    "achats": [
     {
      "symbol": "SGOV",
      "qty": 6,
      "notional": 601.77,
      "statut": "exécuté"
     },
     {
      "symbol": "IEF",
      "qty": 3,
      "notional": 272.16,
      "statut": "exécuté"
     }
    ],
    "raison": "Le portefeuille est déjà très exposé aux actions (environ 64 % avec SPY et les titres individuels) et le marché n'est que légèrement haussier. Je mets donc l'essentiel sur SGOV, qui reste la réserve que le comité vendra en premier, avec un peu d'IEF, un petit renfort de SPY et une touche d'or pour diversifier."
   }
  },
  {
   "t": "2026-12-21T18:25:30.874207+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T18:40:36.809174+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T18:55:33.490717+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T19:10:35.649769+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T19:25:32.037031+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T19:40:35.238692+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T19:55:27.984429+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T20:10:32.328595+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T20:40:35.224619+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T20:47:40.078273+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-21T20:55:31.363799+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "plafond de réunions d'urgence atteint pour aujourd'hui"
  },
  {
   "t": "2026-12-22T05:09:07.759847+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "réveil crypto : ONDO/USD -19.2 % en 24 h"
  },
  {
   "t": "2026-12-22T14:40:53.353664+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la réunion d'il y a 30 minutes, et le SPY est à -0,57%. MP (+10%) n'a pour seule news qu'une nomination au conseil, et elle ne gagne que 3,3% depuis l'ouverture, donc pas d'opportunité exceptionnelle. La chute des semi-conducteurs (restrictions d'exportation) touche des titres que le desk ne porte pas. La consigne du comité sur CTRI n'est pas remplie : aucune dégradation, vente d'initié ni placement dans les news, et le prix de 25,41 $ reste sous le seuil de 26,3 $."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-22T14:41:08.606266+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "",
   "placement": {
    "achats": [
     {
      "symbol": "SGOV",
      "qty": 11,
      "notional": 1103.41,
      "statut": "exécuté"
     },
     {
      "symbol": "IEF",
      "qty": 9,
      "notional": 816.75,
      "statut": "exécuté"
     },
     {
      "symbol": "GLD",
      "qty": 1,
      "notional": 329.46,
      "statut": "exécuté"
     }
    ],
    "raison": "Le marché est nerveux (NVDA -4,5 %, AMD -7 %, SPY -0,6 %) et le portefeuille est déjà très exposé aux actions (ALM, CTRI, SPY), donc je renforce surtout SGOV, qui reste la réserve que le comité vendra en premier, et IEF. Je complète avec un peu d'or et un petit ajout de SPY, sans dépasser aucun plafond."
   }
  },
  {
   "t": "2026-12-22T14:55:43.039201+00:00",
   "haiku": {
    "suspect": true,
    "raison": "SIF (+46,18 %) fait un mouvement exceptionnel avec une raison identifiable (rachat par Arcline). Des titres suivis bougent aussi de plus de 5 % : ASTS (-8,01 %), INTC (-6,26 %), VOYG (-6,20 %)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la dernière réunion, tenue il y a 45 min. SIF (+46 %, rachat par Arcline) n'est qu'à +0,46 % depuis l'ouverture : le gain s'est fait pendant la nuit, et le cours d'un titre racheté reste plafonné près du prix d'offre. La consigne CTRI n'est pas remplie : aucune dégradation, vente d'initié ou placement dans les news, et le cours (25,17) est sous 26,3. Aucun résultat imminent sur une position."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T15:10:50.714218+00:00",
   "haiku": {
    "suspect": true,
    "raison": "ALM en position +4,52% sur la journée (seuil ±3% atteint), avec un gain de +4,08% depuis le dernier passage. Candidat SIF +46% avec annonce de rachat par Arcline (fusion)."
   },
   "sonnet": {
    "reveil": true,
    "raison": "ALM, position du portefeuille, a pris +4,08% depuis le dernier passage (+4,52% sur la journée) et remonte de près de 5% depuis le plus bas de l'heure, au-delà du seuil de ±3%. Son gain atteint +5,8% alors que le filet courtier est à 8,10 $, loin sous le cours : le comité doit décider d'encaisser ou de tenir. SIF (+46%) a déjà fait son mouvement avant l'ouverture (+0,46% depuis l'ouverture) et n'est pas une opportunité accessible."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T15:18:47.310371+00:00",
   "haiku": {
    "suspect": true,
    "raison": "ALM en hausse de +5,79 % sur la journée (position en portefeuille, seuil ±5 % atteint). SIF (scanner, hors portefeuille) bondit de +45,95 % sur une acquisition annoncée par Arcline, raison identifiable dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Réunion tenue il y a 8 minutes. ALM (+1,14 % depuis le dernier passage) est à son plus haut de l'heure et ne rend rien de son gain ; sa news de jalon date de la veille. SIF a fait son mouvement pendant la nuit (+0,3 % depuis l'ouverture) sur une acquisition en cash, donc plus accessible. MP n'a aucun catalyseur sérieux (simple élection au conseil). Aucune consigne du comité sur CTRI n'est remplie : pas de news, et le cours de 25,38 reste sous 26,3."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T15:22:01.499164+00:00",
   "haiku": {
    "suspect": true,
    "raison": "ALM (position) en hausse de +6,09 % sur la journée, au-delà du seuil de ±3 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "ALM est à son plus haut du moment (+0,02 % depuis le dernier passage), sans nouvelle du jour : le communiqué Sangdong date de la veille et la réunion tenue il y a 11 minutes l'avait sous les yeux. Aucun gain n'est rendu et le filet est loin (8,22). La consigne CTRI n'est pas remplie (aucune dégradation, vente d'initié ou placement, prix 25,3 sous 26,3). MP (+8 % depuis l'ouverture) n'a aucun catalyseur clair (simple nomination au conseil), les autres candidats ont bougé avant l'ouverture, et le marché est stable."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T15:25:19.872027+00:00",
   "haiku": {
    "suspect": true,
    "raison": "ALM (position) en hausse de +5,61% sur la journée, au-dessus du seuil de ±3%."
   },
   "sonnet": {
    "reveil": false,
    "raison": "ALM est à +5,6% depuis l'ouverture sans news nouvelle (le communiqué Sangdong date de la veille). Il est à -0,24% depuis le dernier passage, près de son plus haut, et ne rend donc pas son gain. Le comité s'est réuni il y a 14 minutes. Aucune consigne CTRI n'est remplie : pas de news, et le cours 25,34 reste sous 26,3. MP n'a pas de catalyseur (simple nomination au conseil) et SIF a déjà fait son mouvement (+0,3% depuis l'ouverture)."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T15:25:59.931005+00:00",
   "haiku": {
    "suspect": true,
    "raison": "ALM (position) en hausse de +5,61 % sur la journée. SIF (candidat scanner) bondit de +45,95 % avec une raison identifiable : rachat par Arcline."
   },
   "sonnet": {
    "reveil": false,
    "raison": "ALM (+5,61 %) n'a aucune nouvelle du jour : son communiqué date d'hier et le comité, réuni il y a 15 minutes, a déjà vu ce mouvement. SIF (+45,95 %, rachat par Arcline) ne fait que +0,3 % depuis l'ouverture, donc le gain s'est fait pendant la nuit et n'est plus accessible. MP et USAR n'ont pas de catalyseur clair, la consigne du comité sur CTRI n'est pas remplie, et aucun résultat imminent ni décrochage du marché ne justifie un réveil."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T15:40:49.400454+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la réunion d'il y a 30 min, et aucune consigne du comité n'est remplie (pas de dégradation, de vente d'initié ni de placement sur CTRI, cours bien sous 26,3). SIF a fait son mouvement avant l'ouverture (+0,3% depuis l'ouverture). MP et USAR montent avec le secteur des terres rares sans catalyseur clair, seulement des news mineures ou anciennes. Pas de résultat imminent, et les filets du courtier sont loin."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-22T15:55:53.469065+00:00",
   "haiku": {
    "suspect": true,
    "raison": "SIF +45,8 % avec annonce d'acquisition par Arcline (opportunité scanner), et INTC -5,97 % sur un titre suivi."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la dernière réunion, il y a 45 minutes. SIF (+45,8 %) a fait son mouvement avant l'ouverture (+0,19 % depuis l'ouverture) et c'est une acquisition à prix fixe, donc rien d'accessible. INTC n'est pas en portefeuille. La consigne du comité sur CTRI n'est pas remplie : pas de dégradation, de vente d'initié ni de placement, et le prix est loin de 26,3. ALM recule vers son filet à 8,22, ce qui est déjà géré par le courtier."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T15:59:14.315917+00:00",
   "haiku": {
    "suspect": true,
    "raison": "SIF +45,8% sur une annonce de rachat par Arcline (opportunité scanner), INTC -6,08% sur un titre suivi, et ALM a perdu 4,5% depuis son plus haut de l'heure en rendant vite son gain."
   },
   "sonnet": {
    "reveil": false,
    "raison": "SIF a gappé de nuit sur le rachat (+0,19 % seulement depuis l'ouverture), donc le gain n'est plus accessible. INTC n'est pas en portefeuille et sa news est positive. ALM a certes rendu une partie de son pic de séance, mais son gain réel n'est que de +2,5 % (26 $), le filet à 8,22 $ le protège et le comité s'est réuni il y a 48 minutes. La consigne CTRI n'est pas remplie : aucune news d'analyste, de vente d'initié ou de placement, et le prix est loin de 26,30 $."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T16:02:35.120157+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunités scanner : SIF +45,79 % avec acquisition annoncée par Arcline (fusion), WYY +25,11 % (couverture Buy), COHR -13,56 % et AXTI -14,48 % sur des mouvements ≥8 %. Mouvement suivi : INTC -5,82 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % : ALM +1,39 % et CTRI -0,43 % sur le jour, SPY -0,56 %. SIF (+45 %) et WYY ont fait leur mouvement avant l'ouverture, et le gain n'est plus accessible (+0,19 % et -7,15 % depuis l'ouverture). ALM a reculé de son sommet de l'heure mais se stabilise (+0,11 % depuis le dernier passage), avec un filet à 8,22 $. La consigne du comité sur CTRI n'est pas remplie : aucune dégradation d'analyste, vente d'initié ni placement dans les news, et le prix reste sous 26,30 $."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T16:10:47.030608+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : SIF +45,8 % avec une raison identifiable (accord de rachat par Arcline). Signaux secondaires : MP +11 % (candidat, raison peu claire), INTC -6,2 % (titre suivi, news contradictoires)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (ALM +0,6 %, CTRI -1,1 %, SPY -0,6 %), il n'y a pas de résultat imminent et la consigne CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement, cours 25,12 sous 26,3). SIF (+45,8 %, rachat par Arcline) est à +0,22 % depuis l'ouverture : le gain s'est fait avant l'ouverture, et le prix d'une offre de rachat plafonne la suite. MP (+3,9 % depuis l'ouverture, news sans lien avec la hausse) et INTC (-6,2 %, news plutôt positive, non détenu) ne justifient pas un réveil."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T16:25:49.482023+00:00",
   "haiku": {
    "suspect": true,
    "raison": "SIF +45,75 % avec une fusion annoncée (rachat par Arcline), INTC -6,3 % et MP +12,08 % sur les variations du jour, et plusieurs candidats du scanner au-delà de ±8 % (WYY, AXTI, COHR) avec une raison identifiable dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (ALM +1,09 %, CTRI -1,34 %, SPY -0,78 %), aucun résultat imminent, et la consigne du comité sur CTRI n'est pas remplie (pas de dégradation, vente d'initié ou placement, prix 25,07 sous 26,3). SIF (+0,16 % depuis l'ouverture) et WYY (-6,72 % depuis l'ouverture, sans catalyseur du jour) ont fait leur mouvement avant l'ouverture. MP (+4,91 % depuis l'ouverture) n'a pour seule news qu'une élection au conseil, sans catalyseur clair. Le recul des valeurs optiques (AXTI, COHR) touche des titres non détenus."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T16:40:48.873640+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la dernière réunion (ALM -0,48%, CTRI +0,32% depuis le dernier passage), le SPY recule de 0,65% seulement et aucun résultat n'est imminent. Les consignes du comité sur CTRI ne sont pas remplies : pas de dégradation, de vente d'initié ni de placement dans les news, et le prix de 25,18 est loin du seuil de 26,3. SIF (+45,7%, rachat) est stable depuis l'ouverture, donc le gain est déjà fait. FLO (+9,3% depuis l'ouverture) n'a pour seule news qu'un amendement de crédit, sans catalyseur clair. MP n'a qu'une nomination au conseil."
   },
   "note": "ronde horaire",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T16:44:03.382213+00:00",
   "haiku": {
    "suspect": true,
    "raison": "INTC à -5,88% sur un titre suivi (ses news sont pourtant positives). Candidats scanner hors portefeuille avec mouvements exceptionnels et raisons identifiables : SIF +45,7% (acquisition par Arcline), WYY +23,74%, AXTI -15,01% (vente d'actions par le CEO)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la dernière réunion (il y a 93 min) : CTRI -0,91% sur le jour, ALM +0,24%, SPY -0,64%. La consigne du comité sur CTRI n'est pas remplie (ni dégradation, ni vente d'initié, ni placement). INTC n'est pas détenu. SIF est à +0,13% depuis l'ouverture, donc son gain est déjà fait. MP n'a qu'une nomination au conseil comme news, sans catalyseur clair. Aucun résultat imminent, et le recul d'ALM reste géré par son filet courtier."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T16:47:18.510924+00:00",
   "haiku": {
    "suspect": true,
    "raison": "INTC -5,76 % sur le jour (titre suivi, au-delà de ±5 %). SIF +45,7 % (scanner, hors portefeuille) avec une raison identifiable : rachat par Arcline."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % (SPY −0,65 %, CTRI −0,94 % sur le jour, ALM +0,06 %), et la consigne du comité sur CTRI n'est pas remplie : ni dégradation, ni vente d'initié, ni placement dans les news, et le prix de 25,17 $ reste sous 26,3 $. INTC n'est pas détenue et sa news est positive. SIF (+45,7 %) a fait son mouvement avant l'ouverture (+0,13 % depuis l'ouverture) et son cours est calé sur le prix de rachat. MP et FLO n'ont pas de catalyseur clair."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T16:55:48.633524+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : SIF (candidat scanner, hors portefeuille) +45,6 % avec une raison identifiable dans les news (accord de rachat par Arcline Investment Management)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "SIF (+45,6 %) est une cible de rachat dont le gain s'est fait avant l'ouverture : +0,05 % depuis l'ouverture, donc plus rien d'accessible. Aucune position ne bouge de ±3 %, aucun résultat n'est imminent et la consigne du comité sur CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement). Le recul d'ALM vers son filet est déjà géré par le courtier."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T17:10:39.410611+00:00",
   "haiku": {
    "suspect": true,
    "raison": "INTC -5,95 % sur un titre suivi ; SIF +45,5 % (candidat hors portefeuille) avec une news d'acquisition identifiable."
   },
   "sonnet": {
    "reveil": false,
    "raison": "INTC n'est pas en portefeuille, donc son -5,95 % ne justifie rien. SIF (+45 %, rachat par Arcline) a fait son mouvement avant l'ouverture : +0,02 % depuis l'ouverture, cours calé sur le prix d'offre, aucun gain accessible. Aucune position ne bouge de ±3 % (CTRI -0,16 % depuis l'ouverture, SPY -0,43 %), aucun résultat imminent, aucune consigne du comité remplie (pas de dégradation, vente d'initié ou placement sur CTRI, prix 25,06 sous 26,3)."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T17:25:43.553589+00:00",
   "haiku": {
    "suspect": true,
    "raison": "INTC chute de -6,16% (titre suivi, seuil ±5% franchi). Opportunités scanner : SIF +45,5% avec rachat annoncé par Arcline, WYY +24,7% avec couverture Buy de HC Wainwright, MP +11,2% (candidat hors portefeuille)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "INTC (-6,16 %) est suivi mais pas détenu, et sa news du jour est plutôt positive. SPY à -0,9 % n'est pas un décrochage, et aucune position n'approche ±3 % ni son filet. SIF a fait son +45 % pendant la nuit (+0,02 % depuis l'ouverture) et WYY est à -7,5 % depuis l'ouverture avec une news datée du 27/11. MP n'a pas de catalyseur clair. La consigne CTRI n'est pas remplie : aucune dégradation, vente d'initié ou placement dans les news, et le prix de 25,10 reste sous 26,3."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T17:55:40.925881+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la dernière réunion, qui date de 15 minutes (CTRI -0,79 % sur le jour, SPY -0,76 %). La consigne du comité sur CTRI n'est pas remplie : ni dégradation, ni vente d'initié, ni placement dans les news, et le prix reste sous 26,30 $. SIF (+45 %, rachat) est stable depuis l'ouverture (+0,06 %), donc le gain est déjà passé. MP (+11,85 %) n'a pas de catalyseur clair, seulement une nomination au conseil. Aucun résultat imminent."
   },
   "note": "ronde horaire",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T17:58:50.626908+00:00",
   "haiku": {
    "suspect": true,
    "raison": "SIF +45,5 % sur une acquisition (Arcline), signal d'opportunité ; titres suivis en forte variation : MP +11,9 %, INTC -6,0 %, VOYG -5,9 %, ASTS -8,0 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI -0,83 %, SPY -0,79 %, GLD -0,84 %), aucun résultat imminent, et la consigne du comité sur CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement ; cours 25,20 sous le seuil de 26,30). SIF (+45,5 %) est une cible de rachat dont le gain s'est fait avant l'ouverture (0,0 % depuis l'ouverture), donc inaccessible ; MP (+11,9 %) n'a pas de catalyseur clair (simple nomination au conseil) et ne fait que +4,7 % depuis l'ouverture."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T18:02:01.773781+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements de titres suivis au-delà de ±5% (INTC -5,97 %, VOYG -6,33 %, ASTS -7,98 %) et candidats du scanner hors portefeuille à plus de ±8 % avec une raison dans les news (SIF +45,52 % sur rachat par Arcline, WYY +24,31 % sur initiation de couverture)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % (CTRI -0,89 %, SPY -0,76 %), et la réunion date de 21 minutes. INTC, VOYG et ASTS ne sont pas portés. SIF (+45 %) a fait son gain avant l'ouverture et reste à 0,0 % depuis, donc rien n'est accessible. WYY est à -7,7 % depuis l'ouverture et sa news date du 27/11. MP (+12 %) n'a pas de catalyseur clair. Aucune consigne du comité sur CTRI n'est remplie : pas de news de dégradation, de vente d'initié ou de placement, et le prix haut de 26,30 $ n'est pas atteint."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T18:10:48.927995+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : SIF +45,6 % sur une acquisition annoncée (hors portefeuille, mouvement ±8 %+ avec raison identifiée). Titres suivis à ±5 %+ : ASTS -8,3 %, INTC -6,0 %, VOYG -6,2 %, NAT +6,0 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "SIF +45,6 % sur le rachat par Arcline est à +0,03 % depuis l'ouverture : le gain s'est fait avant l'ouverture et n'est plus accessible (cours collé au prix d'offre). Aucune position ne bouge de ±3 % (SPY -0,74 %, CTRI -1,22 %, GLD -0,85 %), aucun résultat imminent, aucune consigne du comité déclenchée (pas de dégradation, vente d'initié ni placement sur CTRI, cours sous 26,30 $). Les mouvements d'ASTS, INTC et VOYG concernent des titres non portés."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T18:25:45.984565+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Candidats scanner: SIF +45,5% (rachat par Arcline annoncé) et WYY +26,6% (couverture HC Wainwright, Buy). Titres suivis: MP +13,7%, ASTS -7,8%, VOYG -6,4%, INTC -5,6%, NAT +5,9%."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % depuis la dernière réunion (il y a 45 min) et aucune consigne du comité sur CTRI n'est remplie. SIF (+45 %) est un rachat à prix fixe : le gain s'est fait avant l'ouverture (0,0 % depuis l'ouverture). WYY est à -6 % depuis l'ouverture et sa news date du 27/11. MP n'a pas de catalyseur clair (simple élection au conseil)."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T18:40:44.455877+00:00",
   "haiku": {
    "suspect": true,
    "raison": "ASTS -7,98 % et INTC -5,08 % sur la journée (titres suivis, ≥5 %). Opportunité scanner : SIF +45,5 % avec une annonce d'acquisition par Arcline, et WYY +26,8 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position détenue (CTRI, GLD, IEF, SGOV, SPY) ne bouge de ±3 %, et aucune consigne du comité sur CTRI n'est remplie (pas de dégradation, de vente d'initié ni de placement, prix loin de 26,3). SIF (+45 %) est bloqué au prix de l'offre d'Arcline (0 % depuis l'ouverture), donc inaccessible. WYY a une news ancienne et recule de 5,9 % depuis l'ouverture, et MP n'a pas de catalyseur clair."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T18:43:52.321766+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : SIF +45,5 % sur une offre de rachat (Arcline). Mouvements de titres suivis : ASTS -8 %, MP +14 %, NAT +6,6 %, VOYG -5,6 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "SIF (+45,5 %, rachat Arcline) est stable à 0,0 % depuis l'ouverture : le gain s'est fait avant l'ouverture et le prix colle à l'offre, donc plus rien d'accessible. Aucune position du portefeuille ne bouge de ±3 % (CTRI -1,1 %, SPY -0,5 %, GLD -0,7 %), aucun résultat imminent, et aucune consigne du comité n'est remplie (CTRI à 25,12 $, sous 26,30 $, sans dégradation, vente d'initié ni placement)."
   },
   "note": "",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T18:46:58.607952+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI -0,98 % sur le jour, +0,24 % depuis l'ouverture, sans news ni dégradation, vente d'initié ou placement, et sous les 26,3 $ de la consigne). SIF (+45 %) a fait son gain pendant la nuit sur l'offre de rachat (0 % depuis l'ouverture) et MP n'a comme news que la nomination d'un administrateur, donc aucune opportunité exceptionnelle accessible, ni résultat imminent."
   },
   "note": "ronde horaire",
   "rapprochee": true
  },
  {
   "t": "2026-12-22T18:55:51.130779+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Candidat scanner SIF +45,5 % avec une raison identifiable (acquisition par Arcline), hors portefeuille. Mouvements de titres suivis au-delà de ±5 % : ASTS -7,69 % et VOYG -5,78 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI -1,06 %, SPY -0,46 %, GLD -0,79 %), il n'y a ni résultat imminent ni consigne du comité remplie sur CTRI. SIF (+45 %, rachat par Arcline) est à 0,0 % depuis l'ouverture : le gain s'est fait avant l'ouverture, et le cours reste calé sur le prix de l'offre. MP (+8 % depuis l'ouverture) n'a pas de catalyseur clair, seulement une nomination au conseil. ASTS et VOYG sont suivis mais non détenus."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T19:10:43.888246+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements de titres suivis ≥5% (ASTS -7,54 %, VOYG -5,44 %, NAT +6,99 %) et opportunité scanner : SIF +45,56 % avec annonce d'acquisition identifiable dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% (CTRI -0,89%, SPY -0,52%) et aucune news ne les touche ; la consigne CTRI n'est pas remplie (pas de dégradation, d'initié ni de placement, prix 25,19 sous 26,3). SIF (+45,56%) est une cible de rachat dont le gain s'est fait avant l'ouverture (+0,03% depuis l'ouverture), donc inaccessible ; MP n'a qu'une news mineure de conseil d'administration."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T19:25:39.084783+00:00",
   "haiku": {
    "suspect": true,
    "raison": "ASTS -7,3 % (titre suivi, mouvement ≥5 %) ; VOYG -5,7 %. Opportunité scanner : SIF +45,6 % sur une acquisition annoncée par Arcline, et MP +18,1 % (candidat hors portefeuille, ≥8 %)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille (CTRI, GLD, IEF, SGOV, SPY) ne bouge de ±3 % et aucune consigne du comité n'est remplie (pas de dégradation, vente d'initié ou placement sur CTRI ; prix 25,17 sous 26,3). SIF +45,6 % pour une acquisition est à +0,03 % depuis l'ouverture : le gain s'est fait avant l'ouverture, hors de portée. MP +18,1 % n'a qu'une news mineure (nomination au conseil), sans catalyseur clair. ASTS et VOYG ne sont pas en portefeuille et ne justifient rien."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T19:40:40.649684+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% sur la journée (CTRI -0,91%, SPY -0,54%, GLD -0,61%), aucun résultat imminent, et la consigne CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement, cours 25,18 sous 26,3). SIF (+45%) a fait son mouvement avant l'ouverture (0% depuis l'ouverture) sur un rachat à prix fixé. MP (+9,6% depuis l'ouverture) n'a pas de catalyseur clair dans les news (seulement une nomination au conseil), donc pas d'opportunité exceptionnelle justifiant un réveil."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-22T19:55:50.860183+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements de plus de 5 % sur des titres suivis (MP, NAT, VOYG, ASTS), dont certains avec une news identifiable ; opportunités du scanner (SIF +45 % sur rachat, WYY +25 %) ; le signal de la consigne CTRI n'est pas déclenché."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position détenue ne bouge de ±3 % (SPY -0,6 %, CTRI -0,5 % sur le jour), pas de résultat imminent, et la consigne CTRI n'est pas remplie (aucune dégradation, vente d'initié ou placement d'actions dans les news). SIF (rachat) est à 0 % depuis l'ouverture, donc le gain n'est plus accessible. WYY est à -7,4 % depuis l'ouverture et sa news date de novembre. MP (+8,6 % depuis l'ouverture) n'a pour seule actualité qu'une nomination au conseil, ce qui n'est pas un catalyseur clair."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T20:10:45.964900+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : SIF bondit de +45,5 % avec une raison identifiable (rachat par Arcline). Mouvements de titres suivis ≥5 % : MP +13,8 %, ASTS -8,7 %, NAT +6,5 %, VOYG -5,3 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % : CTRI -0,85 % sur la journée, SPY -0,61 %, GLD -0,74 %, IEF et SGOV stables. SIF (+45,5 %, rachat par Arcline) est à +0,02 % depuis l'ouverture : le gain s'est fait pendant la nuit et n'est plus accessible, et le prix d'une offre d'achat est de toute façon plafonné. MP (+13,8 %) n'a qu'une nomination au conseil comme news, ce qui n'est pas un catalyseur clair. La consigne du comité sur CTRI (dégradation, vente d'initié, placement) n'est pas remplie, et aucun résultat n'est imminent."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T20:30:06.874934+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : SIF +45,5 % sur une acquisition annoncée (Arcline). Mouvements inhabituels sur titres suivis : MP +13,4 %, BAND +11 %, AVEX +7,9 %, NAT +6,7 %, KMPR +6,1 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "SIF (+45,5 % sur le rachat par Arcline) est à +0,02 % depuis l'ouverture : le gain s'est fait avant l'ouverture et n'est plus accessible. MP et BAND ne sont pas en portefeuille et leurs news ne sont pas de vrais catalyseurs. Aucune position ne bouge de ±3 % (CTRI -0,51 %, SPY -0,54 %), aucun résultat n'est imminent, la consigne du comité sur CTRI n'est pas remplie (cours 25,28 sous 26,3, pas de dégradation, de vente d'initié ni de placement) et la dernière réunion date de 6 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-22T20:40:42.474213+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% (CTRI +0,72% depuis l'ouverture, SPY -0,52%), et la dernière réunion date de 16 minutes. SIF (+45%, rachat) a fait son mouvement avant l'ouverture (+0,02% depuis l'ouverture) et WYY est à -8,9% depuis l'ouverture. MP et BAND bougent fort, mais leurs news (nomination au conseil, task force robocalls) ne sont pas un catalyseur clair. Aucune consigne du comité n'est remplie pour CTRI, qui reste sous 26,3 $, sans dégradation, vente d'initié ni placement."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-22T20:55:44.024467+00:00",
   "haiku": {
    "suspect": true,
    "raison": "SIF +45,65 % avec une fusion annoncée (rachat par Arcline), opportunité scanner ; BAND +11,73 % sur un titre suivi, AVEX +7,82 %, NAT +7,64 % et MP +13,38 % sur des titres suivis."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % (CTRI -0,85 %, SPY -0,4 %), aucun résultat imminent et aucune consigne du comité n'est remplie. SIF (+0,09 % depuis l'ouverture) a fait son gap pendant la nuit et reste collé au prix du rachat. BAND (+16,6 % depuis l'ouverture) n'a pas de catalyseur clair (news de 3 jours, sur une injonction réglementaire) et son volume est faible. MP n'a qu'une nomination au conseil comme news. La réunion date de 31 minutes, on dort."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T14:40:56.973456+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la dernière réunion (il y a 30 min) : CTRI 25,28 $ (+5,8 % sur l'entrée, 0 % sur le jour), SPY +0,18 %, GLD, IEF et SGOV stables. Aucun résultat imminent et aucune consigne du comité déclenchée (pas de dégradation, de vente d'initié ou de placement sur CTRI, prix sous 26,3 $). Les mouvements du scanner (NUAI, USAR, UUUU, ALM) ont surtout eu lieu avant l'ouverture, ou n'ont qu'une faible variation depuis l'ouverture, donc ne sont plus accessibles."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-23T14:41:08.802964+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "",
   "placement": {
    "achats": [
     {
      "symbol": "SGOV",
      "qty": 3,
      "notional": 300.96,
      "statut": "exécuté"
     },
     {
      "symbol": "IEF",
      "qty": 3,
      "notional": 272.19,
      "statut": "exécuté"
     }
    ],
    "raison": "Le marché est calme et légèrement haussier, donc je donne un peu plus à SPY, mais le portefeuille a déjà 31,6% en actions (SPY et CTRI), donc je ne force pas. Le reste va à SGOV (qui reste proche de son plafond, pour que le comité puisse la vendre en premier), à IEF et à GLD, sans dépasser aucun plafond."
   }
  },
  {
   "t": "2026-12-23T14:55:52.251784+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements de +5% ou plus sur des titres suivis (USAR +18%, ALM +13%, NUAI +13%, UUUU +12%, AGLT +9%, MP +7%). Opportunité scanner : RETO +83%, expliqué par une consolidation d'actions annoncée."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3% (CTRI +0,22%, SPY +0,24%, GLD -0,58%) et aucun résultat n'est imminent. La consigne CTRI n'est pas remplie (cours 25,34 sous 26,3, aucune dégradation, vente d'initié ou placement). RETO (+83%) ne s'explique que par une consolidation d'actions, pas par un vrai catalyseur. Les hausses USAR, ALM, UUUU et MP sont sectorielles et reposent sur des news vieilles de 2 à 5 jours : on dort."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T15:10:55.750050+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements journaliers de +5% et plus sur des titres suivis : NUAI +13,8%, USAR +13,4%, ALM +12,3%, UUUU +10,5%, MP +5,4%. Candidats du scanner : RETO +87%, CLRO +48%, aucune cause claire pour ces deux-là."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3% (CTRI +0,24%, SPY +0,22%, GLD -0,72%) et le marché est calme. Les gros mouvements (NUAI, USAR, ALM, UUUU, MP) concernent des titres non portés, et le gain est surtout déjà fait (NUAI -3,9% depuis l'ouverture ; ALM/USAR/UUUU +4 à +6% depuis l'ouverture sur des news vieilles de 1-2 jours, schéma de pic non tenu déjà vu). RETO (consolidation d'actions) et CLRO (-1,2% depuis l'ouverture) n'ont pas de catalyseur exploitable. Aucune consigne du comité remplie, pas de résultat imminent, et une réunion a eu lieu il y a 60 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T15:25:52.877762+00:00",
   "haiku": {
    "suspect": true,
    "raison": "ALM +10,18 % et NUAI +12,62 % (titres suivis, ±5 % et plus) ; opportunités scanner avec raison identifiable : RETO +81,93 % (consolidation d'actions), HUBG -19 % (audit et dégradation), ANT +10,17 % (news Anthropic)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille (CTRI, GLD, IEF, SGOV, SPY) ne bouge de ±3 % et la consigne CTRI n'est pas remplie (aucune dégradation, vente d'initié ou placement dans les news). Côté scanner, RETO ne monte que sur une consolidation d'actions, NUAI a rendu son gain (-4,9 % depuis l'ouverture) et la news d'ALM date de deux jours. ANT (+8 % depuis l'ouverture) a pour seul catalyseur de nouvelles fonctions de dictée, trop mince pour réveiller le comité hors planning."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T15:40:52.248431+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position n'atteint ±3% depuis la dernière réunion, il y a 90 min : CTRI +0,36% du jour, SPY +0,05%, GLD -0,7%. Pas de résultats imminents et aucune consigne du comité remplie sur CTRI (pas de dégradation, de vente d'initié ni de placement ; 25,37 reste sous 26,3). Côté scanner, CLRO et RETO ont fait leur mouvement avant l'ouverture, et USAR, ALM et NUAI n'ont pas de catalyseur frais ni de gain accessible depuis l'ouverture."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-23T15:56:03.561906+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Titres suivis en hausse de plus de 5% (USAR +16,19 %, ALM +12,28 %, NUAI +7,73 %, UUUU +7,47 %, MP +6,95 %). Candidats du scanner au-dessus de 8 % avec raison identifiable dans les news (USAR, ALM). NUAI est en baisse de 9 % depuis l'ouverture."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % (CTRI +0,57 %, SPY +0,06 %, GLD -0,57 %), aucun résultat imminent, et la consigne CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement, cours sous 26,3). USAR et ALM montent, mais leurs news ont 2 à 5 jours (Sangdong du 21/12, Lutnick du 18/12) : c'est un mouvement sectoriel sans fait nouveau, et ALM n'est qu'à +6,2 % depuis l'ouverture. Le cas ALM de la veille a montré qu'un tel pic se dégonfle, et la réunion date de 105 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T16:11:00.684877+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs titres suivis bougent de plus de 5% (USAR +16,9%, ALM +13%, NUAI +11,3%, UUUU +9,1%, MP +7,9%, FLO -5,1%). Opportunités scanner avec news identifiables : USAR, ALM, NUAI, UUUU, ANT, RETO."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI +0,04 %, SPY +0,08 %, GLD -0,62 %), aucun résultat imminent, et la consigne CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement ; 25,29 $ reste sous 26,3 $). Le mouvement des terres rares (USAR +8,7 % depuis l'ouverture, ALM +6,9 %, MP +2,5 %) n'a pas de catalyseur frais : les news datent des 18 et 21/12, et la leçon ALM du 22/12 montre que ce type de pic se dégonfle. Le comité s'est réuni il y a 120 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T16:25:55.856036+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : USAR (+18,17 %) et ALM (+14,97 %) font des mouvements supérieurs à 8 % avec une raison identifiée dans les news (clarification sur le financement gouvernemental, plein régime de l'usine de tungstène). NUAI (+10,27 %) et UUUU (+8,62 %) ont aussi des news identifiées."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % (CTRI +0,28 %, SPY +0,11 %, GLD -0,52 %). La consigne CTRI n'est pas remplie : pas de dégradation, de vente d'initié ni de placement, et le cours 25,35 reste sous 26,3. USAR et ALM montent fort, mais leurs news datent de plusieurs jours (18/12 et 21/12) et une partie du gain s'est faite avant l'ouverture. Le schéma ressemble au pic d'ALM du 22/12, qui avait été rendu en deux heures. La réunion date de 135 minutes : on dort."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T16:40:57.504570+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de façon notable (CTRI -0,16 %, SPY +0,17 %), le marché est calme et aucun résultat n'est imminent. La consigne du comité sur CTRI n'est pas remplie : pas de dégradation, de vente d'initié ni de placement dans les news, et le cours est sous 26,3. Le mouvement des terres rares (USAR, ALM, MP) n'a pas de catalyseur clair et frais, les news datant de plusieurs jours. Les autres candidats (CLRO, RETO, NUAI) ont fait leur mouvement avant l'ouverture ou reculent depuis, et la news d'ANT est trop mince."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-23T16:56:00.302731+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements de ±5% et plus sur plusieurs titres suivis (USAR +21,4 %, ALM +15,6 %, NUAI +11,3 %, UUUU +10 %, MP +9,3 %, FLO -6,3 %, AGLT -4 %). Candidats scanner hors portefeuille au-delà de +8 % avec raisons dans les news (USAR, ALM, NUAI, UUUU)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % (CTRI +0,08 %, SPY +0,14 %, GLD -0,37 %), il n'y a aucun résultat imminent, et la consigne du comité sur CTRI n'est pas remplie (aucune dégradation, vente d'initié ou placement, cours 25,30 sous 26,30). Le mouvement des terres rares (USAR +12,9 % depuis l'ouverture, ALM +9,4 %) repose sur des news vieilles de plusieurs jours, sans catalyseur frais ; MP et UUUU sont à moins de +4 % depuis l'ouverture. Le cas ALM/MP du 22/12 montre que ce type de pic se dégonfle vite, donc on dort."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T17:11:03.790526+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Titres suivis en forte baisse : FLO -6,5 % (activiste à 7,2 %) et AGLT -5,6 %. Opportunité scanner : USAR +19,6 % avec news identifiée, ALM +13,7 % avec news identifiée."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position détenue (CTRI, GLD, IEF, SGOV, SPY) ne bouge de ±3 %, aucun résultat n'est imminent et la consigne CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement ; prix 25,26 contre seuil haut 26,3). FLO et AGLT ne sont pas portées. USAR (+19,6 %) et ALM (+13,7 %) montent surtout avec le secteur terres rares (MP, UUUU), sans news fraîche (18/12 et 21/12). Ce cas ressemble au pic d'ALM déjà rendu hier, donc pas d'opportunité exceptionnelle."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T17:25:50.233743+00:00",
   "haiku": {
    "suspect": true,
    "raison": "FLO -5,92% sur un titre suivi (activiste à 7,2%), AGLT -4,84% et KBR -4,2%; candidats scanner au-delà de +8% avec news identifiables (RETO +30,46%, CLRO +42,45%, USAR +20,05%, ALM +14,13%, UUUU +10,76%)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille (CTRI -0,12%, SPY +0,27%, GLD, IEF, SGOV) ne bouge de ±3%, et aucune consigne du comité n'est remplie : pas de dégradation, de vente d'initié ni de placement sur CTRI, et le cours de 25,25 reste sous le prix haut de 26,3. Les gros mouvements du scanner sont soit déjà faits pendant la nuit (CLRO -4,8% et RETO -18% depuis l'ouverture, NUAI -9,6%), soit portés par des news anciennes ou minces (ALM, UUUU, USAR, MP) ; FLO, AGLT et KBR ne sont pas en portefeuille et une réunion a eu lieu il y a 195 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T17:41:02.530442+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la dernière réunion (il y a 9 min), aucune news majeure sur CTRI, GLD, IEF, SGOV ou SPY, pas de résultats imminents et la consigne CTRI n'est pas remplie (CTRI à 25,29 sous 26,3, aucune dégradation, vente d'initié ou placement). Les gros mouvements du scanner (USAR, ALM, MP, UUUU, ANT) sont soit sans catalyseur nouveau, soit déjà joués à l'ouverture ; CLRO, RETO et NUAI sont en baisse depuis l'ouverture, donc inaccessibles."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-23T17:55:55.225102+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Candidats scanner hors portefeuille à plus de +8% avec une raison dans les news : USAR +22,75% (financement gouvernemental), ALM +15,63% (Sangdong), UUUU +12,4%, ANT +10,41%. Mouvements ≥5% sur des titres suivis : MP +10,37%, NUAI +6,26%, QFIN +5,09%. News de cession/M&A : CHDN (vente de deux casinos, 940 M$), BXDC (acquisition de 5 Mds$)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % (CTRI +0,04 %, SPY +0,37 %, GLD, IEF et SGOV stables) et la consigne CTRI n'est pas remplie : pas de news d'analyste, d'initié ou de placement, et le cours 25,29 est sous 26,3. Les gros mouvements du scanner (USAR, ALM, UUUU, ANT) reposent sur des news de 1 à 5 jours déjà connues du comité, réuni il y a 24 minutes, sans catalyseur frais et clair, et une partie du gain s'est faite avant l'ouverture. On dort."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T18:11:06.468243+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs titres suivis dépassent ±5% (USAR +24,3%, UUUU +11,9%, MP +10,4%, ANT +10,3%). Côté scanner, ALM +15,2% a une raison identifiable dans les news (phase d'exploitation stabilisée à Sangdong)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la dernière réunion, qui date de 39 min : SPY +0,42%, CTRI -0,12% et le reste est stable. Il n'y a ni résultat imminent, ni consigne du comité remplie, puisque CTRI n'a aucune dégradation, vente d'initié ou placement au dossier et reste à 25,25 $, sous le seuil de 26,3 $. Le rallye des terres rares (USAR, MP, UUUU, ALM) est thématique, sans catalyseur frais : les news d'ALM et d'UUUU datent du 21/12 et sont déjà intégrées, celle d'USAR du 18/12. ANT n'a qu'une news mineure."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T18:25:52.968968+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunités scanner avec raison identifiable : ALM +14,31 % (Sangdong en régime stable), USAR +23,29 % (news gouvernement/Lutnick), ANT +10,34 % (nouvelles fonctions Claude). Signal aussi : BXDC +4,61 % sur acquisition de 5 Mds$ (fusion)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI -0,1 % sur le jour, SPY +0,48 %, le reste est stable), aucun résultat n'est imminent et la consigne du comité sur CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement, cours sous 26,3). Les hausses du scanner (USAR, ALM, UUUU, MP, ANT) reposent sur des news anciennes ou mineures et relèvent d'un mouvement sectoriel sur les terres rares, déjà vu à la réunion d'il y a 54 minutes ; le comité les verra à la prochaine réunion fixe."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T18:41:00.660341+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI +0,2 %, SPY +0,55 %, GLD, IEF et SGOV stables) et aucun résultat n'est imminent. La consigne CTRI n'est pas remplie : pas de dégradation, de vente d'initié ni de placement dans les news, et le cours (25,33) reste sous 26,3. Parmi les candidats du scanner, CLRO a déjà fait son mouvement (+0,36 % depuis l'ouverture) et RETO est un artefact de regroupement d'actions. USAR, ALM, UUUU, MP et ANT suivent un mouvement sectoriel sur les terres rares, avec des news vieilles ou mineures et sans catalyseur clair, et ALOY n'a aucune news : le comité les verra à la ré"
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-23T18:55:54.123379+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs signaux : USAR +20,2% et UUUU +13,1% sur titres suivis, ANT +10,3% et MP +8,6%, QFIN +5,4%. Opportunité scanner ALM +13,7% avec news identifiable (Sangdong). CLRO +46% et ALOY +27% sans news, RETO +37% lié à une consolidation d'actions."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI +0,2 %, SPY +0,57 %, GLD, IEF et SGOV stables), aucun résultat imminent et la consigne du comité sur CTRI n'est pas remplie (ni dégradation, ni vente d'initié, ni placement, cours 25,33 $ sous 26,3 $). Le rallye des terres rares et minerais critiques (USAR, UUUU, MP, ALM) repose sur des news anciennes ou mineures (ALM : Sangdong, déjà connue le 21/12 ; USAR : news du 18/12) et la réunion date de 84 min. Les leçons passées montrent que ces pics sectoriels se dégonflent, donc pas d'opportunité exceptionnelle."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T19:11:10.972623+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Titres suivis en forte hausse : USAR +23,0 %, UUUU +13,6 %, MP +10,4 %, ANT +10,3 %, NUAI +10,2 % (seuil ±5 %). Candidats scanner ALM, ALOY, CLRO et RETO en mouvements de ±8 % et plus."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI +0,4 %, SPY +0,6 %), aucun résultat n'est imminent et la consigne du comité sur CTRI n'est pas remplie : pas de dégradation, de vente d'initié ni de placement, et le cours reste sous 26,3. Le rallye des terres rares (USAR, UUUU, MP, ALM) repose sur une rumeur de restrictions chinoises et une partie du gain est déjà faite depuis l'ouverture ; la mémoire du desk montre que ces pics se dégonflent, et la dernière réunion date de 99 minutes. RETO est un artefact de regroupement d'actions et CLRO est à -2,5 % depuis l'ouverture."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T19:25:50.290409+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunités scanner : USAR (+23,02 %), UUUU (+12,89 %), MP (+10,66 %), NUAI (+10,57 %) et ANT (+10,36 %) bougent de plus de 8 % avec une raison identifiable dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI +0,16 %, SPY +0,53 %, GLD, IEF et SGOV stables), aucun résultat imminent, et la consigne CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement, cours 25,32 sous 26,3). Côté opportunités, le rallye des terres rares (USAR, MP, UUUU) est sectoriel, la news de USAR date du 18/12 et une bonne part du gain est déjà faite. Les catalyseurs d'ANT et de NUAI sont faibles (NUAI est à -6,6 % depuis l'ouverture). La réunion date de 114 minutes, le comité a déjà vu ce scanner et les leçons montrent que ces pics s'étiolent : on dort."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T19:40:59.299596+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% : CTRI +0,36% sur le jour (cours 25,37, sous le prix_haut de 26,3 de la consigne, et aucune dégradation, vente d'initié ni placement dans les news), SPY +0,58%, GLD, IEF et SGOV stables. Les candidats du scanner n'offrent rien d'exploitable : USAR (+16% depuis l'ouverture) et MP/UUUU/ANT portent un thème terres rares déjà vu, dont le pic matinal s'est dégonflé les jours précédents, sans catalyseur propre nouveau. RETO est un artefact de reverse split, CLRO et NUAI ont déjà fait leur mouvement ou reculent depuis l'ouverture. Aucun résultat imminent, et la dernièr"
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-23T19:55:58.889098+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs signaux : mouvements de plus de 5% sur des titres suivis (USAR +21,6 %, UUUU +13,9 %, MP +9,6 %, ANT +10,8 %, NUAI +9,6 %, FTAI +5,1 %) et candidats scanner à ±8 %+ avec raison identifiée dans les news (USAR, UUUU, ANT, MP, ALM, NUAI). Opérations de M&A sur des titres suivis (CHDN cession de deux casinos pour 940 M$, BXDC acquisition de 5 Md$, BIP cession d'Arc)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % (CTRI +0,75 %, SPY +0,57 %, GLD, IEF et SGOV stables), aucun résultat imminent, et la consigne sur CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement). Les envolées USAR, UUUU, ANT et MP viennent d'un rallye sectoriel terres rares, déjà vu les jours précédents, sur une rumeur de restrictions chinoises. Une bonne part du mouvement est faite et ces petites valeurs ont tendance à rendre leurs pics, donc le comité les verra à la prochaine réunion."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T20:10:52.145012+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunités : USAR (+21,6 %), UUUU (+14,5 %), ANT (+10,7 %), MP (+9,1 %) et NUAI (+10,2 %) font des mouvements de ±8 % ou plus hors portefeuille, avec une raison identifiable dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI +0,4 %, SPY +0,6 %, GLD, IEF et SGOV stables), aucun résultat imminent, et la consigne CTRI n'est pas remplie (25,39 $ sous 26,30 $, sans dégradation ni placement). Le rallye des terres rares (USAR, UUUU, MP) est sectoriel, tardif dans la séance et appuyé sur des news de plusieurs jours ou sur une rumeur de restrictions chinoises, un schéma qui s'est déjà dégonflé ; pour ANT, la news (fonctions de dictée) est trop mineure pour expliquer +8 %. Rien d'exceptionnel : on laisse la réunion fixe trancher."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T20:33:16.327883+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la dernière réunion, qui date de 8 minutes (CTRI +0,89 % sur le jour, SPY +0,59 %, GLD, IEF et SGOV stables). Il n'y a aucun résultat imminent ni aucune news majeure sur une position, et la consigne du comité sur CTRI n'est pas remplie (aucune dégradation, vente d'initié ou placement, prix 25,51 sous 26,3). Côté scanner, USAR, UUUU, ANT et MP sont des mouvements sectoriels ou sans catalyseur net, déjà vus en mémoire ; CLRO, NUAI et RETO sont à plat ou en baisse depuis l'ouverture, donc le gain n'est plus accessible."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-23T20:41:04.726126+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs titres suivis dépassent ±5% (USAR +20,4%, UUUU +14,6%, ANT +11,1%, NUAI +11,9%, MP +8,4%) ; opportunité scanner ALM +14,7% avec news identifiée."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3% (CTRI +1,05%, SPY +0,65%, GLD +0,47%) et aucune news majeure ne les touche. La consigne du comité sur CTRI n'est pas remplie : pas de dégradation, de vente d'initié ni de placement, et le cours est à 25,55 $ pour un seuil de 26,3 $. Le rallye des terres rares (USAR, UUUU, MP, ALM) vient surtout d'un thème sectoriel, et la news d'ALM date de la veille. Le comité s'est réuni il y a 15 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-23T20:55:51.427126+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs titres suivis dépassent ±5% (ANT +11,05 %, NUAI +11,45 %, VERA +7,36 %, POWI +6,63 %, UUUU +5,83 %). Des candidats du scanner hors portefeuille bougent de plus de 8 % avec une cause identifiable dans les news (NUAI, ANT, RETO, APLD)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI +1,2 %, SPY +0,8 %, GLD +0,5 %, IEF et SGOV stables). La consigne du comité sur CTRI n'est pas remplie, car aucune dégradation, vente d'initié ou placement n'est au dossier. Côté scanner, ANT (+8,85 % depuis l'ouverture) et APLD n'ont pas de catalyseur clair, seulement des news mineures ou un mouvement sectoriel IA. NUAI, CLRO et RETO ont déjà fait leur mouvement avant l'ouverture, et RETO est un artefact de regroupement d'actions. La dernière réunion date de 30 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-24T08:00:51.162124+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "réveil crypto : LDO/USD +10.1 % en 24 h"
  },
  {
   "t": "2026-12-24T14:40:41.849725+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI +0,02 %, SPY +0,55 %, GLD +0,47 %), aucun résultat imminent, et la consigne du comité sur CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement ; cours 25,56 sous 26,3). XIFR (+96 %) est un rachat à 11 $ cash, gain fait avant l'ouverture et plus rien d'accessible (-0,55 % depuis l'ouverture). AGLT (+8 % depuis l'ouverture) n'a comme seule news qu'une vente d'initié, donc aucun catalyseur clair, et la réunion date de 30 minutes."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-24T14:55:39.953120+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements ±5%+ sur des titres suivis (AGLT +18,89%, HSAI +8,03%, CYPH +5,6%) ; candidat scanner XIFR à +95,74% avec une raison identifiable (accord de fusion avec Ares)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3% (CTRI -0,41%, SPY +0,54%, GLD +0,44%), pas de résultat imminent, et la consigne du comité sur CTRI n'est pas remplie (pas de dégradation, vente d'initié ni placement, cours 25,45 sous 26,3). XIFR (+95,7%) est une fusion à 11 $ cash, et depuis l'ouverture il est à -0,64% : le gain s'est fait pendant la nuit et n'est plus accessible, avec un plafond d'arbitrage sous 11 $. AGLT (+12,9% depuis l'ouverture) n'a pas de catalyseur clair (seulement une vente d'initié), et les autres mouvements (HSAI, CYPH) sont modestes ou déjà faits avant l'ouverture."
   },
   "note": ""
  },
  {
   "t": "2026-12-24T15:10:42.347281+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements de plus de 5 % sur des titres suivis (CYPH +8,71 %, HSAI +7,17 %, ASST +9,45 %) et candidat XIFR à +95,74 % avec accord de fusion identifiable dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI -0,18 %, SPY +0,66 %, GLD +0,78 %), aucun résultat imminent ni consigne remplie (CTRI à 25,51 $ sous 26,3 $, pas de dégradation ni de placement). XIFR (+95,7 %) est un rachat à 11 $ en cash par Ares déjà intégré dans le cours, à -0,64 % depuis l'ouverture, donc le gain n'est plus accessible ; AGLT (+17,5 % depuis l'ouverture) n'a aucun catalyseur clair, seulement une vente d'initié."
   },
   "note": ""
  },
  {
   "t": "2026-12-24T15:25:42.923993+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Titres suivis en forte hausse : AGLT +20,4 %, ASST +7,9 %, CYPH +7,8 %, HSAI +7,6 %, GLNG +4,4 %. AGLT est aussi un candidat scanner à +20 %, mais la seule news (vente d'initié) n'explique pas ce mouvement."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la dernière réunion (il y a 75 min), aucun résultat n'est imminent et la consigne CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement ; prix 25,44 contre un seuil de 26,3). AGLT (+14 % depuis l'ouverture) n'a pas de catalyseur clair, seulement une vente d'initié. XIFR a fait son saut de +96 % avant l'ouverture (rachat à 11 $ en cash) et est à -0,55 % depuis l'ouverture : le gain n'est plus accessible."
   },
   "note": ""
  },
  {
   "t": "2026-12-24T15:40:47.518278+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la dernière réunion (il y a 90 min), il n'y a pas de résultat imminent et la consigne du comité sur CTRI n'est pas remplie (cours 25,45 sous 26,3, aucune dégradation, vente d'initié ou placement). XIFR (+96%) est un rachat à 11 $ cash, déjà intégré au cours (-0,46% depuis l'ouverture). AGLT (+12,7% depuis l'ouverture) n'a aucun catalyseur clair, seulement une vente d'initié, donc ce n'est pas une opportunité exceptionnelle."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-24T15:55:41.672120+00:00",
   "haiku": {
    "suspect": true,
    "raison": "AGLT +20,8% sur un titre suivi ; SGRY reçoit une nouvelle proposition d'un repreneur non identifié (fusion) ; XIFR, candidat du scanner, fait un mouvement exceptionnel avec un accord de fusion identifié dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI +0,02 %, SPY +0,74 %) et la consigne du comité sur CTRI n'est pas remplie : pas de dégradation, de vente d'initié ou de placement, cours 25,56 sous 26,3. XIFR (+96 %, -0,18 % depuis l'ouverture) a fait son mouvement pendant la nuit et se négocie près du prix d'offre de 11 $ : le gain n'est plus accessible. AGLT (+14,7 % depuis l'ouverture) n'a pour toute news qu'une vente d'initié, donc pas de catalyseur clair. SGRY n'est pas en portefeuille."
   },
   "note": ""
  },
  {
   "t": "2026-12-24T16:10:46.669018+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : XIFR bondit de +96% avec une fusion annoncée (accord avec Ares), hors portefeuille. Mouvements notables aussi sur des titres suivis : CYPH +9,78% sans news, ASST +7,86%, HSAI +6,31%."
   },
   "sonnet": {
    "reveil": false,
    "raison": "XIFR (+96%) est une fusion en cash à 11 $ par part : depuis l'ouverture le titre est à -0,37 %, tout le gain s'est fait avant l'ouverture et il reste seulement un spread d'arbitrage. AGLT (+20,78 % sur le jour, +14,67 % depuis l'ouverture) n'a aucun catalyseur (seulement une vente d'initié) et le desk ne le porte pas. Aucune position ne bouge de ±3 % (CTRI +0,49 %, SPY +0,73 %), aucun résultat imminent et aucune consigne du comité n'est remplie (CTRI à 25,68 $ sous les 26,3 $, sans news négative)."
   },
   "note": ""
  },
  {
   "t": "2026-12-24T16:25:48.247294+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité scanner : XIFR +96,7 % sur une fusion annoncée (accord avec Ares), et d'autres titres suivis bougent fortement (AGLT +23,4 %, CYPH +14,7 %, ASST +9,7 %)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "XIFR (+96,7 %) est une OPA cash à 11 $ par Ares : le titre est à 10,84 et à -0,14 % depuis l'ouverture, donc le gain s'est fait avant l'ouverture et il ne reste qu'un maigre écart d'arbitrage. AGLT (+17 % depuis l'ouverture) n'a aucun catalyseur réel (seulement une vente d'initié), ASST et CYPH ne présentent rien d'exceptionnel. Aucune position ne bouge de ±3 %, aucun résultat n'est imminent, la consigne CTRI n'est pas remplie (25,57 sous 26,3, pas de news négative) et le marché est calme."
   },
   "note": ""
  },
  {
   "t": "2026-12-24T16:40:40.392556+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la dernière réunion (il y a 150 min) : CTRI +0,18 % sur le jour, SPY +0,67 %, GLD, IEF et SGOV stables. Aucune news ne touche une position, et la consigne du comité sur CTRI (dégradation d'analyste, vente d'initié, placement) n'est pas remplie, le cours restant sous 26,3. Côté opportunités, XIFR (+96 %) est un rachat à 11 $ déjà passé à l'ouverture (-0,14 % depuis l'ouverture), AGLT (+15 % depuis l'ouverture) n'a pas de catalyseur clair, seulement une vente d'initié, et la hausse d'ASST relève de son lien avec le bitcoin, ce qui ne suffit pas. Aucun résu"
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-24T16:55:47.837454+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CYPH en hausse de 14,1 % sans position, mouvement suivi de plus de 5 %. Candidat XIFR à +96,7 % avec raison identifiée (fusion avec Ares) et dégradation Mizuho. SGRY : nouvelle proposition d'un enchérisseur non identifié (fusion)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI +0,08 %, SPY +0,7 %), pas de résultat imminent ni de consigne remplie (CTRI à 25,575 sous 26,3, sans dégradation ni placement). XIFR (+96,7 %, rachat Ares à 11 $ cash) et AGLT n'offrent plus rien d'accessible : XIFR est plat depuis l'ouverture (-0,14 %) et plafonné par le prix d'offre, AGLT sans catalyseur clair ; SGRY est stable."
   },
   "note": ""
  },
  {
   "t": "2026-12-24T17:10:50.295062+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CYPH +14,76 % et AGLT +22,25 % sur titres suivis (±5 % et plus). SGRY : nouvelle proposition d'un enchérisseur anonyme (fusion). XIFR, candidat scanner à +96,46 %, avec accord de fusion et downgrade Mizuho."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (CTRI +0,02 %, SPY +0,79 %), aucun résultat n'est imminent, et la consigne du comité sur CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement ; 25,56 $ sous 26,30 $). XIFR a fait son mouvement pendant la nuit (−0,28 % depuis l'ouverture, cours calé sur les 11 $ de l'offre en cash). AGLT (+16 % depuis l'ouverture) n'a qu'une vente d'initié comme news et IREN n'en a aucune, donc pas de catalyseur clair. SGRY ne bouge pas (−0,43 %)."
   },
   "note": ""
  },
  {
   "t": "2026-12-24T17:35:58.486892+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la dernière réunion, qui date de 10 minutes : CTRI +0,47% sur le jour et SPY +0,72%. Aucun résultat imminent, et la consigne du comité sur CTRI n'est pas remplie (pas de dégradation, de vente d'initié ni de placement ; prix 25,68 sous 26,3). Côté opportunités : XIFR (+96%) est une cible de rachat à 11 $ déjà plafonnée et plate depuis l'ouverture (-0,46%). AGLT (+17% depuis l'ouverture) n'a aucun catalyseur clair, seulement une vente d'initié. IREN et ONDS n'ont pas de catalyseur frais."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-24T17:55:39.080499+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs signaux : XIFR +96% avec fusion annoncée (Ares), ONDS +10,3% sur contrat de 55 M€, et titres suivis en forte hausse (RPD +13,8%, XE +7,4%, ASST +7,4%, GNRC +6,2%). ETOR fait aussi l'objet d'une enquête pour extorsion."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% (CTRI +0,25%, SPY +0,64%, GLD/IEF/SGOV stables), pas de résultat imminent, et la consigne du comité sur CTRI n'est pas remplie (aucune dégradation, vente d'initié ou placement au dossier ; prix 25,62 sous 26,3). XIFR (+96%) est un rachat en cash à 11 $ avec un cours à 10,805 et -0,46% depuis l'ouverture, donc le gain est déjà fait ; AGLT et ONDS n'ont pas de catalyseur frais, la hausse d'ONDS reposant sur une news de la veille. Les autres hausses (RPD, XE, GNRC) n'ont pas de catalyseur majeur identifié."
   },
   "note": ""
  },
  {
   "t": "2026-12-25T12:00:48.889256+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "réveil crypto : BAT/USD +13.2 % en 24 h"
  },
  {
   "t": "2026-12-28T14:40:51.035431+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de façon notable depuis la réunion d'il y a 30 min. BTC est à -1,67 % sur le jour, loin du seuil crypto de ±10 %. SPY est à -0,63 % et GLD à -1,24 % sur le jour, ce qui reste ordinaire. Aucun résultat imminent ni consigne du comité. EHGO (+16 % depuis l'ouverture) n'a aucune news qui explique son mouvement, donc pas de catalyseur clair."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-28T14:41:07.958797+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "",
   "placement": {
    "achats": [
     {
      "symbol": "SPY",
      "qty": 1,
      "notional": 735.3,
      "statut": "exécuté"
     },
     {
      "symbol": "IEF",
      "qty": 1,
      "notional": 90.84,
      "statut": "exécuté"
     },
     {
      "symbol": "GLD",
      "qty": 1,
      "notional": 328.35,
      "statut": "exécuté"
     }
    ],
    "raison": "Le marché est un peu nerveux (tech en baisse) et SPY pèse déjà 21,5 %, mais SGOV, IEF et GLD sont proches de leurs plafonds. Je les remplis donc au maximum (SGOV 0,6, IEF 1,7, GLD 3,6) et le reste, 10,7, va sur SPY, ce qui reste sous son plafond de 35 %."
   }
  },
  {
   "t": "2026-12-28T14:56:02.905339+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Titres suivis en hausse de plus de 5% sur la journée : UUUU +5,75% et USAR +5,09%. Ce sont des mouvements inhabituels sur des titres suivis."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la réunion d'il y a 45 min : BTC est à -1,73% sur 24 h, loin du seuil crypto de 10%, et SPY est à -0,55%. UUUU et USAR sont à -1,3% et -4,9% depuis l'ouverture, leur hausse s'est donc faite hors séance. EHGO (+15% depuis l'ouverture) n'a aucune news qui l'explique. Aucun résultat imminent ni consigne du comité n'est en jeu."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T15:10:59.041562+00:00",
   "haiku": {
    "suspect": true,
    "raison": "News de fusion sur PWP (discussions avec Piper Sandler), titre suivi ; enquêtes cabinets d'avocats sur CARS (acquisition). Aucun mouvement de position ≥3% ni de titre suivi ≥5%."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (SPY -0,48 %, GLD -0,34 %, BTC -3,8 % depuis l'entrée mais -1,6 % sur 24 h, loin du seuil crypto de 10 %), et le marché est calme. Les news PWP et CARS portent sur des titres suivis mais non détenus, sans mouvement notable (CARS est calé sur le prix d'offre de 17 $). Aucun candidat du scanner n'offre d'opportunité accessible, car tous sont stables ou en baisse depuis l'ouverture. Aucun résultat imminent n'est annoncé."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T15:25:58.519875+00:00",
   "haiku": {
    "suspect": true,
    "raison": "USAR (+8,05 %, scanner) a une raison identifiable dans les news (Lutnick sur le financement gouvernemental). CBRS (-8,2 %) a une action collective en justice, et CARS fait l'objet d'enquêtes de cabinets d'avocats."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % sur le jour hors BTC/USD (-1,36 % sur 24 h, loin du seuil crypto de 10 %) ; SPY à -0,42 %, pas de décrochage de marché, aucun résultat imminent et aucune consigne du comité. USAR (+8 %) et UUUU (+6,8 %) sont à -2,3 % et -0,3 % depuis l'ouverture : le gain s'est fait pendant la nuit, et la news Lutnick date du 18/12. CBRS (-8,2 %) est aussi en baisse depuis l'ouverture et le desk ne le porte pas."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T15:40:58.018226+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % depuis la dernière réunion : BTC/USD -1,16 % (sous le seuil crypto de 10 %), SPY, GLD, IEF et SGOV sont stables. Aucun résultat imminent ni consigne du comité. USAR (+8,46 %) est à -1,86 % depuis l'ouverture, son gain s'est fait pendant la nuit et la news évoque un recul, donc rien d'accessible. Les autres candidats du scanner sont en baisse sans catalyseur exploitable."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-28T15:55:35.709077+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "réveil crypto : BAT/USD -10.0 % en 24 h"
  },
  {
   "t": "2026-12-28T16:10:42.864361+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : USAR +10,1 % (scanner, hors portefeuille) avec cause identifiée dans les news (truce commerciale, Lutnick). Titres suivis concernés par un signal news : PWP (discussions de fusion avec Piper Sandler) et CARS (enquêtes de cabinets d'avocats sur l'acquisition). BOOT +5,7 % sur le jour."
   },
   "sonnet": {
    "reveil": false,
    "raison": "USAR +10,1 % sur le jour mais -0,37 % depuis l'ouverture : le mouvement s'est fait pendant la nuit, le gain n'est plus accessible, et la news (repli des terres rares après la trêve) ne le confirme pas. Aucune position du portefeuille ne bouge de ±3 % (BTC -1,5 % sur 24 h, loin du seuil de 10 %), PWP et CARS ne bougent pas, aucun résultat imminent, et la réunion date de 15 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T16:25:44.494309+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité scanner : CBRS -8,98 % avec raison identifiable (action collective et législation restreignant les exports de matériel IA). Également BOOT +6,21 % sur un titre suivi, et USAR +8,62 % dont la news contredit le sens du mouvement."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne dépasse ±3 % depuis la dernière réunion, tenue il y a 30 minutes : BTC est à -1,9 % sur 24 h, loin du seuil crypto de 10 %, et SPY ne bouge que de -0,5 %. CBRS (-9 %) est un titre non porté dont la cause (action collective et loi du 22/12) est ancienne et déjà absorbée, et il est en baisse depuis l'ouverture. USAR (+8,6 %) est à -1,7 % depuis l'ouverture et BOOT (+6,2 %) a une news mineure, donc aucun gain accessible. Aucun résultat imminent."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T16:40:45.579067+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "La dernière réunion date de 45 minutes et aucune position ne bouge de ±3 % depuis. BTC est à -1,79 % sur 24 h, loin du seuil crypto de 10 %, et SPY à -0,48 %. USAR (+8,3 % sur le jour) est à -2 % depuis l'ouverture : le gain s'est fait pendant la nuit, il n'est plus accessible. Pas de résultat imminent, pas de consigne du comité, pas de news majeure sur une position."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-28T16:55:51.202281+00:00",
   "haiku": {
    "suspect": true,
    "raison": "BOOT +5,7% sur la journée (titre suivi, seuil ±5%). MRNA candidat scanner à -8,36% avec news identifiable (résultats topline mRNA-3927), signal d'opportunité."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la réunion d'il y a 60 min : le SPY est à -0,39 % sur le jour, et le BTC à -1,5 % sur 24 h, loin du seuil crypto de 10 %. BOOT à +5,7 % n'est pas porté, et la news citée concerne Henry Boot PLC, une autre société. MRNA est en baisse malgré de bons résultats publiés le 24/12, avec seulement -4,65 % depuis l'ouverture, ce qui est un signal d'évitement et non une opportunité exceptionnelle. Aucun résultat imminent, aucune consigne du comité remplie."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T17:10:47.658951+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs signaux possibles : USAR (candidat scanner) +8,46 % avec une raison dans les news (Lutnick, financement gouvernemental) ; PWP en discussions de fusion ; enquêtes sur CARS (acquisition) ; BOOT +5,72 % sur un titre suivi. Les news USAR (baisse après trêve commerciale) contredisent le sens du mouvement, à vérifier."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la dernière réunion (BTC -1,41 % sur 24 h, SPY +0,07 % depuis l'ouverture), aucun résultat imminent ni consigne du comité. USAR (+8,46 % sur le jour) est à -1,86 % depuis l'ouverture : le mouvement s'est fait avant l'ouverture, la news disponible va dans le sens inverse (baisse après la trêve commerciale) et le gain n'est plus accessible. PWP, CARS et BOOT ne sont pas portés par le desk et n'ont pas de news majeure."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T17:25:42.909203+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs signaux : USAR (+13,96 %, candidat scanner hors portefeuille avec raison identifiée dans les news), MRNA (-8,17 %, candidat scanner avec résultats positifs identifiés), BOOT (+5,89 %), UUUU (+5,31 %) et ANF (+5,08 %) sur des titres suivis ; news de fusion pour PWP et d'enquête/class action pour CARS et CBRS."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de façon notable : SPY -0,34 %, GLD -1,13 %, BTC -1,33 % sur 24 h (seuil crypto ±10 %), et aucun résultat imminent ni consigne du comité. USAR (+13,96 %) n'est plus que de +3,12 % depuis l'ouverture, donc le gain s'est fait pendant la nuit, et sa news ne donne pas de catalyseur clair. MRNA (-8,17 %) baisse malgré de bonnes nouvelles, un signal d'évitement."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T17:41:47.999105+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % sur le jour (BTC -1,4 % sur 24 h, loin du seuil crypto de 10 % ; SPY -0,38 %, GLD -1,2 %), aucun résultat imminent ni consigne du comité, et le marché est calme. USAR (+14 % sur le jour) n'a que +3,49 % depuis l'ouverture, le gain s'est donc fait pendant la nuit ; il n'est pas porté, la news est baissière et la réunion date de 5 minutes."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-28T17:55:43.537977+00:00",
   "haiku": {
    "suspect": true,
    "raison": "BOOT +6,96 % sur un titre suivi (seuil ±5 %) ; USAR +11,25 % en candidat scanner avec news identifiable (accord commercial / financement gouvernemental)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne justifie un réveil : BTC (-1,3 % sur 24 h) est loin du seuil crypto de ±10 %, les autres lignes sont stables, et le comité s'est réuni il y a 19 minutes. USAR (+11,25 %) n'est plus que de +0,67 % depuis l'ouverture, donc le gain s'est fait pendant la nuit et n'est plus accessible, et les news disponibles parlent d'un repli sur la trêve commerciale, pas d'un catalyseur haussier. BOOT (+6,96 %, +5,15 % depuis l'ouverture) n'est pas détenu, n'atteint pas ±8 % et n'a pas de news propre : la seule news citée concerne Henry Boot PLC, une autre société."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T18:10:46.940008+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs signaux : USAR (candidat scanner) +11,58 % avec raison identifiable dans les news (clarification du financement gouvernemental), BOOT +6,49 % sur un titre suivi, et news de fusion (PWP) et d'enquête (CARS, CBRS) sur des titres suivis."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % sur le jour : BTC -1,55 % (crypto, seuil 10 %), SPY -0,4 %, GLD -1,16 %, IEF et SGOV stables. USAR (+11,58 %) n'offre rien d'accessible : +0,97 % seulement depuis l'ouverture, donc le mouvement s'est fait avant l'ouverture, et sa news date du 18/12. BOOT +6,49 % vient d'un homonyme (Henry Boot PLC), sans lien avec le titre suivi. PWP, CARS et CBRS ne sont pas des positions du portefeuille. Pas de résultats imminents, et la dernière réunion date de 34 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T18:25:42.225762+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : USAR (hors portefeuille) à +12,32 % sur la journée, avec une raison identifiable dans les news (clarification du financement gouvernemental, prolongation de la trêve commerciale). BOOT suit aussi un mouvement de +6,84 %, au-dessus du seuil de ±5 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "USAR fait +12,32 % sur le jour mais seulement +1,63 % depuis l'ouverture : le mouvement s'est fait avant l'ouverture et n'est plus accessible. Les news citées (clarification du financement, trêve commerciale) datent des 18 et 24/12, et l'une d'elles parle même d'un recul des terres rares après la trêve. BOOT (+6,84 %) est hors portefeuille, et sa news concerne Henry Boot PLC, une autre société. Aucune position ne bouge de ±3 % (SPY -0,36 %, BTC -1,42 %, seuil crypto à 10 %), aucun résultat n'est imminent, et la dernière réunion date de 49 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T18:40:42.374537+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % sur le jour : BTC/USD -1,63 % (crypto, seuil à 10 %), GLD -1,19 %, SPY -0,25 %, IEF et SGOV stables. Le SPY à +4,94 % depuis l'entrée est le gain de plusieurs jours, sans recul brutal. Aucun résultat imminent et aucune consigne du comité remplie. USAR (+12,7 % sur le jour) ne fait que +2 % depuis l'ouverture : le mouvement s'est fait pendant la nuit, et la seule news (trêve commerciale) est négative. Les autres candidats sont en baisse sans catalyseur exploitable."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-28T18:55:45.731086+00:00",
   "haiku": {
    "suspect": true,
    "raison": "BOOT +7,22 % sur un titre suivi (waiver de covenant bancaire). Opportunités scanner : USAR +13,22 % (clarification gouvernementale) et MRNA -8,07 % (résultats cliniques positifs) avec raisons identifiables dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne franchit un seuil : SPY -0,26 %, GLD -1,23 %, et BTC (-1,76 % sur la journée) reste loin des ±10 % exigés sur 24 h. USAR (+13 %) n'est plus qu'à +2,45 % depuis l'ouverture, donc le gain s'est fait pendant la nuit. MRNA baisse malgré de bonnes nouvelles, ce qui est un signal d'évitement. BOOT (+7,2 %) reste sous le seuil de +8 % et sa news concerne Henry Boot PLC, pas le titre américain. Aucun résultat imminent."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T19:10:46.903229+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : USAR (hors portefeuille, candidat scanner) +14,2 % avec raison identifiable dans les news (trêve commerciale US-Chine, précision de Lutnick sur le financement gouvernemental). BOOT +7,2 % sur titre suivi est aussi au-dessus du seuil de 5 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "USAR (+14,2 % sur le jour) ne fait que +3,34 % depuis l'ouverture : le mouvement s'est fait avant l'ouverture et n'est plus accessible. La news citée dit en outre que les terres rares reculent après la trêve commerciale, ce qui ne confirme pas un catalyseur haussier. BOOT (+7,2 %) est un titre suivi mais sans news pertinente (la news concerne Henry Boot PLC, un autre émetteur). Aucune position du portefeuille ne bouge de ±3 % (SPY -0,31 %, BTC -1,73 %, crypto sous le seuil de 10 %), aucun résultat imminent, aucun filet approché."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T19:25:45.991617+00:00",
   "haiku": {
    "suspect": true,
    "raison": "USAR +16,09 % (candidat scanner, mouvement ≥8 % avec raison identifiée : clarification de financement gouvernemental) ; BOOT +7,0 % sur un titre suivi ; CBRS fait l'objet d'une action collective."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % depuis la dernière réunion (il y a 109 min) ; BTC (-1,5 % sur 24 h) reste loin du seuil crypto de 10 %. USAR est à +16 % sur le jour mais seulement +5 % depuis l'ouverture, donc l'essentiel du mouvement s'est fait avant l'ouverture et n'est plus accessible. Sa news date du 18/12 et la plus récente évoque un repli après la trêve commerciale. BOOT concerne Henry Boot PLC, une autre société, et CBRS n'est pas en portefeuille. Il n'y a ni résultat imminent, ni décrochage du marché."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T19:40:51.551779+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de façon notable : SPY -0,16 % sur le jour, GLD, IEF et SGOV stables, BTC -1,5 % sur 24 h (loin du seuil crypto de 10 %). USAR (+15,6 % sur le jour) ne fait que +4,6 % depuis l'ouverture et n'a pas de catalyseur clair, donc le gros du mouvement est déjà fait. Pas de résultat imminent, pas de consigne du comité remplie, et le dernier comité date de 124 minutes."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-28T19:55:43.744803+00:00",
   "haiku": {
    "suspect": true,
    "raison": "USAR (candidat scanner, hors portefeuille) +14,78% avec une raison identifiable dans les news (trêve commerciale US-Chine, précisions sur le financement gouvernemental) : opportunité. BOOT, titre suivi, +6,28% (waiver de covenant sur intérêts, à vérifier)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "USAR est à +14,78 % sur le jour mais seulement +3,86 % depuis l'ouverture : le mouvement s'est fait avant l'ouverture et n'est plus accessible. La news disponible (rares terres en baisse après la trêve) n'explique pas clairement la hausse. BOOT n'est pas en portefeuille et sa news concerne Henry Boot PLC, donc sans enjeu. Aucune position ne bouge de ±3 % depuis la dernière réunion, BTC (-1,49 % sur 24 h) reste très loin du seuil crypto de 10 %, et aucun résultat n'est imminent."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T20:10:44.588943+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : USAR (candidat hors portefeuille) à +13,22 % sur la journée, avec une raison identifiable dans les news (clarification du financement gouvernemental par Lutnick)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "USAR est à +13,22 % sur la journée mais seulement +2,45 % depuis l'ouverture : l'essentiel du mouvement s'est fait avant l'ouverture et n'est plus accessible. La news Lutnick date du 18/12, et celle du 24/12 est négative (repli après la prolongation de la trêve commerciale), donc il n'y a pas de catalyseur clair et frais. Aucune position ne bouge de ±3 % depuis la dernière réunion (BTC -1,24 % sur 24 h, loin du seuil crypto de 10 %), aucun résultat n'est imminent, le marché est calme et aucune consigne du comité n'est remplie."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T20:25:39.430872+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements de +5% ou plus sur des titres suivis (USAR +16,3%, BOOT +7,2%, UUUU +6,0%). Enquête visée sur CARS (cabinets d'avocats, investigations sur l'acquisition). USAR : la news évoque une baisse alors que le cours monte, à vérifier."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de façon notable : BTC est à -1 % sur 24 h (seuil crypto 10 %), SPY et GLD sont calmes, et aucun résultat n'est imminent. USAR (+16 % sur le jour, seulement +5 % depuis l'ouverture) n'a pas de catalyseur clair, sa news dit même « décline », et l'essentiel du mouvement s'est fait avant l'ouverture. L'enquête sur CARS concerne un rachat à prix fixe que le desk ne porte pas, et la réunion date de 8 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T20:40:41.381609+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la dernière réunion (il y a 23 min) : BTC -1,4% sur 24h (seuil crypto 10%), SPY +0,3% depuis l'ouverture, GLD, IEF et SGOV stables. Aucun résultat imminent ni consigne du comité. USAR (+13%) ne vaut rien : +2,45% depuis l'ouverture, donc le mouvement s'est fait de nuit, et la news associée est négative."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-28T20:48:02.121753+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : USAR (candidat hors portefeuille) à +11,9 % sur la journée, avec une raison identifiable dans les news (prolongation de la trêve commerciale US-Chine). Seuil de ±8 % dépassé."
   },
   "sonnet": {
    "reveil": false,
    "raison": "USAR est à +11,9 % sur la journée mais seulement +1,26 % depuis l'ouverture : le mouvement s'est fait pendant la nuit et n'est plus accessible. La news associée dit en plus que les terres rares ont baissé après la prolongation de la trêve, donc pas de catalyseur clair. Aucune position ne bouge de ±3 % (BTC -1,3 % sur 24 h, loin du seuil crypto de 10 %), aucun résultat imminent, et la dernière réunion date de 30 min."
   },
   "note": ""
  },
  {
   "t": "2026-12-28T20:55:47.103385+00:00",
   "haiku": {
    "suspect": true,
    "raison": "UUUU +5,38 % sur un titre suivi (seuil ±5 %) ; BOOT suit le même mouvement (+5,38 %). Le scanner signale aussi USAR +12,48 %, mais la news associée parle d'une baisse, ce qui est incohérent. Des news d'enquête visent CARS, et une class action touche CBRS."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % sur son critère : SPY est à -0,23 %, BTC à -1,43 % (la crypto relève du seuil de 10 % sur 24 h), GLD, IEF et SGOV sont plats. UUUU (+5,38 % au jour mais -1,65 % depuis l'ouverture) et USAR (+12,48 % mais +1,78 % depuis l'ouverture, news baissière sur la trêve commerciale) ont fait leur mouvement avant l'ouverture, donc le gain n'est plus accessible. Aucune news majeure ne touche une position, aucun résultat n'est imminent et la réunion date de 38 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T14:40:43.473920+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de façon notable depuis la réunion d'il y a 30 min : SPY est plat, BTC est à -1,5 % sur 24 h (très loin du seuil crypto de 10 %) et loin de son filet à 44 299 $. ALOY (+15,6 % depuis l'ouverture) n'a aucun catalyseur clair, seulement des news du 5/12. JEM est stable depuis l'ouverture, et aucun résultat imminent ni consigne du comité n'est en jeu."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-29T14:56:01.383155+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CYPH +9,83 % sans news identifiée (titre suivi au-delà de ±5 %) ; candidats scanner hors portefeuille avec mouvements ±8 %+ et raison identifiable : IONQ +13,6 % (entrée S&P MidCap 400), USAR +12 % (analyste maintient Buy, objectif 10 $)"
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la réunion d'il y a 45 min (SPY -0,09 %, BTC -1,28 % sur 24 h, très loin du seuil crypto de 10 %), et aucun résultat ni consigne n'est en jeu. IONQ (entrée dans le S&P MidCap 400, annoncée hier soir, déjà largement intégrée au gap) et USAR (simple maintien de Buy) ne sont pas des catalyseurs exceptionnels, et les leçons montrent que les paniers à +8 % se retournent ; CYPH n'est pas en portefeuille."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T15:10:54.415703+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunités scanner avec mouvement ≥8% et news identifiées : IONQ +14,48% (entrée S&P MidCap 400), USAR +11,01% (relèvement d'objectif), RGTI +9,56% (contrat de production). Titres suivis à ±5% ou plus : CYPH +8,45%, MP +5,49%, YOU +5,15%."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne justifie un réveil : SPY est à -0,13 % sur le jour et BTC à -1,58 % sur 24 h, loin du seuil crypto de 10 %. Aucun résultat n'est imminent. Parmi les candidats, IONQ (inclusion à l'indice annoncée la veille au soir), USAR (simple maintien d'objectif) et RGTI (installation d'un système, pas un vrai contrat) ont fait l'essentiel de leur mouvement au gap, et les bilans montrent que ces paniers sans catalyseur solide se retournent. Le comité s'est réuni il y a 60 minutes : l'opportunité n'est pas exceptionnelle."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T15:25:48.104819+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CYPH +13,51 % sur un titre suivi (au-delà du seuil ±5 %) ; IONQ +13,27 % candidat scanner avec raison identifiable (entrée S&P MidCap 400) ; SGLY +39,74 % sans raison identifiée dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (SPY -0,22 %, GLD -0,88 %, BTC -2,16 % sur 24 h, sous le seuil crypto de 10 %), et il n'y a ni résultat imminent ni consigne du comité. IONQ (entrée S&P MidCap 400 annoncée la veille au soir) a fait l'essentiel de son +13 % pendant la nuit, soit +4,9 % seulement depuis l'ouverture. SGLY (+3 % depuis l'ouverture) et CYPH n'ont aucun catalyseur dans les news, et USAR n'a qu'une simple note d'analyste : ce n'est pas une opportunité exceptionnelle accessible."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T15:40:55.177630+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne déclenche de critère : BTC est à -1,43 % sur 24 h (seuil crypto ±10 %), SPY est stable sur la journée et les autres lignes bougent très peu. Les gros mouvements du scanner (SGLY +38,7 %, IONQ +13,4 %, USAR +9,6 %) n'ont pas de catalyseur majeur et la plus grande part de leur hausse s'est faite avant l'ouverture. Aucun résultat imminent ni consigne du comité."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-29T15:55:54.920199+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements de ±5% ou plus sur des titres suivis (IONQ +12,08 %, USAR +7,83 %, UTI +5,96 %, CYPH +19,16 %). IONQ, candidat du scanner hors portefeuille, dépasse aussi ±8 % avec une raison identifiable (entrée au S&P MidCap 400)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % sur le jour (SPY -0,27 %, BTC -1,38 %, GLD -0,83 %), le BTC reste loin de son seuil crypto de 10 % et aucune news majeure ne touche une position. IONQ (+12 %) a un catalyseur clair (entrée au S&P MidCap 400), mais le gain depuis l'ouverture n'est que de +3,79 % : le mouvement s'est fait pendant la nuit et n'est plus accessible. Les autres mouvements (CYPH, USAR, UTI) n'ont pas de catalyseur majeur, et les « +8 % avec news » se retournent en moyenne à J+1/J+3."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T16:12:02.701687+00:00",
   "haiku": {
    "suspect": true,
    "raison": "IONQ (candidat scanner) +11,27 % sur la journée, expliqué par son entrée dans le S&P MidCap 400 ; CYPH +19,45 % sans news associée."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % : SPY -0,31 %, GLD -0,83 %, IEF et SGOV stables, BTC -2 % sur 24 h, très loin du seuil crypto de 10 %. IONQ (+11,27 % sur le jour) n'a que +3,04 % depuis l'ouverture, donc le gain s'est fait pendant la nuit sur l'entrée dans le S&P MidCap 400, et l'actualité de ce titre est faible. CYPH (+19 %) n'a aucune news. SGLY (+33,7 %) est à -1,3 % depuis l'ouverture. Aucun résultat imminent et aucune consigne du comité n'est remplie."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T16:25:47.818621+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunités scanner : CYPH +21,12 % (trésorerie Zcash, split 1-pour-10) et IONQ +9,85 % (entrée S&P MidCap 400), mouvements ≥8 % avec raison identifiée dans les news. SGLY +35 % n'a pas de news associée."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (SPY -0,27 %, GLD -0,88 %, BTC -1,84 % sur 24 h, très loin du seuil crypto de 10 %), pas de résultat imminent, pas de consigne du comité ni de décrochage du marché. CYPH (+17 % depuis l'ouverture) a une news ancienne (split du 09/12, trésorerie Zcash du 16/12), donc pas de catalyseur frais et titre illiquide ; IONQ n'a fait que +1,72 % depuis l'ouverture (l'entrée au S&P MidCap 400 est déjà dans le prix) ; SGLY n'a pas de news. Le dernier comité remonte à 135 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T16:40:45.695450+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la dernière réunion (il y a 150 min) : SPY -0,3%, GLD -0,96%, BTC -1,87% (seuil crypto 10%), IEF et SGOV stables. Parmi les candidats, SGLY (+35%) et IONQ (+10%) sont à plat ou presque depuis l'ouverture (-0,3% et +2%), donc leur mouvement s'est fait de nuit et n'est plus accessible, et aucun ne présente de catalyseur clair. Aucun résultat imminent, aucune consigne du comité déclenchée."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-29T16:55:53.681636+00:00",
   "haiku": {
    "suspect": true,
    "raison": "IONQ +11,24 % (candidat scanner, raison identifiable : entrée au S&P MidCap 400) et MRNA +6,81 % (résultats topline positifs) sont des opportunités ; CYPH +18,83 % sans news explicative sur un titre suivi."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (GLD -1,07 %, SPY -0,27 %, BTC -1,65 % sur 24 h, bien sous le seuil crypto de 10 %), et aucun résultat ni consigne du comité n'est en jeu. IONQ (+11 % mais seulement +3 % depuis l'ouverture, mouvement fait de nuit), MRNA (+6,8 %, news du 24/12) et SGLY (+36 % mais +0,44 % depuis l'ouverture) ne sont pas accessibles ; CYPH (+18,8 %) n'a aucun catalyseur identifié."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T17:10:58.415349+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CYPH +16,31 % sans news identifiée (titre suivi, mouvement ±5 %+). IONQ +9,98 % expliqué par son entrée au S&P MidCap 400 (candidat scanner, ±8 %+ avec raison identifiable). UUUU -5,89 % sur titre suivi."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % : SPY -0,38 %, GLD -1,04 %, BTC -1,79 % (seuil crypto de 10 %) et les trois autres sont stables. IONQ +9,98 % a une cause claire (entrée au S&P MidCap 400), mais depuis l'ouverture il ne fait que +1,85 % : le gain s'est fait pendant la nuit et n'est plus accessible. CYPH (+16 % sans news, petit volume) et UUUU (-5,9 %) sont du bruit non porté, sans résultat imminent ni consigne du comité remplie."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T17:25:57.585323+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CYPH +17,63 % sans news explicative ; IONQ +10,54 % (candidat scanner hors portefeuille, news identifiée : entrée S&P MidCap 400) ; UUUU -5,89 % sur titre suivi."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % (BTC -1,5 %, GLD -1 %, SPY -0,3 %), et aucun résultat imminent ni consigne du comité. IONQ (+10,5 %) a fait son mouvement la nuit (+2,4 % depuis l'ouverture) sur une news de la veille ; CYPH n'a aucune news et un volume infime ; UUUU n'est pas en portefeuille."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T17:40:58.668850+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% sur le jour : GLD -1,22%, SPY -0,37%, BTC -1,68% (seuil crypto 10%). Le P/L de SPY (+4,6%) et celui de BTC (-4,3%) viennent d'avant la dernière réunion, tenue il y a 10 minutes. Aucun résultat imminent et aucune consigne du comité. Les candidats du scanner n'ont pas de catalyseur exploitable : SGLY +35% mais -0,44% depuis l'ouverture (gain déjà fait), IONQ +10% mais seulement +1,9% depuis l'ouverture, et sa news (entrée dans le S&P MidCap 400) date de la veille."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-29T17:55:51.403558+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : IONQ (hors portefeuille) à +9,04 % sur la journée, avec une raison identifiable dans les news (entrée au S&P MidCap 400)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "IONQ (hors portefeuille) est à +9,04 % sur la journée mais seulement +0,97 % depuis l'ouverture : le mouvement s'est fait avant l'ouverture, donc le gain n'est plus accessible. La news (entrée au S&P MidCap 400) date de la veille et les leçons récentes notent des retournements sur ce panier. Aucune position ne bouge de ±3 % (BTC -1,9 % sur 24 h, loin du seuil de 10 %), aucun résultat imminent, SPY calme, et la réunion date de 25 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T18:10:56.758628+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : IONQ (candidat scanner hors portefeuille) à +8,54% sur la journée, avec une raison identifiable (entrée au S&P MidCap 400)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "IONQ affiche +8,54% sur le jour mais seulement +0,52% depuis l'ouverture : le mouvement s'est fait pendant la nuit et n'est plus accessible. La news (entrée au S&P MidCap 400) date de la veille au soir et a déjà été absorbée par le gap. Aucune position ne bouge de ±3% (SPY -0,36%, BTC -1,87% sur 24h, bien sous le seuil crypto de 10%) et aucun résultat n'est imminent. Le comité s'est réuni il y a 40 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T18:25:56.505208+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : IONQ (candidat scanner, hors portefeuille) à +8,49 % aujourd'hui, avec une raison identifiable (entrée au S&P MidCap 400)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "IONQ est à +8,49 % sur le jour mais seulement +0,47 % depuis l'ouverture : le mouvement s'est fait pendant la nuit et n'est plus accessible. La news S&P MidCap 400 date de la veille au soir et est donc déjà intégrée dans le cours. Aucune position du portefeuille ne bouge de ±3 % depuis la dernière réunion (il y a 55 min) : BTC est à -2,3 % et son filet est loin, SPY à -0,4 %. Aucun résultat imminent, aucune consigne du comité remplie."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T18:40:49.687871+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la réunion d'il y a 70 min. BTC (-2,4 % sur 24 h) reste loin du seuil crypto de 10 %, et GLD (-1,2 %) et SPY (-0,5 %) sont ordinaires. SGLY (+30 %) et IONQ (+7,7 %) ont fait leur mouvement avant l'ouverture (-3,8 % et -0,3 % depuis l'ouverture), et MRNA (+6,8 %) n'a pas de catalyseur frais. Pas de résultats imminents ni de consigne du comité remplie."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-29T18:55:48.339021+00:00",
   "haiku": {
    "suspect": true,
    "raison": "MRNA +6,9% (titre suivi, au-delà de ±5%) avec news de résultats positifs ; IONQ +8,21% (candidat scanner, au-delà de ±8%) avec raison identifiable : entrée au S&P MidCap 400."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3% (GLD -1,3%, SPY -0,45%, BTC -2,2% bien sous le seuil crypto de 10%) et aucun résultat n'est imminent. IONQ (+8,2% sur le jour mais +0,2% depuis l'ouverture) et SGLY (-4,7% depuis l'ouverture) ont fait leur mouvement avant l'ouverture. MRNA n'est pas en portefeuille, sa news positive date du 24/12 et son gain de 6,7% reste sous le seuil de 8%."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T19:11:08.393951+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Titres suivis au-delà de ±5% sur la journée : IONQ +7,41 %, UUUU -7,29 %, CIFR -6,38 %, MRNA +6,68 %. Aucune position du portefeuille ne dépasse ±3 % et SPY baisse de seulement -0,42 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne dépasse ±3 % sur la journée : GLD -1,35 %, SPY -0,42 %, et BTC/USD -2,28 % sur 24 h, loin du seuil crypto de 10 %. Les gros mouvements du scanner sont soit sans catalyseur majeur et déjà faits avant l'ouverture (IONQ +7,41 % mais -0,53 % depuis l'ouverture, SGLY +1 %), soit à la baisse sur des titres non portés (UUUU, CIFR, MU). MRNA (+6,7 %) n'atteint pas le seuil de ±8 %. Pas de résultat imminent ni de consigne du comité, et la réunion date de 100 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T19:25:52.622614+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements de +6,45% (MRNA) et +7,01% (IONQ) sur des titres suivis, au-dessus du seuil de ±5%. Aucune position du portefeuille ne dépasse ±3% sur la journée."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la dernière réunion, il y a 115 min (GLD -1,42%, SPY -0,47%, BTC -2,45% sur 24h, sous le seuil crypto de 10%). MRNA (+6,45%, victoire en appel sur un brevet) reste sous les 8%. IONQ (+7,01% sur le jour) et SGLY (+32,9%) sont à -0,91% et -1,92% depuis l'ouverture : leur mouvement s'est fait de nuit, il n'est plus accessible. Aucun résultat imminent ni consigne du comité à vérifier."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T19:40:48.061310+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la réunion d'il y a 130 minutes : GLD -1,5 % sur le jour, SPY -0,4 %, IEF et SGOV stables. BTC est à -2,5 % sur 24 h, loin du seuil crypto de 10 %. Aucun résultat imminent ni consigne du comité. SGLY (+29 %) a fait son mouvement avant l'ouverture et est à -4,7 % depuis, et MRNA (+5,9 %) reste sous le seuil de 8 %."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-29T19:55:51.833354+00:00",
   "haiku": {
    "suspect": true,
    "raison": "MRNA +6,62 % sur un titre suivi, avec une décision de justice (brevet Covid) dans les news. SGLY +26,9 % au scanner, sans news identifiable."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne franchit ±3 % depuis la dernière réunion (il y a 145 min), et BTC (-2,4 % sur 24 h) reste loin du seuil crypto de 10 %. MRNA (+6,6 %, victoire en appel sur le brevet) n'est pas détenu et le gain est déjà pris, tandis que SGLY (+27 %) est à -6,35 % depuis l'ouverture sans news, donc son mouvement n'est plus accessible. Pas de résultat imminent, pas de consigne du comité remplie, et le marché reste calme (SPY -0,38 %)."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T20:10:56.963736+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements de +6,83% sur MRNA et +7,78% sur IONQ, titres suivis, au-delà du seuil de ±5%."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % : GLD -1,46 %, SPY -0,36 %, BTC -2,3 % (seuil crypto à 10 %). MRNA (+6,8 %, victoire en appel sur un brevet) et IONQ (+7,8 %, mais -0,19 % depuis l'ouverture, gain déjà pris) ne sont pas portés et n'atteignent pas l'opportunité exceptionnelle. SGLY (+27 %) est à -6 % depuis l'ouverture et sans news. Pas de résultats imminents ni de consigne du comité à vérifier."
   },
   "note": ""
  }
 ],
 "autopsies": [
  {
   "jour": "2026-12-23",
   "symbol": "RETO",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 8.73,
   "variation_jour_pct": 10.5,
   "simulation": {
    "prix_achat_possible": 9.68,
    "stop_pct": 7,
    "heure_achat_NY": "10:00",
    "plus_haut_ensuite_pct": 4.24,
    "heure_plus_haut_NY": "10:00",
    "plus_bas_ensuite_pct": -50.21,
    "heure_plus_bas_NY": "15:15",
    "garde_jusqu_au_bilan_pct": -7.0,
    "vente_a_objectif_pct": {
     "+3%": -7.0,
     "+5%": -7.0,
     "+8%": -7.0,
     "+12%": -7.0
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%",
     "+12%"
    ],
    "prix_marche": 731.12,
    "marche_pct": 0.46
   },
   "verdict": "bonne abstention",
   "cause": "Aucune news fournie n'explique le mouvement, et le marché (SPY +0,8 %) ne justifie ni la hausse de 10,5 % sur le jour ni le creux à -50 % sous le prix d'achat possible en séance. La cause reste inconnue.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Un bond d'environ 11 % en cinq minutes (8,73 vu à 9h55 NY, 9,68 à 10h00) sans aucune news est un signal d'évitement, pas d'achat.",
   "achat_et_vente": "Il ne fallait pas acheter. L'entrée possible à 9,68 à 10h00 NY coïncidait avec le plus haut, le stop à -7 % était touché dans tous les scénarios, et le titre a ensuite plongé jusqu'à -50 % vers 15h15. Sans catalyseur identifié, il n'y avait aucun point d'entrée défendable.",
   "erreur_de_raisonnement": "Aucune erreur : le titre a été repéré par la garde mais jamais étudié en réunion, et la simulation confirme que l'abstention était la bonne décision. À retenir : une hausse verticale sans news ne mérite pas d'être poursuivie.",
   "suite": {
    "seances_suivies": 2,
    "clotures_pct": {
     "J+0": -47.62,
     "J+1": -96.89,
     "J+2": -98.63
    },
    "clotures_moins_marche_pct": {
     "J+0": -48.08,
     "J+1": -98.12,
     "J+2": -99.66
    },
    "plus_haut_pct": 4.24,
    "plus_bas_pct": -98.83,
    "vente_a_objectif_pct": {
     "+3%": -7.0,
     "+5%": -7.0,
     "+8%": -7.0,
     "+12%": -7.0
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-23",
   "symbol": "ALM",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 8.35,
   "variation_jour_pct": 10.18,
   "simulation": {
    "prix_achat_possible": 8.825,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 10.08,
    "heure_plus_haut_NY": "11:45",
    "plus_bas_ensuite_pct": -0.06,
    "heure_plus_bas_NY": "09:30",
    "garde_jusqu_au_bilan_pct": 4.25,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": 4.25
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%"
    ],
    "prix_marche": 728.48,
    "marche_pct": 0.82
   },
   "verdict": "occasion ratée",
   "cause": "Aucune news du jour n'explique la hausse de 10 %. La seule piste est l'annonce du 21/12 (usine de tungstène de Sangdong en régime stable), vieille de deux jours, peut-être relayée par un appétit pour les métaux critiques ce jour-là (ALOY +18,7 %, UUUU +4,9 %, USAR +4,3 %, mais MP -1,9 %). Le marché (+0,8 %) n'explique pas l'ampleur.",
   "certitude": "hypothèse",
   "type": "contrat_ou_produit",
   "preuves": [
    {
     "titre": "Almonty Industries Announces Sangdong Tungsten Plant Reaches Steady-State Operations",
     "date": "2026-12-21T12:33:39Z",
     "url": "https://stockhouse.com/news/newswire/2026/12/21/almonty-says-sangdong-tungsten-plant-reaches-steady-state-operations",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Un titre signalé par le scanner en pré-ouverture (8,35 $ à 9h10 NY) avec un jalon opérationnel majeur publié deux jours avant, et des pairs métaux critiques en hausse le même jour.",
   "achat_et_vente": "Oui, il fallait acheter à l'ouverture de 9h30 à 8,825 $ : le titre n'a quasiment pas reculé ensuite (-0,06 % au pire, stop de 7 % jamais menacé) et a atteint +10,08 % à 11h45. Il fallait vendre sur objectif, à +8 % (touché) ou vers le pic de fin de matinée : garder jusqu'au bilan ne laissait que +4,25 %, et l'objectif +12 % n'a jamais été atteint.",
   "erreur_de_raisonnement": "Le comité n'a donné aucune raison : les analystes n'ont pas proposé le titre malgré l'alerte du scanner et une news connue. L'écarter parce que la news datait de deux jours se défendait, mais un jalon de mise en production peut continuer à porter un titre plusieurs séances, et le signal scanner méritait au moins un examen.",
   "suite": {
    "seances_suivies": 2,
    "clotures_pct": {
     "J+0": 4.25,
     "J+1": 5.95,
     "J+2": 6.06
    },
    "clotures_moins_marche_pct": {
     "J+0": 3.43,
     "J+1": 4.36,
     "J+2": 4.67
    },
    "plus_haut_pct": 11.56,
    "plus_bas_pct": -2.89,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": 6.06
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "CTRI",
   "statut": "en portefeuille",
   "prix_vu": 23.92,
   "variation_jour_pct": 0.1,
   "simulation": {
    "prix_achat_possible": 25.26,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 1.88,
    "heure_plus_haut_NY": "12:30",
    "plus_bas_ensuite_pct": 0.0,
    "heure_plus_bas_NY": "09:30",
    "garde_jusqu_au_bilan_pct": 1.27,
    "vente_a_objectif_pct": {
     "+3%": 1.27,
     "+5%": 1.27,
     "+8%": 1.27,
     "+12%": 1.27
    },
    "sorties_touchees": [],
    "prix_marche": 736.665,
    "marche_pct": 0.46
   },
   "verdict": "achat neutre",
   "trade": {
    "these_d_achat": "Acheter 42 actions vers 23,875 $ (environ 1 003 $), stop à 7 % vers 22,20 $. Les deux positions s'accordent : volume 2,6x, +7,3 % depuis l'ouverture, cours au plus haut du jour pour 0,96 ATR. Taille limitée à 10 % : pas de news propre, +12 % en cinq séances, résistance proche vers 24,18 $ et thème électricité déjà porté par FRVO. Horizon 5 jours.",
    "resultat_reel_pct": 6.94,
    "marche_pendant_ce_temps_pct": 6.13,
    "prix_marche_entree": 697.32,
    "t_entree": "2026-12-16T19:01:37.307281+00:00",
    "defendu_par": [
     "claude",
     "gpt"
    ],
    "confiance": 6,
    "raison_sortie": null
   },
   "cause": "Aucune news propre : le titre est quasi stable sur la séance (+0,1 % contre SPY +0,76 %). Sur la durée de la position, le gain de +6,94 % suit presque exactement celui du marché (+6,13 %).",
   "certitude": "hypothèse",
   "type": "marche_general",
   "preuves": [],
   "signal_a_reperer": "Une position sans news dont le gain colle à celui du SPY et qui fait moins bien que l'indice le jour de l'échéance n'a pas de moteur propre.",
   "achat_et_vente": "La thèse de momentum (volume 2,6x, plus haut du jour) n'a livré qu'environ 0,8 point de mieux que l'indice. Le reste du gain est celui du marché. Vendre à l'échéance était cohérent : d'après la simulation, garder aujourd'hui ne rapportait que +1,27 % (plus haut +1,88 % à 12h30), sans catalyseur.",
   "erreur_de_raisonnement": "Pas d'erreur de gestion : taille limitée, sortie à l'échéance comme prévu. La leçon est qu'une hausse sur volume sans news n'a presque rien ajouté à l'indice, ce qui confirme les statistiques du desk.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 1.27,
     "J+1": 0.08
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.81,
     "J+1": -0.19
    },
    "plus_haut_pct": 1.88,
    "plus_bas_pct": -0.42,
    "vente_a_objectif_pct": {
     "+3%": 0.08,
     "+5%": 0.08,
     "+8%": 0.08,
     "+12%": 0.08
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "CMPS",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 11.685,
   "variation_jour_pct": 2.86,
   "simulation": {
    "prix_achat_possible": 11.71,
    "stop_pct": 7,
    "heure_achat_NY": "12:30",
    "plus_haut_ensuite_pct": 0.04,
    "heure_plus_haut_NY": "12:30",
    "plus_bas_ensuite_pct": -2.09,
    "heure_plus_bas_NY": "12:45",
    "garde_jusqu_au_bilan_pct": -1.79,
    "vente_a_objectif_pct": {
     "+3%": -1.79,
     "+5%": -1.79,
     "+8%": -1.79,
     "+12%": -1.79
    },
    "sorties_touchees": [],
    "prix_marche": 740.22,
    "marche_pct": -0.02
   },
   "verdict": "sans enjeu",
   "cause": "Probable suite de la réaction à l'acceptation par la FDA du dossier COMP360 avec revue prioritaire, annoncée la veille en séance. Le sens concorde, mais c'est une deuxième séance et la hausse du jour était faite avant que le desk voie le titre.",
   "certitude": "hypothèse",
   "type": "reglementation",
   "preuves": [
    {
     "titre": "Compass Pathways Announces FDA Acceptance of COMP360 New Drug Application for Treatment-Resistant Depression",
     "date": "2026-12-23T17:31:38Z",
     "url": "https://www.businesswire.com/newsroom/industry/health/pharmaceutical",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "La news FDA est tombée le 23/12 à 17h31 UTC en pleine séance : c'est ce jour-là, dans l'heure, qu'il fallait regarder le titre, pas le lendemain à 12h30.",
   "achat_et_vente": "Il ne fallait pas acheter à 12h30 : la simulation donne +0,04 % au mieux, puis -2,09 %, pour -1,79 % au bilan. L'entrée utile était le 23/12 juste après l'annonce, ou à l'ouverture du 24.",
   "erreur_de_raisonnement": "L'analyste a proposé un achat en deuxième séance, tard dans la journée, sur un titre déjà monté de 30 % en 20 séances. L'écarter était la bonne décision, la hausse accessible était passée.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": -1.79,
     "J+1": -2.39
    },
    "clotures_moins_marche_pct": {
     "J+0": -1.77,
     "J+1": -2.18
    },
    "plus_haut_pct": 0.34,
    "plus_bas_pct": -3.46,
    "vente_a_objectif_pct": {
     "+3%": -2.39,
     "+5%": -2.39,
     "+8%": -2.39,
     "+12%": -2.39
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "BILI",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 13.39,
   "variation_jour_pct": 2.45,
   "simulation": {
    "prix_achat_possible": 13.38,
    "stop_pct": 7,
    "heure_achat_NY": "12:30",
    "plus_haut_ensuite_pct": 0.26,
    "heure_plus_haut_NY": "12:45",
    "plus_bas_ensuite_pct": -0.26,
    "heure_plus_bas_NY": "12:30",
    "garde_jusqu_au_bilan_pct": 0.0,
    "vente_a_objectif_pct": {
     "+3%": 0.0,
     "+5%": 0.0,
     "+8%": 0.0,
     "+12%": 0.0
    },
    "sorties_touchees": [],
    "prix_marche": 740.22,
    "marche_pct": -0.02
   },
   "verdict": "sans enjeu",
   "cause": "Aucune news propre au titre. La hausse coïncide avec celle d'autres valeurs chinoises (HSAI +5,77 %) dans un marché porteur, peut-être liée à la trêve commerciale US-Chine évoquée par le comité, mais aucune news fournie ne l'établit.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Plusieurs valeurs chinoises cotées aux États-Unis montant ensemble dès l'ouverture avec du volume ; à 12h30 il n'y avait plus de signal exploitable.",
   "achat_et_vente": "Pas d'achat à faire à 12h30 : la simulation donne 0,0 % au bilan, entre +0,26 % et -0,26 %. Le mouvement s'était fait avant, depuis l'ouverture.",
   "erreur_de_raisonnement": "L'analyste reconnaissait lui-même que la cause n'était citée que par la presse crypto, sans news propre. Écarter une cassure sans cause vérifiable, repérée en fin de séance, était justifié.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 0.0,
     "J+1": -8.0
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.02,
     "J+1": -7.79
    },
    "plus_haut_pct": 0.26,
    "plus_bas_pct": -8.59,
    "vente_a_objectif_pct": {
     "+3%": -7.0,
     "+5%": -7.0,
     "+8%": -7.0,
     "+12%": -7.0
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "VG",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 11.38,
   "variation_jour_pct": 1.63,
   "simulation": {
    "prix_achat_possible": 11.39,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 1.62,
    "heure_plus_haut_NY": "12:00",
    "plus_bas_ensuite_pct": -0.26,
    "heure_plus_bas_NY": "09:45",
    "garde_jusqu_au_bilan_pct": 1.54,
    "vente_a_objectif_pct": {
     "+3%": 1.54,
     "+5%": 1.54,
     "+8%": 1.54,
     "+12%": 1.54
    },
    "sorties_touchees": [],
    "prix_marche": 736.665,
    "marche_pct": 0.46
   },
   "verdict": "sans enjeu",
   "cause": "Contrat GNL de 20 ans avec Marubeni annoncé à 12h32 UTC avant l'ouverture, au lendemain d'un contrat similaire avec PTT. Le titre a pris +1,63 % dans un secteur GNL lui aussi en hausse (GLNG +4,58 %).",
   "certitude": "confirmée",
   "type": "contrat_ou_produit",
   "preuves": [
    {
     "titre": "Venture Global, Inc. Signs 20-Year LNG Sales and Purchase Agreement with Marubeni",
     "date": "2026-12-24T12:32:25Z",
     "url": "https://www.marketscreener.com/news/venture-global-marubeni-sign-20-year-lng-sales-agreement-starting-2031-ce7959dbd98ef326",
     "connue_au_moment_du_choix": true
    },
    {
     "titre": "Venture Global Agrees to Sell Thailand's PTT Natural Gas for 20 Years",
     "date": "2026-12-23T12:32:48Z",
     "url": "https://www.marketscreener.com/news/venture-global-agrees-to-sell-thailand-s-ptt-natural-gas-for-20-years-ce7959dadd8bff22",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Deux contrats de 20 ans annoncés en deux matinées consécutives avant l'ouverture, sur un titre encore loin de son plus haut de 20 séances et avec des pairs GNL en hausse.",
   "achat_et_vente": "Un achat à l'ouverture à 11,39 $, sous la limite fixée, donnait +1,54 % au bilan (plus haut +1,62 % à 12h00, plus bas -0,26 %), contre +0,46 % pour le marché. Le gain est modeste et aucun objectif n'a été touché ; la sortie prévue restait une clôture sous 11,20 $.",
   "erreur_de_raisonnement": "Le raisonnement était bon (news fraîche, première séance, limite stricte) et le titre a fait mieux que l'indice. L'achat n'a pas eu lieu à cause du mode dégradé, pas d'une erreur d'analyse, et le manque à gagner est faible.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 1.54,
     "J+1": 1.36
    },
    "clotures_moins_marche_pct": {
     "J+0": 1.08,
     "J+1": 1.09
    },
    "plus_haut_pct": 2.99,
    "plus_bas_pct": -0.26,
    "vente_a_objectif_pct": {
     "+3%": 1.36,
     "+5%": 1.36,
     "+8%": 1.36,
     "+12%": 1.36
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "SGRY",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 27.82,
   "variation_jour_pct": -0.36,
   "simulation": {
    "prix_achat_possible": 27.785,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 0.2,
    "heure_plus_haut_NY": "09:30",
    "plus_bas_ensuite_pct": -0.49,
    "heure_plus_bas_NY": "10:30",
    "garde_jusqu_au_bilan_pct": -0.23,
    "vente_a_objectif_pct": {
     "+3%": -0.23,
     "+5%": -0.23,
     "+8%": -0.23,
     "+12%": -0.23
    },
    "sorties_touchees": [],
    "prix_marche": 736.665,
    "marche_pct": 0.46
   },
   "verdict": "sans enjeu",
   "cause": "Le titre n'a pas réagi à la proposition non sollicitée d'un acquéreur non nommé, publiée la veille après la clôture (SGRY-1) : -0,36 % sur la séance. Rien dans les données n'explique cette absence de réaction.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant. Une nouvelle offre sans prix ni nom, sur un titre déjà sous offre, ne donne aucun écart mesurable à capter.",
   "achat_et_vente": "Il ne fallait pas acheter : la simulation à l'ouverture donne -0,23 % au bilan (entre +0,2 % et -0,49 %), contre +0,46 % pour le marché. Il faut attendre un prix d'offre chiffré avant de jouer une surenchère.",
   "erreur_de_raisonnement": "La thèse d'une surenchère qui prolonge la hausse reposait sur une offre dont ni le prix ni l'acquéreur n'étaient connus. L'analyste l'admettait lui-même. Sans ces chiffres, la marge de hausse n'était pas évaluable.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": -0.23,
     "J+1": -0.92
    },
    "clotures_moins_marche_pct": {
     "J+0": -0.69,
     "J+1": -1.19
    },
    "plus_haut_pct": 0.41,
    "plus_bas_pct": -0.95,
    "vente_a_objectif_pct": {
     "+3%": -0.92,
     "+5%": -0.92,
     "+8%": -0.92,
     "+12%": -0.92
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "EMBJ",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 20.495,
   "variation_jour_pct": 0.12,
   "simulation": {
    "prix_achat_possible": 20.47,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 0.93,
    "heure_plus_haut_NY": "10:15",
    "plus_bas_ensuite_pct": -0.24,
    "heure_plus_bas_NY": "09:30",
    "garde_jusqu_au_bilan_pct": 0.24,
    "vente_a_objectif_pct": {
     "+3%": 0.24,
     "+5%": 0.24,
     "+8%": 0.24,
     "+12%": 0.24
    },
    "sorties_touchees": [],
    "prix_marche": 736.665,
    "marche_pct": 0.46
   },
   "verdict": "sans enjeu",
   "cause": "Séance quasi stable (+0,12 %), sous le marché (+0,76 %). La seule news, le vol d'Eve Air Mobility, date du 22/12 et n'explique rien ce jour.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant. Une cassure du plus haut de 20 séances avec un volume de seulement 1,6x et sans news fraîche n'annonçait pas de suite.",
   "achat_et_vente": "Pas d'achat utile : la simulation à l'ouverture donne +0,24 % au bilan (plus haut +0,93 % à 10h15), moins que le marché à +0,46 %.",
   "erreur_de_raisonnement": "La cassure sans news a fait moins bien que l'indice, comme le prévoyaient les statistiques du desk citées dans la décision. La taille minimale proposée était prudente, mais le dossier ne méritait pas d'être retenu aux côtés de ceux à news fraîche.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 0.24,
     "J+1": -1.66
    },
    "clotures_moins_marche_pct": {
     "J+0": -0.22,
     "J+1": -1.93
    },
    "plus_haut_pct": 0.93,
    "plus_bas_pct": -2.08,
    "vente_a_objectif_pct": {
     "+3%": -1.66,
     "+5%": -1.66,
     "+8%": -1.66,
     "+12%": -1.66
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "SGLY",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 5.26,
   "variation_jour_pct": 173.65,
   "simulation": {
    "prix_achat_possible": 5.42,
    "stop_pct": 7,
    "heure_achat_NY": "11:00",
    "plus_haut_ensuite_pct": 0.0,
    "heure_plus_haut_NY": "11:00",
    "plus_bas_ensuite_pct": -29.15,
    "heure_plus_bas_NY": "12:00",
    "garde_jusqu_au_bilan_pct": -7.0,
    "vente_a_objectif_pct": {
     "+3%": -7.0,
     "+5%": -7.0,
     "+8%": -7.0,
     "+12%": -7.0
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%",
     "+12%"
    ],
    "prix_marche": 739.96,
    "marche_pct": 0.02
   },
   "verdict": "bonne abstention",
   "cause": "Aucune news fournie n'explique la hausse de +173,65 %, et rien dans les chiffres du marché (SPY +0,76 %) ne la justifie. La cause reste inconnue.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant ; le seul repère utile est négatif : un titre à environ 5 $ déjà en hausse de plus de 150 % sans aucune news quand la garde le voit (10h55 NY) est en fin de course.",
   "achat_et_vente": "Il ne fallait pas acheter. Une entrée à 5,42 $ à 11h00 NY tombait exactement sur le plus haut, puis le titre a perdu jusqu'à 29 % en une heure : stop à -7 % touché, aucun objectif atteint.",
   "erreur_de_raisonnement": "Aucune erreur : le titre n'a pas été étudié en réunion et l'abstention était la bonne décision. Poursuivre une envolée verticale sans catalyseur identifié aurait coûté le stop.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": -20.48,
     "J+1": -7.84
    },
    "clotures_moins_marche_pct": {
     "J+0": -20.5,
     "J+1": -7.66
    },
    "plus_haut_pct": 0.0,
    "plus_bas_pct": -29.15,
    "vente_a_objectif_pct": {
     "+3%": -7.0,
     "+5%": -7.0,
     "+8%": -7.0,
     "+12%": -7.0
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "XIFR",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 10.795,
   "variation_jour_pct": 96.19,
   "simulation": {
    "prix_achat_possible": 10.78,
    "stop_pct": 7,
    "heure_achat_NY": "09:45",
    "plus_haut_ensuite_pct": 0.6,
    "heure_plus_haut_NY": "11:30",
    "plus_bas_ensuite_pct": 0.0,
    "heure_plus_bas_NY": "09:45",
    "garde_jusqu_au_bilan_pct": 0.28,
    "vente_a_objectif_pct": {
     "+3%": 0.28,
     "+5%": 0.28,
     "+8%": 0.28,
     "+12%": 0.28
    },
    "sorties_touchees": [],
    "prix_marche": 738.705,
    "marche_pct": 0.19
   },
   "verdict": "sans enjeu",
   "cause": "XPLR Infrastructure a annoncé à 14h02 UTC, avant l'ouverture, son rachat par un fonds d'infrastructure d'Ares Management à 11,00 $ en numéraire par unité. Le titre s'est immédiatement calé juste sous ce prix, d'où le +96 %.",
   "certitude": "confirmée",
   "type": "fusion_acquisition",
   "preuves": [
    {
     "titre": "XPLR Infrastructure, LP Enters Definitive Merger Agreement with Ares Management",
     "date": "2026-12-24T14:02:08Z",
     "url": "https://www.prnewswire.com/news-releases/xplr-infrastructure-to-be-acquired-by-ares-for-11-00-per-common-unit-in-cash-302974781.html",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Aucun signal visible avant l'annonce ; une fois l'offre en numéraire publiée, un cours collé au prix d'offre (10,78 $ pour 11,00 $) indique qu'il ne reste que l'écart d'arbitrage.",
   "achat_et_vente": "Il ne fallait pas acheter. Tout le gain s'est fait dans le saut d'ouverture, inaccessible ; ensuite le plus haut n'a été que de +0,6 % et la détention jusqu'au bilan a rendu +0,28 %. Le potentiel restant était d'environ 2 % jusqu'à 11,00 $, avec le risque d'échec de l'opération.",
   "erreur_de_raisonnement": "Aucune erreur : le titre n'a pas été étudié, et il n'y avait rien à gagner après l'annonce. Une cible de rachat en numéraire n'est plus un sujet pour un desk directionnel une fois le cours calé sur l'offre.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 0.28,
     "J+1": -0.42
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.09,
     "J+1": -0.41
    },
    "plus_haut_pct": 0.6,
    "plus_bas_pct": -0.46,
    "vente_a_objectif_pct": {
     "+3%": -0.42,
     "+5%": -0.42,
     "+8%": -0.42,
     "+12%": -0.42
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "AGLT",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 14.56,
   "variation_jour_pct": 22.6,
   "simulation": {
    "prix_achat_possible": 15.335,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 18.62,
    "heure_plus_haut_NY": "10:00",
    "plus_bas_ensuite_pct": 0.0,
    "heure_plus_bas_NY": "09:30",
    "garde_jusqu_au_bilan_pct": 16.4,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": 12.0
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%",
     "+12%"
    ],
    "prix_marche": 736.665,
    "marche_pct": 0.46
   },
   "verdict": "occasion ratée",
   "cause": "Cause non identifiée. La seule news disponible, la vente de 5 M$ de titres par DCVC le 22 décembre, est plutôt négative et ne peut pas expliquer une hausse de 22,6 %.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Le scanner signalait le titre en force dès 9h10 NY, avant l'ouverture, alors que la vente d'initié de la veille aurait dû peser : un titre qui monte malgré une news défavorable mérite un examen à l'ouverture.",
   "achat_et_vente": "Un achat à l'ouverture (15,335 $ à 9h30 NY) n'est jamais passé sous son prix d'entrée et a atteint +18,62 % dès 10h00. Tous les objectifs jusqu'à +12 % ont été touchés et la détention jusqu'au bilan rendait +16,4 %. Le pic étant arrivé en 30 minutes, il fallait vendre sur objectif +12 % ou garder avec un stop remonté.",
   "erreur_de_raisonnement": "Les analystes n'ont pas proposé le titre et n'ont laissé aucune raison à critiquer. Si la vente d'initié a suffi à l'écarter, c'était trop rapide : le cours disait déjà le contraire en pré-ouverture. Faute de catalyseur identifié, seule une petite position sous stop se justifiait.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 16.4,
     "J+1": 3.62
    },
    "clotures_moins_marche_pct": {
     "J+0": 15.94,
     "J+1": 3.35
    },
    "plus_haut_pct": 18.62,
    "plus_bas_pct": 0.0,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": 12.0
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "RPD",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 21.685,
   "variation_jour_pct": 13.59,
   "simulation": {
    "prix_achat_possible": 21.75,
    "stop_pct": 7,
    "heure_achat_NY": "12:30",
    "plus_haut_ensuite_pct": 0.6,
    "heure_plus_haut_NY": "12:45",
    "plus_bas_ensuite_pct": -0.64,
    "heure_plus_bas_NY": "12:30",
    "garde_jusqu_au_bilan_pct": 0.28,
    "vente_a_objectif_pct": {
     "+3%": 0.28,
     "+5%": 0.28,
     "+8%": 0.28,
     "+12%": 0.28
    },
    "sorties_touchees": [],
    "prix_marche": 740.22,
    "marche_pct": -0.02
   },
   "verdict": "sans enjeu",
   "cause": "Aucune news fournie n'explique la hausse de +13,59 %, et les autres titres de cybersécurité ou de logiciel de la liste ne suivent pas (PANW +0,9 %). La cause reste inconnue.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant ; le scanner ne l'a remonté qu'à 12h25 NY, une fois le mouvement terminé.",
   "achat_et_vente": "Il ne fallait pas acheter à ce moment-là. Une entrée à 21,75 $ à 12h30 NY a oscillé entre -0,64 % et +0,6 % pour finir à +0,28 %, sans toucher aucun objectif.",
   "erreur_de_raisonnement": "Aucune erreur : le titre est arrivé sous les yeux du desk quand la hausse était faite. Le seul point à améliorer est la détection, trop tardive pour un mouvement de cette taille.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 0.28,
     "J+1": -1.03
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.3,
     "J+1": -0.82
    },
    "plus_haut_pct": 0.6,
    "plus_bas_pct": -3.59,
    "vente_a_objectif_pct": {
     "+3%": -1.03,
     "+5%": -1.03,
     "+8%": -1.03,
     "+12%": -1.03
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "CYPH",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 12.06,
   "variation_jour_pct": 12.65,
   "simulation": {
    "prix_achat_possible": 12.66,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 12.95,
    "heure_plus_haut_NY": "11:30",
    "plus_bas_ensuite_pct": -2.29,
    "heure_plus_bas_NY": "09:30",
    "garde_jusqu_au_bilan_pct": 7.31,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": 12.0
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%",
     "+12%"
    ],
    "prix_marche": 736.665,
    "marche_pct": 0.46
   },
   "verdict": "occasion ratée",
   "cause": "Aucune news propre au titre. La hausse coïncide avec une forte poussée de tout le compartiment crypto ce jour-là (FBTC +5,16 %, MSTR +7,02 %, IREN +8,62 %, ASST +7,16 %, COIN +3,5 %). Si CYPH y est bien exposé, il a probablement suivi ce mouvement avec plus d'amplitude.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Avant l'ouverture, le proxy bitcoin et les valeurs crypto montaient ensemble, et le scanner signalait CYPH dès 9h10 NY : un mouvement de tout le panier désigne ses petites valeurs les plus réactives.",
   "achat_et_vente": "Un achat à l'ouverture (12,66 $ à 9h30 NY) a d'abord reculé de 2,29 %, loin du stop à -7 %, puis a atteint +12,95 % à 11h30. Tous les objectifs ont été touchés, mais la détention jusqu'au bilan ne rendait que +7,31 % : il fallait vendre sur objectif (+8 % à +12 %) en fin de matinée plutôt que garder.",
   "erreur_de_raisonnement": "Les analystes ont ignoré le signal du scanner sans laisser de raison à critiquer. L'absence de news propre n'était pas un motif suffisant pour passer, car le mouvement groupé du secteur crypto était visible dans les chiffres du marché et servait de catalyseur.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 7.31,
     "J+1": 8.45
    },
    "clotures_moins_marche_pct": {
     "J+0": 6.85,
     "J+1": 8.18
    },
    "plus_haut_pct": 12.95,
    "plus_bas_pct": -2.29,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": 12.0
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "ONDS",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 5.055,
   "variation_jour_pct": 9.77,
   "simulation": {
    "prix_achat_possible": 5.025,
    "stop_pct": 7,
    "heure_achat_NY": "11:30",
    "plus_haut_ensuite_pct": 4.98,
    "heure_plus_haut_NY": "12:30",
    "plus_bas_ensuite_pct": -0.5,
    "heure_plus_bas_NY": "11:45",
    "garde_jusqu_au_bilan_pct": 2.89,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 2.89,
     "+8%": 2.89,
     "+12%": 2.89
    },
    "sorties_touchees": [
     "+3%"
    ],
    "prix_marche": 740.29,
    "marche_pct": -0.03
   },
   "verdict": "occasion ratée",
   "cause": "La hausse prolonge probablement l'annonce de la veille : un contrat d'environ 55 M€ pour des avions de mission spéciale équipés de systèmes de renseignement et de protection antimissile. La news date du 23 décembre à 14h32 UTC, donc le lien avec la séance du 24 reste une hypothèse.",
   "certitude": "hypothèse",
   "type": "contrat_ou_produit",
   "preuves": [
    {
     "titre": "Ondas Inc. Awarded €55 Million Contract for Special Mission Aircraft Systems",
     "date": "2026-12-23T14:32:09Z",
     "url": "https://news.futunn.com/post/1008155389/ondas-secures-approximately-60-million-contract-from-european-nato-member",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Un contrat significatif pour une petite valeur à environ 5 $, annoncé la veille, et un titre qui continue de monter le lendemain matin : la poursuite au deuxième jour était observable dès l'ouverture.",
   "achat_et_vente": "Une entrée à 5,025 $ à 11h30 NY restait modestement gagnante : plus bas à -0,5 %, plus haut à +4,98 % à 12h30, et +2,89 % au bilan. Seul l'objectif +3 % a été touché, c'était donc la bonne sortie. Le gros du +9,77 % était fait avant que la garde ne voie le titre ; il aurait fallu l'étudier dès la news du 23 ou à l'ouverture du 24.",
   "erreur_de_raisonnement": "Le titre n'a jamais été étudié en réunion alors que la news du contrat était connue depuis la veille : c'est un défaut de suivi et non de raisonnement. L'occasion résiduelle était réelle mais limitée à environ 3 %.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 2.89,
     "J+1": -1.69
    },
    "clotures_moins_marche_pct": {
     "J+0": 2.92,
     "J+1": -1.47
    },
    "plus_haut_pct": 5.67,
    "plus_bas_pct": -3.08,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": -1.69,
     "+12%": -1.69
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "IREN",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 13.05,
   "variation_jour_pct": 8.62,
   "simulation": {
    "prix_achat_possible": 13.29,
    "stop_pct": 7,
    "heure_achat_NY": "10:00",
    "plus_haut_ensuite_pct": 4.97,
    "heure_plus_haut_NY": "12:30",
    "plus_bas_ensuite_pct": -0.08,
    "heure_plus_bas_NY": "10:00",
    "garde_jusqu_au_bilan_pct": 3.39,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 3.39,
     "+8%": 3.39,
     "+12%": 3.39
    },
    "sorties_touchees": [
     "+3%"
    ],
    "prix_marche": 738.78,
    "marche_pct": 0.18
   },
   "verdict": "occasion ratée",
   "cause": "Aucune news fournie sur le titre. La hausse coïncide avec un rallye de tout le compartiment lié au bitcoin (FBTC +5,16 %, MSTR +7,02 %, CYPH +12,65 %, ASST +7,16 %, COIN +3,5 %) alors que SPY ne fait que +0,76 % : mouvement sectoriel probable, non prouvé par une news.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Quand FBTC gagne environ 5 % et que MSTR, COIN et les autres valeurs crypto montent ensemble en début de séance avec un indice quasi plat, les mineurs comme IREN suivent en amplifiant.",
   "achat_et_vente": "Oui, un achat vers 10h00 NY à 13,29 était jouable : creux quasi nul ensuite (-0,08 %), stop de 7 % jamais menacé, plus haut à +4,97 % vers 12h30. Le gain accessible était de +3 % à l'objectif ou +3,39 % en gardant jusqu'au bilan, et non les +8,62 % du jour, en grande partie faits avant. Sortie logique à +3 %, ou si FBTC et MSTR se retournent.",
   "erreur_de_raisonnement": "Il n'y a pas de raisonnement à juger : la garde a repéré le titre mais il n'a jamais été étudié en réunion. Le défaut est de processus : une alerte sur un mineur de bitcoin en plein rallye du secteur aurait dû être remontée tout de suite.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 3.39,
     "J+1": 5.12
    },
    "clotures_moins_marche_pct": {
     "J+0": 3.21,
     "J+1": 5.14
    },
    "plus_haut_pct": 5.83,
    "plus_bas_pct": -1.99,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 5.12,
     "+12%": 5.12
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "MP",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 38.13,
   "variation_jour_pct": 8.9,
   "simulation": {
    "prix_achat_possible": 37.71,
    "stop_pct": 7,
    "heure_achat_NY": "09:45",
    "plus_haut_ensuite_pct": 15.73,
    "heure_plus_haut_NY": "13:15",
    "plus_bas_ensuite_pct": -1.29,
    "heure_plus_bas_NY": "09:45",
    "garde_jusqu_au_bilan_pct": 15.73,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": 13.1
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%",
     "+12%"
    ],
    "prix_marche": 738.705,
    "marche_pct": 0.19
   },
   "verdict": "occasion ratée",
   "cause": "Suite probable du rallye des terres rares lancé la veille par les informations sur d'éventuelles restrictions chinoises à l'export (MP-1). USAR, titre du même thème, prend aussi +5 % alors que le SPY ne fait que +0,76 % : le mouvement est sectoriel, pas celui du marché. Aucune news datée du 24 n'explique à elle seule l'accélération de la séance.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [
    {
     "titre": "Rare Earth Stocks Rally Amid Potential Chinese Export Restrictions",
     "date": "2026-12-23T19:01:52Z",
     "url": "https://www.barchart.com/story/news/9413673/stocks-edge-higher-as-rare-earth-stocks-rally",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Une news géopolitique sectorielle de la veille (restrictions chinoises sur les terres rares) encore active, avec MP et USAR qui montent ensemble dès l'ouverture dans un marché calme.",
   "achat_et_vente": "Oui, il fallait acheter dès le repérage vers 09:45 NY à 37,71 : le creux n'a été que de -1,29 % (stop de 7 % jamais menacé) et tous les objectifs ont été touchés, jusqu'à +12 % (sortie réelle +13,1 %). Garder jusqu'au bilan donnait +15,73 %, plus haut atteint vers 13:15 NY. Sortie à envisager si le thème se dégonfle (démenti ou apaisement côté Chine) ou si USAR décroche.",
   "erreur_de_raisonnement": "Aucun raisonnement à critiquer : la garde a repéré le titre mais le comité ne l'a jamais étudié. L'erreur est de processus : un titre signalé avec un catalyseur connu depuis la veille et un pair du secteur en hausse aurait dû passer en réunion.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 10.3,
     "J+1": 11.63
    },
    "clotures_moins_marche_pct": {
     "J+0": 10.11,
     "J+1": 11.64
    },
    "plus_haut_pct": 15.96,
    "plus_bas_pct": -1.29,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": 13.1
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-24",
   "symbol": "USAR",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 5.485,
   "variation_jour_pct": 9.83,
   "simulation": {
    "prix_achat_possible": 5.465,
    "stop_pct": 7,
    "heure_achat_NY": "09:45",
    "plus_haut_ensuite_pct": 17.29,
    "heure_plus_haut_NY": "13:30",
    "plus_bas_ensuite_pct": -1.56,
    "heure_plus_bas_NY": "09:45",
    "garde_jusqu_au_bilan_pct": 16.19,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": 12.0
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%",
     "+12%"
    ],
    "prix_marche": 738.705,
    "marche_pct": 0.19
   },
   "verdict": "occasion ratée",
   "cause": "Aucune news fournie n'explique le mouvement. Seul indice chiffré : MP, autre valeur des terres rares, monte de 8,9 % le même jour alors que le SPY ne fait que +0,76 %, ce qui suggère un mouvement de secteur, sans catalyseur identifié.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Une alerte de la garde sur USAR pendant que son comparable MP monte fortement dans un marché presque plat : cette hausse simultanée de deux valeurs du même secteur était observable dès 09:45 NY.",
   "achat_et_vente": "Oui, il fallait acheter : un achat vers 5,465 à 09:45 NY n'a subi qu'un creux de -1,56 % (stop à 7 % jamais menacé), puis le titre a touché +17,29 % à 13:30 NY. Tous les objectifs jusqu'à +12 % ont été atteints et garder jusqu'au bilan donnait +16,19 %. Faute de catalyseur connu, vendre par paliers (+8 %, +12 %) était la sortie prudente.",
   "erreur_de_raisonnement": "Il n'y a pas de raisonnement à juger : la garde a repéré le titre mais il n'a jamais été étudié en réunion. L'erreur est de procédure, car une alerte confirmée par un comparable du secteur méritait au moins un examen rapide.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 11.44,
     "J+1": 26.26
    },
    "clotures_moins_marche_pct": {
     "J+0": 11.25,
     "J+1": 26.27
    },
    "plus_haut_pct": 30.65,
    "plus_bas_pct": -1.56,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": 12.0
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "CTRI",
   "statut": "vendu aujourd'hui",
   "prix_vu": 23.92,
   "variation_jour_pct": -1.17,
   "simulation": {
    "prix_achat_possible": 25.535,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 0.22,
    "heure_plus_haut_NY": "09:30",
    "plus_bas_ensuite_pct": -1.49,
    "heure_plus_bas_NY": "15:45",
    "garde_jusqu_au_bilan_pct": -1.0,
    "vente_a_objectif_pct": {
     "+3%": -1.0,
     "+5%": -1.0,
     "+8%": -1.0,
     "+12%": -1.0
    },
    "sorties_touchees": [],
    "prix_marche": 736.565,
    "marche_pct": 0.28
   },
   "verdict": "achat neutre",
   "trade": {
    "these_d_achat": "Acheter 42 actions vers 23,875 $ (environ 1 003 $), stop à 7 % vers 22,20 $. Les deux positions s'accordent : volume 2,6x, +7,3 % depuis l'ouverture, cours au plus haut du jour pour 0,96 ATR. Taille limitée à 10 % : pas de news propre, +12 % en cinq séances, résistance proche vers 24,18 $ et thème électricité déjà porté par FRVO. Horizon 5 jours.",
    "resultat_reel_pct": 4.35,
    "marche_pendant_ce_temps_pct": 5.92,
    "prix_marche_entree": 697.32,
    "t_entree": "2026-12-16T19:01:37.307281+00:00",
    "defendu_par": [
     "claude",
     "gpt"
    ],
    "confiance": 6,
    "raison_sortie": "garde-fou : durée limite atteinte, ni prolongée ni vendue par le comité"
   },
   "cause": "Aucune news fournie : le repli du jour (-1,17 % contre SPY -0,18 %) reste sans cause identifiée. Sur toute la durée du trade, le gain de +4,35 % est inférieur à celui du marché (+5,92 %) : le titre a suivi l'indice, sans moteur propre.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Une position sans news propre dont le gain colle à celui du SPY, ou lui est inférieur, à l'approche de la durée limite : c'est du bêta, pas une thèse qui fonctionne.",
   "achat_et_vente": "La thèse (volume 2,6x sans news) a rapporté +4,35 %, moins que le marché sur la même période : elle ne s'est pas vérifiée comme moteur propre. Vendre à l'échéance était juste : après l'ouverture, le titre n'a pas dépassé +0,22 % et a fini à -1,0 %, pendant que le SPY prenait +0,28 %. Rien ne justifiait de le garder.",
   "erreur_de_raisonnement": "L'achat a été fait sans cause connue, et le desk l'avait bien traité comme tel avec une taille limitée à 10 %. Le résultat positif vient du marché, pas de la thèse. Le raisonnement de sortie (pas de catalyseur daté, gain calqué sur le SPY) était bon.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -1.0
    },
    "clotures_moins_marche_pct": {
     "J+0": -1.28
    },
    "plus_haut_pct": 0.22,
    "plus_bas_pct": -1.49,
    "vente_a_objectif_pct": {
     "+3%": -1.0,
     "+5%": -1.0,
     "+8%": -1.0,
     "+12%": -1.0
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "ANF",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 196.69,
   "variation_jour_pct": 3.85,
   "simulation": {
    "prix_achat_possible": 195.36,
    "stop_pct": 7,
    "heure_achat_NY": "11:00",
    "plus_haut_ensuite_pct": 0.32,
    "heure_plus_haut_NY": "14:15",
    "plus_bas_ensuite_pct": -1.64,
    "heure_plus_bas_NY": "15:45",
    "garde_jusqu_au_bilan_pct": -1.18,
    "vente_a_objectif_pct": {
     "+3%": -1.18,
     "+5%": -1.18,
     "+8%": -1.18,
     "+12%": -1.18
    },
    "sorties_touchees": [],
    "prix_marche": 736.04,
    "marche_pct": 0.35
   },
   "verdict": "sans enjeu",
   "cause": "Hausse groupée de la distribution (BOOT +5,62 %, DLTR +4,26 %, ANF +3,85 %) dans un marché à peu près stable, sans aucune news fournie pour l'expliquer. Le mouvement de secteur est visible, sa cause ne l'est pas.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Plusieurs distributeurs qui cassent ensemble leurs plus hauts sur fort volume dès la première heure. Le signal n'était exploitable qu'à l'ouverture : à 11h, la hausse était déjà faite.",
   "achat_et_vente": "À 11h, il ne fallait pas acheter : le titre n'a ensuite gagné que +0,32 % au mieux et a fini à -1,18 % au bilan, contre +0,35 % pour le marché. La hausse du jour avait eu lieu avant que le desk voie le titre. À rejouer seulement si le panier est repéré dans les premières minutes.",
   "erreur_de_raisonnement": "L'analyste voulait acheter une cassure déjà étirée, sans en connaître la cause, et la simulation montre un léger reflux ensuite. La prudence sur la taille était bonne, mais l'entrée était tardive. L'abstention, imposée par le mode dégradé, n'a rien coûté.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -1.18
    },
    "clotures_moins_marche_pct": {
     "J+0": -1.53
    },
    "plus_haut_pct": 0.32,
    "plus_bas_pct": -1.64,
    "vente_a_objectif_pct": {
     "+3%": -1.18,
     "+5%": -1.18,
     "+8%": -1.18,
     "+12%": -1.18
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "HSY",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 180.855,
   "variation_jour_pct": 3.12,
   "simulation": {
    "prix_achat_possible": 181.14,
    "stop_pct": 7,
    "heure_achat_NY": "12:45",
    "plus_haut_ensuite_pct": 0.35,
    "heure_plus_haut_NY": "15:15",
    "plus_bas_ensuite_pct": -0.69,
    "heure_plus_bas_NY": "15:45",
    "garde_jusqu_au_bilan_pct": -0.51,
    "vente_a_objectif_pct": {
     "+3%": -0.51,
     "+5%": -0.51,
     "+8%": -0.51,
     "+12%": -0.51
    },
    "sorties_touchees": [],
    "prix_marche": 737.185,
    "marche_pct": 0.2
   },
   "verdict": "sans enjeu",
   "cause": "Hausse simultanée de l'alimentaire et de la consommation de base (HSY +3,12 %, CPB +3,15 %, MZTI +3,43 %), sans news fournie. Une rotation défensive un jour de tension est plausible, mais rien ne la prouve.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Deux ou trois valeurs alimentaires qui montent ensemble et régulièrement depuis l'ouverture, sur volume supérieur à la normale, alors que l'indice est en repli. C'est à repérer le matin, pas à 12h45.",
   "achat_et_vente": "À 12h45, le titre était au plus haut du jour et il ne restait rien : +0,35 % au mieux, -0,51 % au bilan, contre +0,20 % pour le marché. Pas d'achat à ce moment-là. L'idée n'avait d'intérêt qu'en début de séance, avec sortie à J+1.",
   "erreur_de_raisonnement": "L'analyste proposait d'acheter au plus haut du jour une hausse sans cause identifiée, après +3 % déjà faits. Le cadrage (taille minimale, sortie rapide) était prudent, mais le point d'entrée arrivait trop tard. L'abstention était sans conséquence.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -0.51
    },
    "clotures_moins_marche_pct": {
     "J+0": -0.71
    },
    "plus_haut_pct": 0.35,
    "plus_bas_pct": -0.69,
    "vente_a_objectif_pct": {
     "+3%": -0.51,
     "+5%": -0.51,
     "+8%": -0.51,
     "+12%": -0.51
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "NVO",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 40.405,
   "variation_jour_pct": 2.36,
   "simulation": {
    "prix_achat_possible": 40.35,
    "stop_pct": 7,
    "heure_achat_NY": "11:00",
    "plus_haut_ensuite_pct": 0.66,
    "heure_plus_haut_NY": "15:15",
    "plus_bas_ensuite_pct": -0.2,
    "heure_plus_bas_NY": "11:30",
    "garde_jusqu_au_bilan_pct": 0.5,
    "vente_a_objectif_pct": {
     "+3%": 0.5,
     "+5%": 0.5,
     "+8%": 0.5,
     "+12%": 0.5
    },
    "sorties_touchees": [],
    "prix_marche": 736.04,
    "marche_pct": 0.35
   },
   "verdict": "sans enjeu",
   "cause": "Le communiqué de Weight Watchers intégrant Glemway (médicament anti-obésité de Novo approuvé par la FDA) est sorti à 9h01 NY, avant l'ouverture. Le titre a monté sur un volume 3 à 4 fois la normale, alors que LLY (-0,28 %) et le marché étaient en baisse.",
   "certitude": "confirmée",
   "type": "contrat_ou_produit",
   "preuves": [
    {
     "titre": "Weight Watchers Adds Novo Nordisk's Glemway to Clinical Program",
     "date": "2026-12-28T14:01:34Z",
     "url": "https://www.globenewswire.com/news-release/2026/12/28/3427679/0/en/weight-watchers-expands-clinical-offerings-with-access-to-novo-s-newly-fda-approved-glemway.html",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Un communiqué de partenariat commercial publié avant l'ouverture sur un titre non étiré, avec un volume multiplié par 3 dès la première heure pendant que le pair direct (LLY) ne bouge pas.",
   "achat_et_vente": "Acheté à 11h vers 40,35 $, le titre donnait +0,5 % au bilan (plus haut +0,66 %, plus bas -0,2 %), à peine mieux que le marché (+0,35 %). L'essentiel des +2,36 % du jour était fait avant 11h. L'achat aurait été correct mais sans enjeu, avec la sortie prévue sous 39,90 $.",
   "erreur_de_raisonnement": "Le raisonnement de l'analyste était sain : news datée, volume, titre non étiré, sortie définie. L'idée n'a pas été exécutée à cause du mode dégradé, pas d'un désaccord de fond. Le manque à gagner est négligeable.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": 0.5
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.15
    },
    "plus_haut_pct": 0.66,
    "plus_bas_pct": -0.2,
    "vente_a_objectif_pct": {
     "+3%": 0.5,
     "+5%": 0.5,
     "+8%": 0.5,
     "+12%": 0.5
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "MP",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 43.11,
   "variation_jour_pct": 1.2,
   "simulation": {
    "prix_achat_possible": 42.85,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 2.05,
    "heure_plus_haut_NY": "09:30",
    "plus_bas_ensuite_pct": -5.23,
    "heure_plus_bas_NY": "09:30",
    "garde_jusqu_au_bilan_pct": -1.76,
    "vente_a_objectif_pct": {
     "+3%": -1.76,
     "+5%": -1.76,
     "+8%": -1.76,
     "+12%": -1.76
    },
    "sorties_touchees": [],
    "prix_marche": 736.565,
    "marche_pct": 0.28
   },
   "verdict": "bonne abstention",
   "cause": "Gap d'ouverture avec tout le thème terres rares (USAR +13,3 %, UUUU +5,16 %), sans news propre fournie. La hausse du jour (+1,2 %) était faite avant l'ouverture, et le titre a ensuite reflué de 1,76 % en séance.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Un gap d'ouverture au 4e jour d'un thème, après +24 % en 5 séances et sans news propre : le gap est vendu dès la cloche.",
   "achat_et_vente": "Il ne fallait pas acheter à l'ouverture. À 42,85 $, le titre a pu monter de +2,05 % au mieux mais a creusé jusqu'à -5,23 %, pour finir à -1,76 % au bilan, contre +0,28 % pour le marché. Aucun objectif n'a été atteint. La bonne abstention est confirmée.",
   "erreur_de_raisonnement": "L'analyste pensait que le gap plus faible de MP (+3,6 % contre environ +8 % pour USAR et UUUU) laissait du potentiel de rattrapage. C'est le contraire qui s'est produit : MP a rendu son gap pendant que USAR continuait. Dans un thème étiré, un gap plus petit n'est pas une marge de sécurité.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -1.76
    },
    "clotures_moins_marche_pct": {
     "J+0": -2.04
    },
    "plus_haut_pct": 2.05,
    "plus_bas_pct": -5.23,
    "vente_a_objectif_pct": {
     "+3%": -1.76,
     "+5%": -1.76,
     "+8%": -1.76,
     "+12%": -1.76
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "XOM",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 160.995,
   "variation_jour_pct": 0.77,
   "simulation": {
    "prix_achat_possible": 160.965,
    "stop_pct": 7,
    "heure_achat_NY": "12:45",
    "plus_haut_ensuite_pct": 0.3,
    "heure_plus_haut_NY": "15:45",
    "plus_bas_ensuite_pct": -0.02,
    "heure_plus_bas_NY": "12:45",
    "garde_jusqu_au_bilan_pct": 0.26,
    "vente_a_objectif_pct": {
     "+3%": 0.26,
     "+5%": 0.26,
     "+8%": 0.26,
     "+12%": 0.26
    },
    "sorties_touchees": [],
    "prix_marche": 737.185,
    "marche_pct": 0.2
   },
   "verdict": "sans enjeu",
   "cause": "Légère hausse relative (+0,77 % contre SPY -0,18 %) sur volume à peine supérieur à la normale. La news Rovuma LNG porte sur une décision d'investissement visée début 2027 et n'explique pas un mouvement du jour. Une prime géopolitique sur l'énergie est possible, mais aucune news fournie ne l'établit.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant : un mouvement de moins de 1 % sur volume 1,3x, sans catalyseur à court terme, relève du bruit.",
   "achat_et_vente": "Acheté à 12h45 vers 160,97 $, le titre finissait à +0,26 % (plus haut +0,30 %), comme le marché (+0,20 %). Il n'y avait ni gain ni perte à en attendre sur la séance. Ce n'est défendable que comme ligne de diversification peu volatile, pas comme trade sur news.",
   "erreur_de_raisonnement": "La première analyse présentait Rovuma comme une « news propre » motrice. La seconde a corrigé à juste titre : ce n'est pas un catalyseur court terme. La thèse reposait donc sur une prime géopolitique non documentée. L'abstention n'a rien coûté.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": 0.26
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.06
    },
    "plus_haut_pct": 0.3,
    "plus_bas_pct": -0.02,
    "vente_a_objectif_pct": {
     "+3%": 0.26,
     "+5%": 0.26,
     "+8%": 0.26,
     "+12%": 0.26
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "LHX",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 274.9,
   "variation_jour_pct": -0.59,
   "simulation": {
    "prix_achat_possible": 277.13,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 0.0,
    "heure_plus_haut_NY": "09:30",
    "plus_bas_ensuite_pct": -1.58,
    "heure_plus_bas_NY": "15:45",
    "garde_jusqu_au_bilan_pct": -1.39,
    "vente_a_objectif_pct": {
     "+3%": -1.39,
     "+5%": -1.39,
     "+8%": -1.39,
     "+12%": -1.39
    },
    "sorties_touchees": [],
    "prix_marche": 736.565,
    "marche_pct": 0.28
   },
   "verdict": "sans enjeu",
   "cause": "Aucune news fournie dans le dossier. Le titre a ouvert en léger gap haussier (277,13 contre 274,9 la veille), a fait son plus haut à la cloche puis s'est effrité toute la séance : la frappe sur Cuba citée par le desk semblait déjà payée après +5 % en 5 séances.",
   "certitude": "hypothèse",
   "type": "technique",
   "preuves": [],
   "signal_a_reperer": "Un titre déjà au plus haut de 20 séances après +5 % en 5 jours, qui marque son plus haut dès la première minute le jour de la news : la news est déjà dans le cours.",
   "achat_et_vente": "Il ne fallait pas acheter à l'ouverture : plus haut à 09:30, jamais revu, -1,39 % au bilan et aucun objectif touché. Une entrée n'aurait eu de sens qu'après un franchissement du prix d'ouverture en cours de séance, qui n'est jamais venu.",
   "erreur_de_raisonnement": "La thèse (défense + frappe) était cohérente, mais la limite à 283 $ aurait laissé passer l'achat à 277 $ alors que le mouvement était déjà fait. Le garde-fou « gap inférieur à 3 % » ne suffit pas quand la hausse a précédé la news ; l'abstention forcée par le mode dégradé a évité une petite perte.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -1.39
    },
    "clotures_moins_marche_pct": {
     "J+0": -1.67
    },
    "plus_haut_pct": 0.0,
    "plus_bas_pct": -1.58,
    "vente_a_objectif_pct": {
     "+3%": -1.39,
     "+5%": -1.39,
     "+8%": -1.39,
     "+12%": -1.39
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "EHGO",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 5.035,
   "variation_jour_pct": 24.2,
   "simulation": {
    "prix_achat_possible": 5.1,
    "stop_pct": 7,
    "heure_achat_NY": "09:45",
    "plus_haut_ensuite_pct": 5.69,
    "heure_plus_haut_NY": "09:45",
    "plus_bas_ensuite_pct": -25.88,
    "heure_plus_bas_NY": "11:00",
    "garde_jusqu_au_bilan_pct": -7.0,
    "vente_a_objectif_pct": {
     "+3%": -7.0,
     "+5%": -7.0,
     "+8%": -7.0,
     "+12%": -7.0
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%",
     "+12%"
    ],
    "prix_marche": 734.925,
    "marche_pct": 0.5
   },
   "verdict": "bonne abstention",
   "cause": "Aucune news fournie pour expliquer les +24,2 % du jour. L'essentiel de la hausse était fait quand la garde l'a vu vers 09:40, puis le titre a rechuté de près de 26 % sous le prix d'achat possible avant 11:00.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant ; une petite valeur à 5 $ qui s'envole sans news identifiable, vue après la cloche, est un signal d'évitement.",
   "achat_et_vente": "Il ne fallait pas acheter : entrée possible à 5,10 $ à 09:45, plus haut au même moment, puis stop de 7 % touché (résultat -7 %) et creux à -25,88 % à 11:00. Aucun point de vente gagnant réaliste dans la simulation.",
   "erreur_de_raisonnement": "Aucun raisonnement du desk à juger : le titre n'a pas été étudié en réunion. Ne pas courir après une flambée sans cause connue était la bonne conduite.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -16.47
    },
    "clotures_moins_marche_pct": {
     "J+0": -16.97
    },
    "plus_haut_pct": 5.69,
    "plus_bas_pct": -25.88,
    "vente_a_objectif_pct": {
     "+3%": -7.0,
     "+5%": -7.0,
     "+8%": -7.0,
     "+12%": -7.0
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "USAR",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 6.58,
   "variation_jour_pct": 13.3,
   "simulation": {
    "prix_achat_possible": 6.73,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 6.09,
    "heure_plus_haut_NY": "15:15",
    "plus_bas_ensuite_pct": -7.88,
    "heure_plus_bas_NY": "09:30",
    "garde_jusqu_au_bilan_pct": -7.0,
    "vente_a_objectif_pct": {
     "+3%": -7.0,
     "+5%": -7.0,
     "+8%": -7.0,
     "+12%": -7.0
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%",
     "+12%"
    ],
    "prix_marche": 736.565,
    "marche_pct": 0.28
   },
   "verdict": "bonne abstention",
   "cause": "Probable mouvement de secteur terres rares : MP (+1,2 %) et UUUU (+5,16 %) montent aussi, et le desk évoque un titre de presse sur des restrictions de puces vers la Chine. Aucune news n'est fournie au dossier pour l'établir, et une bonne partie de la hausse était faite avant l'ouverture.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "MP, USAR et UUUU qui montent ensemble en pré-ouverture sur un titre Chine/restrictions : thème réel, mais le plus volatil du trio ouvre en gap et se fait secouer à la cloche.",
   "achat_et_vente": "Acheter à la cloche à 6,73 $ était perdant : creux de -7,88 % dès 09:30, stop de 7 % touché, résultat -7 %. Le titre est ensuite remonté jusqu'à +6,09 % à 15:15, donc seule une entrée après la purge d'ouverture pouvait fonctionner.",
   "erreur_de_raisonnement": "Le desk avait bien identifié le thème terres rares, et les analystes n'ont pas proposé USAR : c'était correct au vu de la volatilité d'ouverture. Leçon : sur une petite valeur en gap, attendre la première demi-heure plutôt qu'acheter à la cloche.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": 2.53
    },
    "clotures_moins_marche_pct": {
     "J+0": 2.25
    },
    "plus_haut_pct": 6.09,
    "plus_bas_pct": -7.88,
    "vente_a_objectif_pct": {
     "+3%": -7.0,
     "+5%": -7.0,
     "+8%": -7.0,
     "+12%": -7.0
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "MRNA",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 232.54,
   "variation_jour_pct": -6.46,
   "simulation": {
    "prix_achat_possible": 234.72,
    "stop_pct": 7,
    "heure_achat_NY": "09:45",
    "plus_haut_ensuite_pct": 0.61,
    "heure_plus_haut_NY": "15:45",
    "plus_bas_ensuite_pct": -2.76,
    "heure_plus_bas_NY": "13:00",
    "garde_jusqu_au_bilan_pct": 0.04,
    "vente_a_objectif_pct": {
     "+3%": 0.04,
     "+5%": 0.04,
     "+8%": 0.04,
     "+12%": 0.04
    },
    "sorties_touchees": [],
    "prix_marche": 734.925,
    "marche_pct": 0.5
   },
   "verdict": "sans enjeu",
   "cause": "Aucune news fournie pour expliquer la chute de 6,46 %. La baisse était déjà faite quand la garde a vu le titre vers 09:40 ; il est ensuite resté à peu près plat (+0,04 % au bilan).",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant.",
   "achat_et_vente": "Pas d'achat utile : depuis 234,72 $ à 09:45, le titre oscille entre -2,76 % et +0,61 % et finit à +0,04 %, sans objectif touché. Pas de rebond à jouer sans connaître la cause de la baisse.",
   "erreur_de_raisonnement": "Aucun raisonnement du desk à juger : titre non étudié. Ne pas tenter le rebond d'une chute inexpliquée était sans conséquence et prudent.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": 0.04
    },
    "clotures_moins_marche_pct": {
     "J+0": -0.46
    },
    "plus_haut_pct": 0.61,
    "plus_bas_pct": -2.76,
    "vente_a_objectif_pct": {
     "+3%": 0.04,
     "+5%": 0.04,
     "+8%": 0.04,
     "+12%": 0.04
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "BOOT",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 134.49,
   "variation_jour_pct": 5.62,
   "simulation": {
    "prix_achat_possible": 134.385,
    "stop_pct": 7,
    "heure_achat_NY": "11:00",
    "plus_haut_ensuite_pct": 1.58,
    "heure_plus_haut_NY": "15:15",
    "plus_bas_ensuite_pct": -0.67,
    "heure_plus_bas_NY": "15:45",
    "garde_jusqu_au_bilan_pct": -0.44,
    "vente_a_objectif_pct": {
     "+3%": -0.44,
     "+5%": -0.44,
     "+8%": -0.44,
     "+12%": -0.44
    },
    "sorties_touchees": [],
    "prix_marche": 736.04,
    "marche_pct": 0.35
   },
   "verdict": "sans enjeu",
   "cause": "Aucune news fournie. D'autres valeurs de distribution montent le même jour (ANF +3,85 %, DLTR +4,26 %), ce qui suggère un mouvement de secteur, sans preuve. La hausse de 5,62 % était faite avant 11:00, heure où le desk a vu le titre.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Plusieurs distributeurs (ANF, DLTR, BOOT) en hausse simultanée dès la première heure, à repérer à l'ouverture et non à 11:00.",
   "achat_et_vente": "À 11:00, il était trop tard : depuis 134,39 $, plus haut à +1,58 % seulement, puis -0,44 % au bilan, sans objectif touché. Le gain du jour n'était accessible qu'en début de séance.",
   "erreur_de_raisonnement": "Aucun raisonnement du desk à juger : les analystes ne l'ont pas proposé. C'était justifié, le mouvement étant déjà consommé au moment du signal.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -0.44
    },
    "clotures_moins_marche_pct": {
     "J+0": -0.79
    },
    "plus_haut_pct": 1.58,
    "plus_bas_pct": -0.67,
    "vente_a_objectif_pct": {
     "+3%": -0.44,
     "+5%": -0.44,
     "+8%": -0.44,
     "+12%": -0.44
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "CIFR",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 7.26,
   "variation_jour_pct": 5.58,
   "simulation": {
    "prix_achat_possible": 7.24,
    "stop_pct": 7,
    "heure_achat_NY": "15:30",
    "plus_haut_ensuite_pct": 0.97,
    "heure_plus_haut_NY": "15:45",
    "plus_bas_ensuite_pct": -1.52,
    "heure_plus_bas_NY": "15:30",
    "garde_jusqu_au_bilan_pct": 0.62,
    "vente_a_objectif_pct": {
     "+3%": 0.62,
     "+5%": 0.62,
     "+8%": 0.62,
     "+12%": 0.62
    },
    "sorties_touchees": [],
    "prix_marche": 738.635,
    "marche_pct": -0.0
   },
   "verdict": "sans enjeu",
   "cause": "Aucune news fournie. Le titre monte de 5,58 % alors que les valeurs crypto baissent (COIN -3,54 %, MSTR -3,04 %, BMNR -2,85 %) : la cause lui est donc propre, mais elle reste non identifiée.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant ; la divergence avec COIN et MSTR en séance était le seul indice, sans cause connue.",
   "achat_et_vente": "Vu à 15:25, il ne restait rien à prendre : depuis 7,24 $, +0,97 % au plus haut et +0,62 % au bilan. Pas d'achat de fin de séance sans cause identifiée ; à surveiller le lendemain si une news sort.",
   "erreur_de_raisonnement": "Aucun raisonnement du desk à juger : titre repéré tardivement par la garde, jamais étudié. Sans enjeu.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": 0.62
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.62
    },
    "plus_haut_pct": 0.97,
    "plus_bas_pct": -1.52,
    "vente_a_objectif_pct": {
     "+3%": 0.62,
     "+5%": 0.62,
     "+8%": 0.62,
     "+12%": 0.62
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-28",
   "symbol": "CBRS",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 121.45,
   "variation_jour_pct": -5.52,
   "simulation": {
    "prix_achat_possible": 121.735,
    "stop_pct": 7,
    "heure_achat_NY": "10:15",
    "plus_haut_ensuite_pct": 2.65,
    "heure_plus_haut_NY": "15:45",
    "plus_bas_ensuite_pct": -2.98,
    "heure_plus_bas_NY": "11:00",
    "garde_jusqu_au_bilan_pct": 1.98,
    "vente_a_objectif_pct": {
     "+3%": 1.98,
     "+5%": 1.98,
     "+8%": 1.98,
     "+12%": 1.98
    },
    "sorties_touchees": [],
    "prix_marche": 737.54,
    "marche_pct": 0.15
   },
   "verdict": "sans enjeu",
   "cause": "Aucune news fournie n'explique la baisse de 5,52 % sur la journée. Le SPY est quasi stable (-0,18 %), donc ce n'est pas le marché général ; plusieurs valeurs spéculatives reculent aussi (RGTI, IONQ, ASTS, RKLB, COIN), mais rien ne permet de rattacher CBRS à ce mouvement.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant : la baisse était déjà faite quand la garde a repéré le titre à 10h10 NY, sans news associée.",
   "achat_et_vente": "Un achat à 10h15 NY à 121,735 aurait d'abord reculé de 2,98 % (11h00), sans toucher le stop de 7 %, puis terminé à +1,98 % au bilan après un plus haut à +2,65 % à 15h45. Aucun objectif n'a été atteint, pas même +3 % : c'est un rebond modeste, sans catalyseur identifié, qui ne justifiait pas une position.",
   "erreur_de_raisonnement": "Le titre n'a jamais été étudié en réunion, donc il n'y a pas de raisonnement à corriger. Ne pas acheter une chute inexpliquée était défendable, et le verdict « sans enjeu » le confirme.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": 1.98
    },
    "clotures_moins_marche_pct": {
     "J+0": 1.83
    },
    "plus_haut_pct": 2.65,
    "plus_bas_pct": -2.98,
    "vente_a_objectif_pct": {
     "+3%": 1.98,
     "+5%": 1.98,
     "+8%": 1.98,
     "+12%": 1.98
    },
    "verdict": "sans enjeu"
   }
  }
 ],
 "selection": {
  "reunions_notees": 31,
  "horizons": {
   "1": {
    "reunions": 25,
    "ancienne": -0.8,
    "nouvelle": 5.15,
    "nouvelle_gagne": 11
   },
   "5": {
    "reunions": 11,
    "ancienne": -1.18,
    "nouvelle": -2.61,
    "nouvelle_gagne": 2
   },
   "7": {
    "reunions": 2,
    "ancienne": 0.18,
    "nouvelle": -2.82,
    "nouvelle_gagne": 0
   }
  }
 },
 "dernier_cycle": {
  "id": "2026-12-29_1731",
  "timestamp": "2026-12-29T17:31:02.453770+00:00",
  "president": "claude",
  "risk_level": "equilibre",
  "style": "swing",
  "erreurs": [
   "gestion des positions : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/.",
   "analyse GPT : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/.",
   "risk manager : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/.",
   "vérificateur : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  ],
  "steps": {
   "crypto": {
    "fiches": {
     "BTC/USD": {
      "nom": "Bitcoin",
      "prix": 48099.835,
      "ecart_cotation_pct": 0.02,
      "variation_24h_pct": -1.03,
      "variation_7j_pct": 6.13,
      "depuis_le_plus_haut_24h_pct": -2.11,
      "en_portefeuille": true,
      "pourquoi_ici": [
       "tendance"
      ],
      "rang_tendance": 10,
      "titres_qui_la_citent": [
       "Bitcoin faces $45K downside risk as US Treasury yields climb",
       "Metaplanet invests in Japanese fintech Nudge, plans Bitcoin rewards card",
       "Kazakhstan starts adding locally mined bitcoin to state crypto reserve",
       "Kazakhstan adds mined Bitcoin to crypto reserve, minister says"
      ],
      "avis_sonnet": {
       "note": 2,
       "type": "hausse",
       "resume": "+6,1% en 7 j, -1% en 24 h. Le Kazakhstan ajoute du bitcoin à sa réserve, mais risque de baisse vers 45 000 $ (rendements US, Cuba)."
      }
     },
     "TRUMP/USD": {
      "nom": "Trump",
      "prix": 0.7652924999999999,
      "ecart_cotation_pct": 0.32,
      "variation_24h_pct": 5.66,
      "variation_7j_pct": 8.25,
      "depuis_le_plus_haut_24h_pct": -0.56,
      "pourquoi_ici": [
       "hausse"
      ],
      "titres_qui_la_citent": [
       "Trump names America's most dangerous enemy, and it's the same one early bitcoiners fought"
      ],
      "avis_sonnet": {
       "note": 1,
       "type": "hausse",
       "resume": "+5,7% en 24 h, +8,3% en 7 j. Le titre cité parle du président, pas de la crypto : cause inconnue."
      }
     },
     "FIL/USD": {
      "nom": "Filecoin",
      "prix": 0.43549499999999997,
      "ecart_cotation_pct": 0.28,
      "variation_24h_pct": 5.34,
      "variation_7j_pct": 4.01,
      "depuis_le_plus_haut_24h_pct": -2.31,
      "pourquoi_ici": [
       "hausse"
      ],
      "avis_sonnet": {
       "note": 1,
       "type": "hausse",
       "resume": "+5,3% en 24 h, +4% en 7 j, mouvement propre, aucun titre : cause inconnue."
      }
     },
     "WIF/USD": {
      "nom": "dogwifhat",
      "prix": 0.11227400000000001,
      "ecart_cotation_pct": 0.29,
      "variation_24h_pct": 3.88,
      "variation_7j_pct": 8.07,
      "depuis_le_plus_haut_24h_pct": 0.0,
      "pourquoi_ici": [
       "hausse"
      ],
      "avis_sonnet": {
       "note": 1,
       "type": "hausse",
       "resume": "+3,9% en 24 h, +8,1% en 7 j, au plus haut du jour, aucun titre : cause inconnue."
      }
     },
     "XRP/USD": {
      "nom": "Ripple",
      "prix": 0.749023,
      "ecart_cotation_pct": 0.41,
      "variation_24h_pct": -1.52,
      "variation_7j_pct": 1.41,
      "depuis_le_plus_haut_24h_pct": -3.01,
      "pourquoi_ici": [
       "tendance"
      ],
      "rang_tendance": 13,
      "avis_sonnet": {
       "note": 1,
       "type": "rien",
       "resume": "En tendance (rang 13), mais -1,5% en 24 h, +1,4% en 7 j, pas de titre : cause inconnue."
      }
     }
    },
    "achetables": [
     "BTC/USD",
     "TRUMP/USD",
     "FIL/USD",
     "WIF/USD",
     "XRP/USD"
    ],
    "news": [
     {
      "titre": "Bitcoin faces $45K downside risk as US Treasury yields climb",
      "source": "Cointelegraph",
      "date": "2026-12-29T16:52:31+00:00"
     },
     {
      "titre": "Zcash unveils 'Hinoki' upgrade to further protect private payments from quantum computers",
      "source": "CoinDesk",
      "date": "2026-12-29T15:36:05+00:00"
     },
     {
      "titre": "Stablecoins are changing Wall Street’s thinking on blockchains: Kraken co-CEO",
      "source": "Cointelegraph",
      "date": "2026-12-29T15:00:00+00:00"
     },
     {
      "titre": "Metaplanet invests in Japanese fintech Nudge, plans Bitcoin rewards card",
      "source": "Cointelegraph",
      "date": "2026-12-29T13:46:45+00:00"
     },
     {
      "titre": "Kazakhstan starts adding locally mined bitcoin to state crypto reserve",
      "source": "CoinDesk",
      "date": "2026-12-29T12:58:52+00:00"
     },
     {
      "titre": "South Korea’s FTC backs plan to let crypto exchanges hire market makers",
      "source": "Cointelegraph",
      "date": "2026-12-29T12:51:46+00:00"
     },
     {
      "titre": "Kazakhstan adds mined Bitcoin to crypto reserve, minister says",
      "source": "Cointelegraph",
      "date": "2026-12-29T12:11:54+00:00"
     },
     {
      "titre": "USDT's share of the crypto market hits a record streak and that's a bad sign for bitcoin",
      "source": "CoinDesk",
      "date": "2026-12-29T11:15:28+00:00"
     },
     {
      "titre": "Bitcoin capital outflows hit ‘record’ pace as realized cap falls 6.6%",
      "source": "Cointelegraph",
      "date": "2026-12-29T11:00:20+00:00"
     },
     {
      "titre": "Crypto’s biggest market winners and losers of 2026",
      "source": "Cointelegraph",
      "date": "2026-12-29T11:00:00+00:00"
     },
     {
      "titre": "Putin signs law requiring crypto exchanges to withhold investor taxes",
      "source": "Cointelegraph",
      "date": "2026-12-29T10:35:56+00:00"
     },
     {
      "titre": "Lido plans January governance vote for post-quantum staking transition",
      "source": "Cointelegraph",
      "date": "2026-12-29T09:42:18+00:00"
     }
    ],
    "presélection": {
     "TRUMP/USD": [
      "hausse"
     ],
     "FIL/USD": [
      "hausse"
     ],
     "LDO/USD": [
      "hausse"
     ],
     "WIF/USD": [
      "hausse"
     ],
     "XRP/USD": [
      "tendance"
     ],
     "BTC/USD": [
      "tendance"
     ],
     "ONDO/USD": [
      "tendance"
     ]
    },
    "tri_sonnet": {
     "TRUMP/USD": {
      "note": 1,
      "type": "hausse",
      "resume": "+5,7% en 24 h, +8,3% en 7 j. Le titre cité parle du président, pas de la crypto : cause inconnue."
     },
     "FIL/USD": {
      "note": 1,
      "type": "hausse",
      "resume": "+5,3% en 24 h, +4% en 7 j, mouvement propre, aucun titre : cause inconnue."
     },
     "LDO/USD": {
      "note": 0,
      "type": "rien",
      "resume": "Hausse (+12% en 7 j), mais faille d'un prestataire de Lido qui réduit les rendements de staking. Vote post-quantique en janvier."
     },
     "WIF/USD": {
      "note": 1,
      "type": "hausse",
      "resume": "+3,9% en 24 h, +8,1% en 7 j, au plus haut du jour, aucun titre : cause inconnue."
     },
     "XRP/USD": {
      "note": 1,
      "type": "rien",
      "resume": "En tendance (rang 13), mais -1,5% en 24 h, +1,4% en 7 j, pas de titre : cause inconnue."
     },
     "BTC/USD": {
      "note": 2,
      "type": "hausse",
      "resume": "+6,1% en 7 j, -1% en 24 h. Le Kazakhstan ajoute du bitcoin à sa réserve, mais risque de baisse vers 45 000 $ (rendements US, Cuba)."
     },
     "ONDO/USD": {
      "note": 1,
      "type": "rien",
      "resume": "En tendance (rang 6), mais +0,5% en 24 h, -0,8% en 7 j, aucun titre : cause inconnue."
     }
    }
   },
   "recherche": {
    "resume": "S&P 500 en baisse de 0.38 % aujourd'hui. Plus forte hausse des titres suivis : IONQ (+9.98 %). Plus forte baisse : APO (-1.11 %). 14 actualité(s) collectée(s).",
    "snapshots": {
     "SOBO": {
      "prix": 36.85,
      "variation_jour_pct": 0.88,
      "variation_depuis_ouverture_pct": 0.27,
      "volume": 23519,
      "plus_haut": 36.9,
      "plus_bas": 36.62
     },
     "IONQ": {
      "prix": 32.5,
      "variation_jour_pct": 9.98,
      "variation_depuis_ouverture_pct": 1.85,
      "volume": 777847,
      "plus_haut": 34.44,
      "plus_bas": 31.91
     },
     "CMBT": {
      "prix": 21.625,
      "variation_jour_pct": 3.77,
      "variation_depuis_ouverture_pct": 2.63,
      "volume": 94317,
      "plus_haut": 21.65,
      "plus_bas": 21
     },
     "SCHW": {
      "prix": 94.94,
      "variation_jour_pct": -0.26,
      "variation_depuis_ouverture_pct": -0.57,
      "volume": 53212,
      "plus_haut": 95.72,
      "plus_bas": 94.94
     },
     "BANF": {
      "prix": 98.46,
      "variation_jour_pct": 0.48,
      "variation_depuis_ouverture_pct": -1.08,
      "volume": 2309,
      "plus_haut": 100,
      "plus_bas": 98.29
     },
     "BAM": {
      "prix": 52.18,
      "variation_jour_pct": -0.42,
      "variation_depuis_ouverture_pct": -0.23,
      "volume": 28806,
      "plus_haut": 52.36,
      "plus_bas": 51.99
     },
     "USAR": {
      "prix": 7.135,
      "variation_jour_pct": 3.41,
      "variation_depuis_ouverture_pct": 0.85,
      "volume": 1686759,
      "plus_haut": 7.85,
      "plus_bas": 7.04
     },
     "AVAH": {
      "prix": 13.34,
      "variation_jour_pct": 0.23,
      "variation_depuis_ouverture_pct": -4.65,
      "volume": 272799,
      "plus_haut": 14.13,
      "plus_bas": 13.28
     },
     "MP": {
      "prix": 42.68,
      "variation_jour_pct": 1.39,
      "variation_depuis_ouverture_pct": 0.14,
      "volume": 563651,
      "plus_haut": 44.7,
      "plus_bas": 42.39
     },
     "TENB": {
      "prix": 59.02,
      "variation_jour_pct": 1.81,
      "variation_depuis_ouverture_pct": 1.06,
      "volume": 80064,
      "plus_haut": 59.59,
      "plus_bas": 58.07
     },
     "ALM": {
      "prix": 9.66,
      "variation_jour_pct": 3.21,
      "variation_depuis_ouverture_pct": 2.17,
      "volume": 199623,
      "plus_haut": 9.86,
      "plus_bas": 9.44
     },
     "RPD": {
      "prix": 22.41,
      "variation_jour_pct": 4.11,
      "variation_depuis_ouverture_pct": 3.41,
      "volume": 57975,
      "plus_haut": 22.83,
      "plus_bas": 21.51
     },
     "BWIN": {
      "prix": 32.3,
      "variation_jour_pct": 0.03,
      "variation_depuis_ouverture_pct": -0.06,
      "volume": 94861,
      "plus_haut": 32.32,
      "plus_bas": 32.3
     },
     "OTF": {
      "prix": 8.81,
      "variation_jour_pct": 0.74,
      "variation_depuis_ouverture_pct": 0.92,
      "volume": 172296,
      "plus_haut": 8.815,
      "plus_bas": 8.695
     },
     "RIVN": {
      "prix": 12.845,
      "variation_jour_pct": 1.14,
      "variation_depuis_ouverture_pct": 0.75,
      "volume": 397252,
      "plus_haut": 13,
      "plus_bas": 12.64
     },
     "PSX": {
      "prix": 260.515,
      "variation_jour_pct": 2.58,
      "variation_depuis_ouverture_pct": 2.04,
      "volume": 69727,
      "plus_haut": 260.52,
      "plus_bas": 254.84
     },
     "ECO": {
      "prix": 95.41,
      "variation_jour_pct": 3.95,
      "variation_depuis_ouverture_pct": 2.56,
      "volume": 7499,
      "plus_haut": 95.41,
      "plus_bas": 93.03
     },
     "UTI": {
      "prix": 28.04,
      "variation_jour_pct": 3.83,
      "variation_depuis_ouverture_pct": -2.18,
      "volume": 83982,
      "plus_haut": 28.88,
      "plus_bas": 27.555
     },
     "YOU": {
      "prix": 59.485,
      "variation_jour_pct": 2.38,
      "variation_depuis_ouverture_pct": -4.67,
      "volume": 106618,
      "plus_haut": 62.43,
      "plus_bas": 59.22
     },
     "MRNA": {
      "prix": 250.69,
      "variation_jour_pct": 6.76,
      "variation_depuis_ouverture_pct": 6.54,
      "volume": 95121,
      "plus_haut": 252.28,
      "plus_bas": 234.16
     },
     "SBLK": {
      "prix": 29.6,
      "variation_jour_pct": 2.92,
      "variation_depuis_ouverture_pct": 2.65,
      "volume": 25657,
      "plus_haut": 29.605,
      "plus_bas": 28.825
     },
     "APO": {
      "prix": 116.69,
      "variation_jour_pct": -1.11,
      "variation_depuis_ouverture_pct": -0.73,
      "volume": 29272,
      "plus_haut": 117.55,
      "plus_bas": 116.44
     },
     "RUN": {
      "prix": 8.725,
      "variation_jour_pct": 4.8,
      "variation_depuis_ouverture_pct": 5.25,
      "volume": 270420,
      "plus_haut": 8.775,
      "plus_bas": 8.29
     },
     "KODK": {
      "prix": 10.96,
      "variation_jour_pct": 0.92,
      "variation_depuis_ouverture_pct": -2.66,
      "volume": 52859,
      "plus_haut": 11.41,
      "plus_bas": 10.91
     }
    },
    "news": [
     {
      "symbol": "APO",
      "titre": "Apollo Global Management Chief Economist Releases Forecast on U.S. AI Infrastructure Growth",
      "source": "fiscal.ai",
      "date": "2026-12-29T11:31:53Z",
      "url": "https://www.moomoo.com/news/post/1008719729/can-the-ai-infrastructure-boom-in-the-united-states-sustain"
     },
     {
      "symbol": "APO",
      "titre": "Apollo Funds to Acquire Minority Stake in KAEFER",
      "source": "fiscal.ai",
      "date": "2026-12-28T22:31:39Z",
      "url": "https://news.europawire.eu/kaefer-shareholder-family-to-regain-majority-control-as-altor-and-sms-group-agree-to-sell-their-stake/2026/12/28/13/32/04/197692/"
     },
     {
      "symbol": "APO",
      "titre": "Apollo Global Management Subsidiary Finalizes $51.3 Billion GPU Leasing Agreement with SpaceX",
      "source": "fiscal.ai",
      "date": "2026-12-28T21:31:46Z",
      "url": "https://www.moomoo.com/hant/news/post/1008674049"
     },
     {
      "symbol": "IONQ",
      "titre": "IonQ, Inc. to Join S&P MidCap 400",
      "source": "fiscal.ai",
      "date": "2026-12-28T23:02:14Z",
      "url": "https://www.prnewswire.com/news-releases/flex-set-to-join-sp-500-ionq-to-join-sp-midcap-400-others-to-join-sp-smallcap-600-302975560.html"
     },
     {
      "symbol": "USAR",
      "titre": "Analyst Maintains Buy Rating and $10 Price Target for USA Rare Earth",
      "source": "fiscal.ai",
      "date": "2026-12-29T14:32:08Z",
      "url": "https://www.moomoo.com/news/post/1008748771/ccorf-maintains-usa-rare-earth-usarus-with-buy-rating-maintains"
     },
     {
      "symbol": "UTI",
      "titre": "Analysts Update Ratings and Price Targets for Universal Technical Institute, Inc.",
      "source": "fiscal.ai",
      "date": "2026-12-29T14:02:27Z",
      "url": "https://www.futunn.com/hk/options/UTI270115P12500-US/news"
     },
     {
      "symbol": "PSX",
      "titre": "Phillips 66 Awarded Strategic Petroleum Reserve Oil Loan",
      "source": "fiscal.ai",
      "date": "2026-12-29T03:01:44Z",
      "url": "https://energynow.com/2026/04/us-loans-8-5-million-barrels-of-spr-oil-in-second-batch-since-iran-war/"
     },
     {
      "symbol": "AVAH",
      "titre": "Aveanna Healthcare Holdings Inc. to Join S&P SmallCap 600",
      "source": "fiscal.ai",
      "date": "2026-12-28T23:02:21Z",
      "url": "https://www.marketscreener.com/news/aveanna-healthcare-set-to-join-s-p-smallcap-600-ce7959d8d989f226"
     },
     {
      "symbol": "BANF",
      "titre": "BancFirst Corporation Increases Share Repurchase Authorization",
      "source": "fiscal.ai",
      "date": "2026-12-28T23:02:23Z",
      "url": "https://www.marketscreener.com/news/bancfirst-raises-existing-repurchase-authorization-to-1-million-shares-ce7959dbd080ff27"
     },
     {
      "symbol": "RIVN",
      "titre": "Volkswagen to Utilize Rivian Software Architecture for Upcoming ID.Up EV",
      "source": "fiscal.ai",
      "date": "2026-12-29T14:32:35Z",
      "url": "https://www.marketscreener.com/news/volkswagen-to-debut-id-up-ev-in-europe-in-2027-ce7959d8da88f425"
     },
     {
      "symbol": "RIVN",
      "titre": "Rivian Commercial Van Outfitted as Ice Cream Truck",
      "source": "fiscal.ai",
      "date": "2026-12-29T12:31:48Z",
      "url": "https://cleantechnica.com/2026/12/29/electric-float-rose-bowl-parade-evs-lcftra/"
     },
     {
      "symbol": "RIVN",
      "titre": "Rivian Automotive Surpassed in 2027 Consumer Reports Owner Satisfaction Survey",
      "source": "fiscal.ai",
      "date": "2026-12-28T23:01:37Z",
      "url": "https://www.moomoo.com/hant/news/post/1008676762"
     },
     {
      "symbol": "BAM",
      "titre": "National Grid Sells US Onshore Renewables Business to Brookfield",
      "source": "fiscal.ai",
      "date": "2026-12-29T13:02:10Z",
      "url": "https://esgnews.com/carbon-news-brief-december-29-2026/"
     },
     {
      "symbol": "SCHW",
      "titre": "Charles Schwab Plans Expansion of Banking Services to Business Accounts",
      "source": "fiscal.ai",
      "date": "2026-12-29T01:01:35Z",
      "url": "https://www.moomoo.com/news/post/1008676425/10-people-to-watch-in-wealth-management-in-2027-barronscom"
     }
    ],
    "placements_refuges": {
     "GLD": {
      "prix": 325.52,
      "variation_jour_pct": -1.07,
      "variation_depuis_ouverture_pct": -1.0,
      "volume": 72799,
      "plus_haut": 328.815,
      "plus_bas": 325.37
     },
     "IEF": {
      "prix": 90.555,
      "variation_jour_pct": -0.17,
      "variation_depuis_ouverture_pct": 0.01,
      "volume": 162528,
      "plus_haut": 90.585,
      "plus_bas": 90.49
     },
     "SGOV": {
      "prix": 100.39,
      "variation_jour_pct": 0.01,
      "variation_depuis_ouverture_pct": 0.0,
      "volume": 116335,
      "plus_haut": 100.39,
      "plus_bas": 100.385
     },
     "SPY": {
      "prix": 735.85,
      "variation_jour_pct": -0.38,
      "variation_depuis_ouverture_pct": -0.24,
      "volume": 207695,
      "plus_haut": 738.63,
      "plus_bas": 735.71
     }
    }
   },
   "selection": {
    "fiches": {
     "APO": {
      "societe": "Apollo Global Management, Inc.",
      "famille": "Finance",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 0,
      "variation_5_seances_pct": 0.57,
      "variation_20_seances_pct": -5.12,
      "volume_relatif": 0.65,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": -0.37,
      "mouvement_5_seances_en_atr": 0.08,
      "ecart_au_plus_haut_20_seances_pct": -8.48,
      "deja_beaucoup_monte": false,
      "news_importante": "Une filiale finalise un contrat de location de GPU de 51,3 Md$ avec SpaceX."
     },
     "CMBT": {
      "societe": "CMB.TECH NV",
      "famille": "Énergie & Matériaux",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 81,
      "variation_5_seances_pct": 7.55,
      "variation_20_seances_pct": 21.2,
      "volume_relatif": 4.46,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 1.14,
      "mouvement_5_seances_en_atr": 1.02,
      "ecart_au_plus_haut_20_seances_pct": 3.38,
      "deja_beaucoup_monte": false
     },
     "YOU": {
      "societe": "Clear Secure, Inc.",
      "famille": "Tech & Médias",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 54,
      "variation_5_seances_pct": 4.1,
      "variation_20_seances_pct": 6.77,
      "volume_relatif": 6.2,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.41,
      "mouvement_5_seances_en_atr": 0.32,
      "ecart_au_plus_haut_20_seances_pct": 1.31,
      "deja_beaucoup_monte": false
     },
     "IONQ": {
      "societe": "IonQ, Inc.",
      "famille": "Tech & Médias",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 61,
      "variation_5_seances_pct": -9.92,
      "variation_20_seances_pct": 30.7,
      "volume_relatif": 8.98,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 1.18,
      "mouvement_5_seances_en_atr": -0.62,
      "ecart_au_plus_haut_20_seances_pct": -14.55,
      "deja_beaucoup_monte": false,
      "news_importante": "IonQ rejoint le S&P MidCap 400, ce qui devrait attirer des flux indiciels."
     },
     "USAR": {
      "societe": "USA Rare Earth, Inc. Class A Common Stock",
      "famille": "Énergie & Matériaux",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 79,
      "variation_5_seances_pct": 40.77,
      "variation_20_seances_pct": 9.17,
      "volume_relatif": 15.07,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.56,
      "mouvement_5_seances_en_atr": 1.25,
      "ecart_au_plus_haut_20_seances_pct": -13.15,
      "deja_beaucoup_monte": false
     },
     "UTI": {
      "societe": "Universal Technical Institute, Inc.",
      "famille": "Consommation",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 65,
      "variation_5_seances_pct": 7.44,
      "variation_20_seances_pct": 46.76,
      "volume_relatif": 4.88,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.68,
      "mouvement_5_seances_en_atr": 0.55,
      "ecart_au_plus_haut_20_seances_pct": 1.76,
      "deja_beaucoup_monte": false
     },
     "PSX": {
      "societe": "PHILLIPS 66",
      "famille": "Énergie & Matériaux",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 49,
      "variation_5_seances_pct": 4.54,
      "variation_20_seances_pct": 7.34,
      "volume_relatif": 1.12,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.89,
      "mouvement_5_seances_en_atr": 0.76,
      "ecart_au_plus_haut_20_seances_pct": 1.18,
      "deja_beaucoup_monte": false,
      "news_importante": "Phillips 66 obtient un prêt de pétrole de la réserve stratégique."
     },
     "ECO": {
      "societe": "Okeanis Eco Tankers Corp.",
      "famille": "Énergie & Matériaux",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 74,
      "variation_5_seances_pct": 12.67,
      "variation_20_seances_pct": 16.78,
      "volume_relatif": 3.91,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.77,
      "mouvement_5_seances_en_atr": 1.26,
      "ecart_au_plus_haut_20_seances_pct": 3.01,
      "deja_beaucoup_monte": false
     },
     "BWIN": {
      "societe": "The Baldwin Insurance Group, Inc. Class A Common Stock",
      "famille": "inconnue",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 42,
      "variation_5_seances_pct": 0.02,
      "variation_20_seances_pct": -0.08,
      "volume_relatif": 3.48,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.17,
      "mouvement_5_seances_en_atr": 0.01,
      "ecart_au_plus_haut_20_seances_pct": -0.26,
      "deja_beaucoup_monte": false
     },
     "AVAH": {
      "societe": "Aveanna Healthcare Holdings Inc. Common Stock",
      "famille": "Santé",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 43,
      "variation_5_seances_pct": 1.17,
      "variation_20_seances_pct": 10.19,
      "volume_relatif": 9.41,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.12,
      "mouvement_5_seances_en_atr": 0.15,
      "ecart_au_plus_haut_20_seances_pct": -2.87,
      "deja_beaucoup_monte": false,
      "news_importante": "Aveanna rejoint le S&P SmallCap 600, ce qui devrait attirer des flux indiciels."
     },
     "MP": {
      "societe": "MP Materials Corp.",
      "famille": "Énergie & Matériaux",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 73,
      "variation_5_seances_pct": 20.65,
      "variation_20_seances_pct": 20.72,
      "volume_relatif": 6.64,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.34,
      "mouvement_5_seances_en_atr": 1.0,
      "ecart_au_plus_haut_20_seances_pct": -4.76,
      "deja_beaucoup_monte": false
     },
     "ALM": {
      "societe": "Almonty Industries Inc. Common Shares",
      "famille": "Énergie & Matériaux",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 70,
      "variation_5_seances_pct": 17.71,
      "variation_20_seances_pct": 33.11,
      "volume_relatif": 3.19,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.62,
      "mouvement_5_seances_en_atr": 0.99,
      "ecart_au_plus_haut_20_seances_pct": -1.11,
      "deja_beaucoup_monte": false
     },
     "BANF": {
      "societe": "BancFirst Corporation Common Stock",
      "famille": "Finance",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 32,
      "variation_5_seances_pct": -0.22,
      "variation_20_seances_pct": -19.09,
      "volume_relatif": 2.12,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.17,
      "mouvement_5_seances_en_atr": -0.03,
      "ecart_au_plus_haut_20_seances_pct": -19.78,
      "deja_beaucoup_monte": false,
      "news_importante": "BancFirst augmente son autorisation de rachat d'actions."
     },
     "SBLK": {
      "societe": "Star Bulk Carriers Corp. Common Shares",
      "famille": "Industrie & Transport",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 73,
      "variation_5_seances_pct": 5.2,
      "variation_20_seances_pct": 5.62,
      "volume_relatif": 2.69,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 1.06,
      "mouvement_5_seances_en_atr": 0.94,
      "ecart_au_plus_haut_20_seances_pct": 1.86,
      "deja_beaucoup_monte": false
     },
     "KODK": {
      "societe": "EASTMAN KODAK COMPANY",
      "famille": "inconnue",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 43,
      "variation_5_seances_pct": 8.24,
      "variation_20_seances_pct": 33.98,
      "volume_relatif": 2.59,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.22,
      "mouvement_5_seances_en_atr": 0.45,
      "ecart_au_plus_haut_20_seances_pct": -3.58,
      "deja_beaucoup_monte": false
     },
     "RIVN": {
      "societe": "Rivian Automotive, Inc. Class A Common Stock",
      "famille": "Industrie & Transport",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 24,
      "variation_5_seances_pct": -7.25,
      "variation_20_seances_pct": 5.54,
      "volume_relatif": 2.04,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.2,
      "mouvement_5_seances_en_atr": -0.63,
      "ecart_au_plus_haut_20_seances_pct": -7.88,
      "deja_beaucoup_monte": false,
      "news_importante": "Volkswagen utilisera l'architecture logicielle de Rivian pour sa future ID.Up."
     },
     "RUN": {
      "societe": "Sunrun Inc. Common Stock",
      "famille": "Industrie & Transport",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 67,
      "variation_5_seances_pct": 6.32,
      "variation_20_seances_pct": 24.32,
      "volume_relatif": 3.15,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.83,
      "mouvement_5_seances_en_atr": 0.55,
      "ecart_au_plus_haut_20_seances_pct": 3.65,
      "deja_beaucoup_monte": false
     },
     "TENB": {
      "societe": "Tenable Holdings, Inc. Common Stock",
      "famille": "inconnue",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 43,
      "variation_5_seances_pct": 6.11,
      "variation_20_seances_pct": 25.06,
      "volume_relatif": 2.56,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.36,
      "mouvement_5_seances_en_atr": 0.51,
      "ecart_au_plus_haut_20_seances_pct": 0.54,
      "deja_beaucoup_monte": false
     },
     "BAM": {
      "societe": "Brookfield Asset Management Ltd.",
      "famille": "Finance",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 6,
      "variation_5_seances_pct": 2.21,
      "variation_20_seances_pct": -2.58,
      "volume_relatif": 0.82,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": -0.18,
      "mouvement_5_seances_en_atr": 0.4,
      "ecart_au_plus_haut_20_seances_pct": -6.65,
      "deja_beaucoup_monte": false,
      "news_importante": "Brookfield acquiert l'activité d'énergies renouvelables terrestres américaines de National Grid."
     },
     "MRNA": {
      "societe": "Moderna, Inc. Common Stock",
      "famille": "Tech & Médias",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 64,
      "variation_5_seances_pct": 2.49,
      "variation_20_seances_pct": 10.12,
      "volume_relatif": 2.86,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.88,
      "mouvement_5_seances_en_atr": 0.14,
      "ecart_au_plus_haut_20_seances_pct": -10.88,
      "deja_beaucoup_monte": false
     },
     "SOBO": {
      "societe": "South Bow Corporation",
      "famille": "inconnue",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 43,
      "variation_5_seances_pct": 1.99,
      "variation_20_seances_pct": 9.79,
      "volume_relatif": 2.51,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.44,
      "mouvement_5_seances_en_atr": 0.4,
      "ecart_au_plus_haut_20_seances_pct": 0.35,
      "deja_beaucoup_monte": false
     },
     "SCHW": {
      "societe": "The Charles Schwab Corporation",
      "famille": "Finance",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 3,
      "variation_5_seances_pct": 0.98,
      "variation_20_seances_pct": 0.96,
      "volume_relatif": 0.61,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": -0.12,
      "mouvement_5_seances_en_atr": 0.2,
      "ecart_au_plus_haut_20_seances_pct": -1.22,
      "deja_beaucoup_monte": false,
      "news_importante": "Schwab prévoit d'étendre ses services bancaires aux comptes d'entreprises."
     },
     "OTF": {
      "societe": "Blue Owl Technology Finance Corp.",
      "famille": "Finance",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 58,
      "variation_5_seances_pct": 2.03,
      "variation_20_seances_pct": -5.94,
      "volume_relatif": 4.3,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.28,
      "mouvement_5_seances_en_atr": 0.39,
      "ecart_au_plus_haut_20_seances_pct": -5.94,
      "deja_beaucoup_monte": false
     },
     "RPD": {
      "societe": "Rapid7, Inc. Common Stock",
      "famille": "inconnue",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 46,
      "variation_5_seances_pct": 8.53,
      "variation_20_seances_pct": 31.17,
      "volume_relatif": 2.5,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.54,
      "mouvement_5_seances_en_atr": 0.49,
      "ecart_au_plus_haut_20_seances_pct": 2.0,
      "deja_beaucoup_monte": false
     }
    },
    "actions_examinees": 1907,
    "finalistes": 234,
    "retenues": 24
   },
   "analyse_claude": {
    "these": "Le marché est légèrement négatif (SPY -0,38 %). La force relative se concentre sur l'énergie et le transport maritime de pétrole : ECO, CMBT et SBLK montent ensemble sur des volumes 2,7 à 4,5 fois la normale, PSX touche son plus haut de 20 séances, et le contexte de prêts de la réserve stratégique (SPR) indique un marché pétrolier tendu. Ailleurs, la plupart des bonnes nouvelles sont mal reçues ou déjà intégrées dans les cours : IONQ et AVAH (entrées en indice) refluent depuis leur plus haut, APO baisse malgré le contrat SpaceX, UTI et YOU s'effritent depuis l'ouverture. Les statistiques du desk montrent que l'avance se joue sur une à trois séances : je déploie l'excédent de SGOV sur trois thèses distinctes avec une sortie rapide, et je coupe le BTC acheté sans raison solide.",
    "propositions": [
     {
      "action": "acheter",
      "symbol": "ECO",
      "poids_pct": 10.0,
      "raison": "Pétroliers en cassure (+3 % au-dessus du plus haut de 20 séances, volume 3,9x), au plus haut du jour, confirmés par CMBT et SBLK qui montent ensemble dans un marché en repli : mouvement de secteur repéré tôt dans la séance. Limite 96,50 $, stop 7 %, prise de profit partielle à +5 %, sortie par défaut à J+1-J+3.",
      "horizon_jours": 3,
      "confiance": 6,
      "categorie": "suiveur_sectoriel"
     },
     {
      "action": "acheter",
      "symbol": "PSX",
      "poids_pct": 10.0,
      "raison": "Le raffineur monte depuis l'ouverture (+2 %) jusqu'à un nouveau plus haut de 20 séances, avec une news SPR datée du jour, dans un contexte d'offre pétrolière tendue. Le titre est peu volatil, donc moins exposé à la purge d'ouverture. Limite 262 $, stop 7 %.",
      "horizon_jours": 4,
      "confiance": 6,
      "categorie": "momentum_news"
     },
     {
      "action": "acheter",
      "symbol": "ALM",
      "poids_pct": 10.0,
      "raison": "Le tungstène a une cause identifiée (usine de Sangdong en production) et le titre progresse depuis l'ouverture (+2,2 %), à 1 % de son plus haut de 20 séances avec un volume 3,2x. À l'inverse, USAR rend ses gains depuis son plus haut et MP est plat, d'où le choix du titre le plus solide du thème. Limite 9,85 $, stop 7 %, vente de la moitié à +5 % (leçon du 22/12).",
      "horizon_jours": 3,
      "confiance": 6,
      "categorie": "cassure_volume"
     },
     {
      "action": "vendre",
      "symbol": "SGOV",
      "poids_pct": 0.0,
      "raison": "Vente totale (environ 2 510 $) pour financer les trois achats, en vendant SGOV en premier comme le prévoit le mandat. Les autres refuges (SPY, IEF, GLD) restent en place.",
      "horizon_jours": 0,
      "confiance": 7,
      "categorie": "autre"
     },
     {
      "action": "vendre",
      "symbol": "IEF",
      "poids_pct": 10.0,
      "raison": "Réduction d'environ 14 % à 10 % (vente de 5 parts) : les rendements américains montent, ce qui pèse sur la duration, et la vente garde le cash au-dessus de 15 % après les achats.",
      "horizon_jours": 0,
      "confiance": 6,
      "categorie": "autre"
     },
     {
      "action": "vendre",
      "symbol": "BTC/USD",
      "poids_pct": 0.0,
      "raison": "Achat du 25/12 fait près du sommet sans catalyseur propre (erreur déjà documentée), position à -4,4 %. Les news du jour sont défavorables : risque de baisse vers 45 000 $, sorties de capitaux record, part de l'USDT en hausse. Rien ne justifie de porter la position un week-end de plus sans surveillance.",
      "horizon_jours": 0,
      "confiance": 6,
      "categorie": "autre"
     },
     {
      "action": "garder",
      "symbol": "SPY",
      "poids_pct": 29.0,
      "raison": "Refuge actions en gain de +4,6 %, avec une tendance de fond toujours porteuse. Le repli du jour est mineur.",
      "horizon_jours": 7,
      "confiance": 6,
      "categorie": "autre"
     },
     {
      "action": "garder",
      "symbol": "GLD",
      "poids_pct": 9.5,
      "raison": "Diversification géopolitique (contexte pétrole et Iran). La perte de -1,4 % reste loin du filet à 308,72 $.",
      "horizon_jours": 7,
      "confiance": 5,
      "categorie": "autre"
     }
    ],
    "previsions": {
     "APO": {
      "hausse_demain": 50,
      "hausse_7_seances": 55,
      "plus5_avant_stop": 35
     },
     "CMBT": {
      "hausse_demain": 55,
      "hausse_7_seances": 56,
      "plus5_avant_stop": 50
     },
     "YOU": {
      "hausse_demain": 45,
      "hausse_7_seances": 50,
      "plus5_avant_stop": 40
     },
     "IONQ": {
      "hausse_demain": 42,
      "hausse_7_seances": 42,
      "plus5_avant_stop": 48
     },
     "USAR": {
      "hausse_demain": 45,
      "hausse_7_seances": 45,
      "plus5_avant_stop": 52
     },
     "UTI": {
      "hausse_demain": 45,
      "hausse_7_seances": 50,
      "plus5_avant_stop": 42
     },
     "PSX": {
      "hausse_demain": 54,
      "hausse_7_seances": 58,
      "plus5_avant_stop": 38
     },
     "ECO": {
      "hausse_demain": 55,
      "hausse_7_seances": 57,
      "plus5_avant_stop": 52
     },
     "BWIN": {
      "hausse_demain": 50,
      "hausse_7_seances": 52,
      "plus5_avant_stop": 5
     },
     "AVAH": {
      "hausse_demain": 47,
      "hausse_7_seances": 52,
      "plus5_avant_stop": 35
     },
     "MP": {
      "hausse_demain": 48,
      "hausse_7_seances": 50,
      "plus5_avant_stop": 50
     },
     "ALM": {
      "hausse_demain": 53,
      "hausse_7_seances": 55,
      "plus5_avant_stop": 55
     },
     "BANF": {
      "hausse_demain": 50,
      "hausse_7_seances": 52,
      "plus5_avant_stop": 25
     },
     "SBLK": {
      "hausse_demain": 54,
      "hausse_7_seances": 55,
      "plus5_avant_stop": 45
     },
     "KODK": {
      "hausse_demain": 47,
      "hausse_7_seances": 48,
      "plus5_avant_stop": 40
     },
     "RIVN": {
      "hausse_demain": 50,
      "hausse_7_seances": 50,
      "plus5_avant_stop": 42
     },
     "RUN": {
      "hausse_demain": 50,
      "hausse_7_seances": 50,
      "plus5_avant_stop": 48
     },
     "TENB": {
      "hausse_demain": 52,
      "hausse_7_seances": 55,
      "plus5_avant_stop": 40
     },
     "BAM": {
      "hausse_demain": 50,
      "hausse_7_seances": 55,
      "plus5_avant_stop": 30
     },
     "MRNA": {
      "hausse_demain": 47,
      "hausse_7_seances": 48,
      "plus5_avant_stop": 45
     },
     "SOBO": {
      "hausse_demain": 52,
      "hausse_7_seances": 55,
      "plus5_avant_stop": 15
     },
     "SCHW": {
      "hausse_demain": 52,
      "hausse_7_seances": 57,
      "plus5_avant_stop": 25
     },
     "OTF": {
      "hausse_demain": 50,
      "hausse_7_seances": 52,
      "plus5_avant_stop": 15
     },
     "RPD": {
      "hausse_demain": 50,
      "hausse_7_seances": 50,
      "plus5_avant_stop": 45
     }
    }
   },
   "decision_commune": {
    "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Le marché est légèrement négatif (SPY -0,38 %). La force relative se concentre sur l'énergie et le transport maritime de pétrole : ECO, CMBT et SBLK montent ensemble sur des volumes 2,7 à 4,5 fois la normale, PSX touche son plus haut de 20 séances, et le contexte de prêts de la réserve stratégique (SPR) indique un marché pétrolier tendu. Ailleurs, la plupart des bonnes nouvelles sont mal reçues ou déjà intégrées dans les cours : IONQ et AVAH (entrées en indice) refluent depuis leur plus haut, APO baisse malgré le contrat SpaceX, UTI et YOU s'effritent depuis l'ouverture. Les statistiques du desk montrent que l'avance se joue sur une à trois séances : je déploie l'excédent de SGOV sur trois thèses distinctes avec une sortie rapide, et je coupe le BTC acheté sans raison solide.",
    "ordres": [
     {
      "action": "vendre",
      "symbol": "SGOV",
      "poids_pct": 0.0,
      "raison": "Vente totale (environ 2 510 $) pour financer les trois achats, en vendant SGOV en premier comme le prévoit le mandat. Les autres refuges (SPY, IEF, GLD) restent en place.",
      "horizon_jours": 0,
      "confiance": 7,
      "categorie": "autre"
     },
     {
      "action": "vendre",
      "symbol": "IEF",
      "poids_pct": 10.0,
      "raison": "Réduction d'environ 14 % à 10 % (vente de 5 parts) : les rendements américains montent, ce qui pèse sur la duration, et la vente garde le cash au-dessus de 15 % après les achats.",
      "horizon_jours": 0,
      "confiance": 6,
      "categorie": "autre"
     },
     {
      "action": "vendre",
      "symbol": "BTC/USD",
      "poids_pct": 0.0,
      "raison": "Achat du 25/12 fait près du sommet sans catalyseur propre (erreur déjà documentée), position à -4,4 %. Les news du jour sont défavorables : risque de baisse vers 45 000 $, sorties de capitaux record, part de l'USDT en hausse. Rien ne justifie de porter la position un week-end de plus sans surveillance.",
      "horizon_jours": 0,
      "confiance": 6,
      "categorie": "autre"
     }
    ]
   },
   "risk_manager": {
    "par": null,
    "verdict": "Risk manager indisponible — par prudence, aucun ordre n'est approuvé et aucune prolongation n'est accordée ce cycle.",
    "approuves": [],
    "prolongations_accordees": [],
    "rejetes": [
     {
      "ordre": {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "raison": "Vente totale (environ 2 510 $) pour financer les trois achats, en vendant SGOV en premier comme le prévoit le mandat. Les autres refuges (SPY, IEF, GLD) restent en place.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "autre"
      },
      "raison": "risk manager indisponible"
     },
     {
      "ordre": {
       "action": "vendre",
       "symbol": "IEF",
       "poids_pct": 10.0,
       "raison": "Réduction d'environ 14 % à 10 % (vente de 5 parts) : les rendements américains montent, ce qui pèse sur la duration, et la vente garde le cash au-dessus de 15 % après les achats.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      },
      "raison": "risk manager indisponible"
     },
     {
      "ordre": {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "Achat du 25/12 fait près du sommet sans catalyseur propre (erreur déjà documentée), position à -4,4 %. Les news du jour sont défavorables : risque de baisse vers 45 000 $, sorties de capitaux record, part de l'USDT en hausse. Rien ne justifie de porter la position un week-end de plus sans surveillance.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      },
      "raison": "risk manager indisponible"
     }
    ]
   },
   "verification": {
    "par": null,
    "ok": false,
    "problemes": [
     "vérificateur indisponible — exécution bloquée par prudence"
    ],
    "commentaire": ""
   },
   "execution": []
  },
  "modeles": {
   "claude": "claude-opus-5-5",
   "gpt": "gpt-6.2-sol"
  },
  "univers": [
   "APO",
   "CMBT",
   "YOU",
   "IONQ",
   "USAR",
   "UTI",
   "PSX",
   "ECO",
   "BWIN",
   "AVAH",
   "MP",
   "ALM",
   "BANF",
   "SBLK",
   "KODK",
   "RIVN",
   "RUN",
   "TENB",
   "BAM",
   "MRNA",
   "SOBO",
   "SCHW",
   "OTF",
   "RPD",
   "BTC/USD",
   "TRUMP/USD",
   "FIL/USD",
   "WIF/USD",
   "XRP/USD"
  ],
  "compte": {
   "cash": 2090.23,
   "equity": 10257.97
  },
  "mode_degrade": "Claude seul (l'autre IA est indisponible) — achats suspendus, ventes permises"
 }
};
