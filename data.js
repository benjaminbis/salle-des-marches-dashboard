window.TRADING_DATA = {
 "genere_le": "2027-01-01T14:25:23.156727+00:00",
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
 "equity": 10206.8,
 "cash": 2090.23,
 "positions": [
  {
   "symbol": "BTC/USD",
   "qty": 0.006018135,
   "prix_entree": 50340.2,
   "prix_actuel": 49329.5,
   "valeur": 296.87159,
   "pl_usd": -6.08253,
   "pl_pct": -2.01,
   "ouverte_le": "2026-12-25T12:01:37.459423+00:00",
   "prolongations": 0,
   "echeance_jours": 7
  },
  {
   "symbol": "GLD",
   "qty": 3.0,
   "prix_entree": 329.953333,
   "prix_actuel": 326.88,
   "valeur": 980.64,
   "pl_usd": -9.219999,
   "pl_pct": -0.93,
   "ouverte_le": "2026-12-16T17:22:44.561939+00:00",
   "prolongations": 0
  },
  {
   "symbol": "IEF",
   "qty": 16.0,
   "prix_entree": 90.75625,
   "prix_actuel": 89.62,
   "valeur": 1433.92,
   "pl_usd": -18.18,
   "pl_pct": -1.25,
   "ouverte_le": "2026-12-21T18:10:49.341520+00:00",
   "prolongations": 0
  },
  {
   "symbol": "SGOV",
   "qty": 25.0,
   "prix_entree": 100.3068,
   "prix_actuel": 100.46,
   "valeur": 2511.5,
   "pl_usd": 3.83,
   "pl_pct": 0.15,
   "ouverte_le": "2026-12-18T17:46:18.309121+00:00",
   "prolongations": 0
  },
  {
   "symbol": "SPY",
   "qty": 4.0,
   "prix_entree": 703.4775,
   "prix_actuel": 723.41,
   "valeur": 2893.64,
   "pl_usd": 79.73,
   "pl_pct": 2.83,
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
  },
  {
   "t": "2026-12-29T20:17:40.970730+00:00",
   "portefeuille": 10255.24,
   "benchmark": 10679.12
  },
  {
   "t": "2026-12-29T20:26:10.609921+00:00",
   "portefeuille": 10255.04,
   "benchmark": 10678.4,
   "note": "garde"
  },
  {
   "t": "2026-12-29T20:40:53.810004+00:00",
   "portefeuille": 10254.52,
   "benchmark": 10679.41,
   "note": "garde"
  },
  {
   "t": "2026-12-29T20:56:01.557420+00:00",
   "portefeuille": 10253.58,
   "benchmark": 10678.54,
   "note": "garde"
  },
  {
   "t": "2026-12-29T21:33:26.850234+00:00",
   "portefeuille": 10253.76,
   "benchmark": 10678.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T21:40:46.676835+00:00",
   "portefeuille": 10254.07,
   "benchmark": 10678.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T21:47:29.182019+00:00",
   "portefeuille": 10254.27,
   "benchmark": 10678.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T21:55:41.361046+00:00",
   "portefeuille": 10254.53,
   "benchmark": 10678.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T22:10:47.883682+00:00",
   "portefeuille": 10254.49,
   "benchmark": 10678.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T22:25:37.511404+00:00",
   "portefeuille": 10255.35,
   "benchmark": 10678.54
  },
  {
   "t": "2026-12-29T22:40:33.290012+00:00",
   "portefeuille": 10253.84,
   "benchmark": 10678.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T22:46:13.217476+00:00",
   "portefeuille": 10253.6,
   "benchmark": 10678.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-29T22:55:27.145944+00:00",
   "portefeuille": 10253.79,
   "benchmark": 10678.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T06:00:49.871460+00:00",
   "portefeuille": 10271.12,
   "benchmark": 10678.54
  },
  {
   "t": "2026-12-30T08:00:41.860311+00:00",
   "portefeuille": 10265.1,
   "benchmark": 10678.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T10:00:45.753884+00:00",
   "portefeuille": 10262.04,
   "benchmark": 10678.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T12:00:39.865929+00:00",
   "portefeuille": 10258.5,
   "benchmark": 10678.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T13:55:09.136400+00:00",
   "portefeuille": 10261.14,
   "benchmark": 10678.54,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T14:10:34.500200+00:00",
   "portefeuille": 10266.61,
   "benchmark": 10677.24
  },
  {
   "t": "2026-12-30T14:25:26.999001+00:00",
   "portefeuille": 10263.22,
   "benchmark": 10677.24,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T14:25:59.138445+00:00",
   "portefeuille": 10262.97,
   "benchmark": 10677.24,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T14:40:36.336160+00:00",
   "portefeuille": 10262.3,
   "benchmark": 10679.77,
   "note": "garde"
  },
  {
   "t": "2026-12-30T14:55:45.717245+00:00",
   "portefeuille": 10266.63,
   "benchmark": 10682.17,
   "note": "garde"
  },
  {
   "t": "2026-12-30T15:10:49.560003+00:00",
   "portefeuille": 10263.71,
   "benchmark": 10675.5,
   "note": "garde"
  },
  {
   "t": "2026-12-30T15:25:44.978505+00:00",
   "portefeuille": 10261.91,
   "benchmark": 10674.33,
   "note": "garde"
  },
  {
   "t": "2026-12-30T15:40:49.711018+00:00",
   "portefeuille": 10250.17,
   "benchmark": 10643.0,
   "note": "garde"
  },
  {
   "t": "2026-12-30T15:55:52.253925+00:00",
   "portefeuille": 10248.21,
   "benchmark": 10639.38,
   "note": "garde"
  },
  {
   "t": "2026-12-30T16:10:45.455833+00:00",
   "portefeuille": 10243.85,
   "benchmark": 10627.12,
   "note": "garde"
  },
  {
   "t": "2026-12-30T16:25:52.723663+00:00",
   "portefeuille": 10238.3,
   "benchmark": 10618.06,
   "note": "garde"
  },
  {
   "t": "2026-12-30T16:40:38.055695+00:00",
   "portefeuille": 10238.64,
   "benchmark": 10614.28,
   "note": "garde"
  },
  {
   "t": "2026-12-30T16:55:46.249107+00:00",
   "portefeuille": 10237.19,
   "benchmark": 10614.07,
   "note": "garde"
  },
  {
   "t": "2026-12-30T17:10:41.757455+00:00",
   "portefeuille": 10235.67,
   "benchmark": 10610.66,
   "note": "garde"
  },
  {
   "t": "2026-12-30T17:25:42.360504+00:00",
   "portefeuille": 10234.46,
   "benchmark": 10613.41,
   "note": "garde"
  },
  {
   "t": "2026-12-30T17:31:12.377062+00:00",
   "portefeuille": 10233.75,
   "benchmark": 10608.48
  },
  {
   "t": "2026-12-30T17:40:41.753768+00:00",
   "portefeuille": 10231.98,
   "benchmark": 10604.13,
   "note": "garde"
  },
  {
   "t": "2026-12-30T17:55:44.306245+00:00",
   "portefeuille": 10226.53,
   "benchmark": 10590.93,
   "note": "garde"
  },
  {
   "t": "2026-12-30T18:10:55.748699+00:00",
   "portefeuille": 10226.65,
   "benchmark": 10588.18,
   "note": "garde"
  },
  {
   "t": "2026-12-30T18:25:48.773142+00:00",
   "portefeuille": 10226.1,
   "benchmark": 10584.55,
   "note": "garde"
  },
  {
   "t": "2026-12-30T18:40:42.608043+00:00",
   "portefeuille": 10228.3,
   "benchmark": 10588.76,
   "note": "garde"
  },
  {
   "t": "2026-12-30T18:55:51.063820+00:00",
   "portefeuille": 10223.7,
   "benchmark": 10572.0,
   "note": "garde"
  },
  {
   "t": "2026-12-30T19:10:44.736238+00:00",
   "portefeuille": 10224.49,
   "benchmark": 10570.91,
   "note": "garde"
  },
  {
   "t": "2026-12-30T19:25:50.334511+00:00",
   "portefeuille": 10219.58,
   "benchmark": 10551.91,
   "note": "garde"
  },
  {
   "t": "2026-12-30T19:40:42.786876+00:00",
   "portefeuille": 10216.67,
   "benchmark": 10548.43,
   "note": "garde"
  },
  {
   "t": "2026-12-30T19:55:44.615474+00:00",
   "portefeuille": 10220.18,
   "benchmark": 10563.81,
   "note": "garde"
  },
  {
   "t": "2026-12-30T20:10:48.176551+00:00",
   "portefeuille": 10217.9,
   "benchmark": 10555.39,
   "note": "garde"
  },
  {
   "t": "2026-12-30T20:16:46.561565+00:00",
   "portefeuille": 10224.44,
   "benchmark": 10572.51
  },
  {
   "t": "2026-12-30T20:25:39.047497+00:00",
   "portefeuille": 10225.09,
   "benchmark": 10575.7,
   "note": "garde"
  },
  {
   "t": "2026-12-30T20:40:44.219505+00:00",
   "portefeuille": 10229.42,
   "benchmark": 10587.67,
   "note": "garde"
  },
  {
   "t": "2026-12-30T20:53:53.511633+00:00",
   "portefeuille": 10228.69,
   "benchmark": 10594.27,
   "note": "garde"
  },
  {
   "t": "2026-12-30T21:40:36.283070+00:00",
   "portefeuille": 10228.78,
   "benchmark": 10594.27,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T21:55:29.962435+00:00",
   "portefeuille": 10229.1,
   "benchmark": 10594.27,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T22:10:36.966046+00:00",
   "portefeuille": 10230.74,
   "benchmark": 10594.27,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T22:25:32.367318+00:00",
   "portefeuille": 10235.37,
   "benchmark": 10594.27,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T22:40:31.391739+00:00",
   "portefeuille": 10235.43,
   "benchmark": 10594.27,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T22:51:05.930154+00:00",
   "portefeuille": 10234.75,
   "benchmark": 10594.27,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-30T22:55:36.019257+00:00",
   "portefeuille": 10233.88,
   "benchmark": 10594.27,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-31T06:00:43.069537+00:00",
   "portefeuille": 10251.33,
   "benchmark": 10594.27
  },
  {
   "t": "2026-12-31T08:00:43.619001+00:00",
   "portefeuille": 10245.53,
   "benchmark": 10594.27,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-31T10:00:38.431187+00:00",
   "portefeuille": 10241.44,
   "benchmark": 10594.27,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-31T12:00:46.874060+00:00",
   "portefeuille": 10236.72,
   "benchmark": 10594.27,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-31T14:09:16.845343+00:00",
   "portefeuille": 10246.34,
   "benchmark": 10556.7
  },
  {
   "t": "2026-12-31T14:13:46.988148+00:00",
   "portefeuille": 10246.63,
   "benchmark": 10556.7
  },
  {
   "t": "2026-12-31T14:25:28.871463+00:00",
   "portefeuille": 10243.38,
   "benchmark": 10556.7,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-31T14:40:41.759805+00:00",
   "portefeuille": 10233.69,
   "benchmark": 10525.51,
   "note": "garde"
  },
  {
   "t": "2026-12-31T14:55:45.506236+00:00",
   "portefeuille": 10228.29,
   "benchmark": 10522.76,
   "note": "garde"
  },
  {
   "t": "2026-12-31T15:10:11.670648+00:00",
   "portefeuille": 10236.75,
   "benchmark": 10540.89,
   "note": "garde"
  },
  {
   "t": "2026-12-31T15:25:18.029051+00:00",
   "portefeuille": 10226.62,
   "benchmark": 10514.06,
   "note": "garde"
  },
  {
   "t": "2026-12-31T15:40:10.932377+00:00",
   "portefeuille": 10217.22,
   "benchmark": 10492.73,
   "note": "garde"
  },
  {
   "t": "2026-12-31T15:55:25.065416+00:00",
   "portefeuille": 10214.02,
   "benchmark": 10492.44,
   "note": "garde"
  },
  {
   "t": "2026-12-31T16:10:24.286916+00:00",
   "portefeuille": 10207.39,
   "benchmark": 10480.11,
   "note": "garde"
  },
  {
   "t": "2026-12-31T16:25:39.699154+00:00",
   "portefeuille": 10203.79,
   "benchmark": 10467.28,
   "note": "garde"
  },
  {
   "t": "2026-12-31T16:40:31.740128+00:00",
   "portefeuille": 10202.05,
   "benchmark": 10463.07,
   "note": "garde"
  },
  {
   "t": "2026-12-31T16:55:43.656163+00:00",
   "portefeuille": 10199.87,
   "benchmark": 10455.89,
   "note": "garde"
  },
  {
   "t": "2026-12-31T17:10:39.732661+00:00",
   "portefeuille": 10200.9,
   "benchmark": 10456.47,
   "note": "garde"
  },
  {
   "t": "2026-12-31T17:25:46.497323+00:00",
   "portefeuille": 10200.02,
   "benchmark": 10456.76,
   "note": "garde"
  },
  {
   "t": "2026-12-31T17:31:18.709696+00:00",
   "portefeuille": 10195.83,
   "benchmark": 10444.87
  },
  {
   "t": "2026-12-31T17:40:39.695327+00:00",
   "portefeuille": 10193.84,
   "benchmark": 10437.18,
   "note": "garde"
  },
  {
   "t": "2026-12-31T17:55:41.915411+00:00",
   "portefeuille": 10192.08,
   "benchmark": 10435.44,
   "note": "garde"
  },
  {
   "t": "2026-12-31T18:10:41.460139+00:00",
   "portefeuille": 10195.78,
   "benchmark": 10442.26,
   "note": "garde"
  },
  {
   "t": "2026-12-31T18:25:36.986582+00:00",
   "portefeuille": 10196.74,
   "benchmark": 10447.19,
   "note": "garde"
  },
  {
   "t": "2026-12-31T18:40:37.142244+00:00",
   "portefeuille": 10200.94,
   "benchmark": 10462.56,
   "note": "garde"
  },
  {
   "t": "2026-12-31T18:55:35.815365+00:00",
   "portefeuille": 10199.53,
   "benchmark": 10457.92,
   "note": "garde"
  },
  {
   "t": "2026-12-31T19:10:42.704824+00:00",
   "portefeuille": 10201.68,
   "benchmark": 10464.81,
   "note": "garde"
  },
  {
   "t": "2026-12-31T19:25:46.702290+00:00",
   "portefeuille": 10200.14,
   "benchmark": 10461.26,
   "note": "garde"
  },
  {
   "t": "2026-12-31T19:40:37.134672+00:00",
   "portefeuille": 10198.6,
   "benchmark": 10454.59,
   "note": "garde"
  },
  {
   "t": "2026-12-31T19:55:35.383696+00:00",
   "portefeuille": 10202.99,
   "benchmark": 10471.41,
   "note": "garde"
  },
  {
   "t": "2026-12-31T20:10:41.557110+00:00",
   "portefeuille": 10204.0,
   "benchmark": 10475.91,
   "note": "garde"
  },
  {
   "t": "2026-12-31T20:19:36.802402+00:00",
   "portefeuille": 10208.1,
   "benchmark": 10488.45
  },
  {
   "t": "2026-12-31T20:25:40.092985+00:00",
   "portefeuille": 10208.53,
   "benchmark": 10490.05,
   "note": "garde"
  },
  {
   "t": "2026-12-31T20:39:42.404355+00:00",
   "portefeuille": 10207.05,
   "benchmark": 10489.11,
   "note": "garde"
  },
  {
   "t": "2026-12-31T20:50:27.653061+00:00",
   "portefeuille": 10200.31,
   "benchmark": 10467.93,
   "note": "garde"
  },
  {
   "t": "2026-12-31T21:25:26.097432+00:00",
   "portefeuille": 10204.04,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-31T21:40:26.638027+00:00",
   "portefeuille": 10204.36,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-31T21:55:28.400291+00:00",
   "portefeuille": 10205.93,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-31T22:10:29.740773+00:00",
   "portefeuille": 10204.47,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-31T22:25:24.112309+00:00",
   "portefeuille": 10206.56,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-31T22:40:25.876741+00:00",
   "portefeuille": 10209.12,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-31T22:44:34.353658+00:00",
   "portefeuille": 10208.8,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2026-12-31T22:55:23.193170+00:00",
   "portefeuille": 10209.47,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2027-01-01T06:00:42.653949+00:00",
   "portefeuille": 10205.37,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2027-01-01T08:00:40.708091+00:00",
   "portefeuille": 10207.09,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2027-01-01T10:00:40.264856+00:00",
   "portefeuille": 10207.92,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2027-01-01T12:00:40.897377+00:00",
   "portefeuille": 10207.36,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2027-01-01T14:10:39.923732+00:00",
   "portefeuille": 10207.0,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
  },
  {
   "t": "2027-01-01T14:25:23.149506+00:00",
   "portefeuille": 10206.8,
   "benchmark": 10467.93,
   "note": "garde crypto hors séance"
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
  },
  {
   "id": "2026-12-29_2017",
   "t": "2026-12-29T20:17:40.970730+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 3,
   "equity": 10255.24
  },
  {
   "id": "2026-12-29_2225",
   "t": "2026-12-29T22:25:37.511404+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10255.35
  },
  {
   "id": "2026-12-30_0600",
   "t": "2026-12-30T06:00:49.871460+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10271.12
  },
  {
   "id": "2026-12-30_1410",
   "t": "2026-12-30T14:10:34.500200+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 4,
   "equity": 10266.61
  },
  {
   "id": "2026-12-30_1731",
   "t": "2026-12-30T17:31:12.377062+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 3,
   "equity": 10233.75
  },
  {
   "id": "2026-12-30_2016",
   "t": "2026-12-30T20:16:46.561565+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 4,
   "equity": 10224.44
  },
  {
   "id": "2026-12-31_0600",
   "t": "2026-12-31T06:00:43.069537+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 0,
   "n_erreurs": 0,
   "equity": 10251.33
  },
  {
   "id": "2026-12-31_1409",
   "t": "2026-12-31T14:09:16.845343+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 0,
   "n_erreurs": 4,
   "equity": 10246.34
  },
  {
   "id": "2026-12-31_1413",
   "t": "2026-12-31T14:13:46.988148+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 3,
   "equity": 10246.63
  },
  {
   "id": "2026-12-31_1731",
   "t": "2026-12-31T17:31:18.709696+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 2,
   "n_erreurs": 4,
   "equity": 10195.83
  },
  {
   "id": "2026-12-31_2019",
   "t": "2026-12-31T20:19:36.802402+00:00",
   "president": "claude",
   "n_executes": 0,
   "n_rejetes": 1,
   "n_erreurs": 3,
   "equity": 10208.1
  }
 ],
 "incidents": [
  {
   "t": "2026-12-31T14:13:46.988148+00:00",
   "cycle": "2026-12-31_1413",
   "detail": "analyse GPT : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-31T14:13:46.988148+00:00",
   "cycle": "2026-12-31_1413",
   "detail": "risk manager : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-31T14:13:46.988148+00:00",
   "cycle": "2026-12-31_1413",
   "detail": "vérificateur : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-31T17:31:18.709696+00:00",
   "cycle": "2026-12-31_1731",
   "detail": "gestion des positions : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-31T17:31:18.709696+00:00",
   "cycle": "2026-12-31_1731",
   "detail": "analyse GPT : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-31T17:31:18.709696+00:00",
   "cycle": "2026-12-31_1731",
   "detail": "risk manager : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-31T17:31:18.709696+00:00",
   "cycle": "2026-12-31_1731",
   "detail": "vérificateur : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-31T20:19:36.802402+00:00",
   "cycle": "2026-12-31_2019",
   "detail": "analyse GPT : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-31T20:19:36.802402+00:00",
   "cycle": "2026-12-31_2019",
   "detail": "risk manager : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  },
  {
   "t": "2026-12-31T20:19:36.802402+00:00",
   "cycle": "2026-12-31_2019",
   "detail": "vérificateur : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  }
 ],
 "lecons": [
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
    "cas": 85,
    "jours": 6,
    "effet_moyen_pct": 1.72,
    "incertitude_pct": 0.31
   },
   "cas_notes": 106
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
    "cas": 4,
    "jours": 3,
    "effet_moyen_pct": -0.72,
    "incertitude_pct": 8.28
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
    "cas": 5,
    "jours": 2,
    "effet_moyen_pct": -0.6,
    "incertitude_pct": 0.39
   },
   "cas_notes": 8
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
    "cas": 16,
    "jours": 4,
    "effet_moyen_pct": 1.31,
    "incertitude_pct": 3.94
   },
   "cas_notes": 24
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
   "cas_notes": 1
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
    "cas": 3,
    "jours": 1,
    "effet_moyen_pct": 1.58,
    "incertitude_pct": null
   },
   "cas_notes": 4
  }
 ],
 "statistiques": {
  "vu, jamais proposé": {
   "cas": 459,
   "jours": 10,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -0.73,
   "gain_moyen_moins_marche_J+3_pct": -1.66,
   "gain_moyen_moins_marche_J+7_pct": -3.52,
   "gain_moyen_vente_a_5_frais_deduits_pct": 0.54
  },
  "déjà monté de 8 % ou plus quand on l'a vu": {
   "cas": 40,
   "jours": 10,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -1.4,
   "gain_moyen_moins_marche_J+3_pct": -3.99,
   "gain_moyen_moins_marche_J+7_pct": -6.15,
   "gain_moyen_vente_a_5_frais_deduits_pct": 1.05
  },
  "déjà monté de 8 % ou plus quand on l'a vu, sans news de moins de 24 h": {
   "cas": 27,
   "jours": 10,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -0.25,
   "gain_moyen_moins_marche_J+3_pct": -2.28,
   "gain_moyen_moins_marche_J+7_pct": -3.66,
   "gain_moyen_vente_a_5_frais_deduits_pct": 1.96
  },
  "déjà monté de 3 à 8 % quand on l'a vu": {
   "cas": 126,
   "jours": 10,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -0.56,
   "gain_moyen_moins_marche_J+3_pct": -1.35,
   "gain_moyen_moins_marche_J+7_pct": -2.32,
   "gain_moyen_vente_a_5_frais_deduits_pct": 0.62
  },
  "déjà monté de 3 à 8 % quand on l'a vu, avec news de moins de 24 h": {
   "cas": 42,
   "jours": 9,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": 0.45,
   "gain_moyen_moins_marche_J+3_pct": -0.56,
   "gain_moyen_moins_marche_J+7_pct": -2.49,
   "gain_moyen_vente_a_5_frais_deduits_pct": 1.81
  },
  "déjà monté de 3 à 8 % quand on l'a vu, sans news de moins de 24 h": {
   "cas": 84,
   "jours": 10,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -1.06,
   "gain_moyen_moins_marche_J+3_pct": -1.82,
   "gain_moyen_moins_marche_J+7_pct": -2.2,
   "gain_moyen_vente_a_5_frais_deduits_pct": -0.26
  },
  "calme quand on l'a vu": {
   "cas": 336,
   "jours": 10,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -0.77,
   "gain_moyen_moins_marche_J+3_pct": -1.34,
   "gain_moyen_moins_marche_J+7_pct": -3.37,
   "gain_moyen_vente_a_5_frais_deduits_pct": 0.46
  },
  "calme quand on l'a vu, sans news de moins de 24 h": {
   "cas": 190,
   "jours": 10,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -0.73,
   "gain_moyen_moins_marche_J+3_pct": -1.44,
   "gain_moyen_moins_marche_J+7_pct": -4.46,
   "gain_moyen_vente_a_5_frais_deduits_pct": -0.08
  },
  "proposé puis refusé": {
   "cas": 40,
   "jours": 10,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -1.02,
   "gain_moyen_moins_marche_J+3_pct": -0.77,
   "gain_moyen_moins_marche_J+7_pct": -3.79,
   "gain_moyen_vente_a_5_frais_deduits_pct": 1.3
  },
  "acheté": {
   "cas": 8,
   "jours": 4,
   "niveau_de_preuve": "exploratoire",
   "gain_moyen_moins_marche_J+1_pct": -1.63,
   "gain_moyen_moins_marche_J+3_pct": -0.76,
   "gain_moyen_moins_marche_J+7_pct": -1.89,
   "gain_moyen_vente_a_5_frais_deduits_pct": 0.66
  },
  "calme quand on l'a vu, avec news de moins de 24 h": {
   "cas": 146,
   "jours": 10,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -0.83,
   "gain_moyen_moins_marche_J+3_pct": -1.22,
   "gain_moyen_moins_marche_J+7_pct": -2.2,
   "gain_moyen_vente_a_5_frais_deduits_pct": 1.04
  },
  "déjà monté de 8 % ou plus quand on l'a vu, avec news de moins de 24 h": {
   "cas": 13,
   "jours": 5,
   "niveau_de_preuve": "exploratoire",
   "gain_moyen_moins_marche_J+1_pct": -3.79,
   "gain_moyen_moins_marche_J+3_pct": -7.29,
   "gain_moyen_moins_marche_J+7_pct": -10.68,
   "gain_moyen_vente_a_5_frais_deduits_pct": -0.6
  },
  "déjà baissé de 3 % ou plus quand on l'a vu": {
   "cas": 5,
   "jours": 4,
   "niveau_de_preuve": "exploratoire",
   "gain_moyen_moins_marche_J+1_pct": -0.26,
   "gain_moyen_moins_marche_J+3_pct": -0.66,
   "gain_moyen_moins_marche_J+7_pct": -8.33,
   "gain_moyen_vente_a_5_frais_deduits_pct": -0.84
  },
  "déjà baissé de 3 % ou plus quand on l'a vu, avec news de moins de 24 h": {
   "cas": 5,
   "jours": 4,
   "niveau_de_preuve": "exploratoire",
   "gain_moyen_moins_marche_J+1_pct": -0.26,
   "gain_moyen_moins_marche_J+3_pct": -0.66,
   "gain_moyen_moins_marche_J+7_pct": -8.33,
   "gain_moyen_vente_a_5_frais_deduits_pct": -0.84
  },
  "détecté par la garde entre deux réunions": {
   "cas": 139,
   "jours": 10,
   "niveau_de_preuve": "préliminaire",
   "gain_moyen_moins_marche_J+1_pct": -2.21,
   "gain_moyen_moins_marche_J+3_pct": -3.74,
   "gain_moyen_moins_marche_J+7_pct": -6.05,
   "gain_moyen_vente_a_5_frais_deduits_pct": 0.88
  }
 },
 "calibration": {
  "hausse_demain": {
   "arrive_en_realite_pct": 49,
   "brier_si_on_annoncait_toujours_cette_moyenne": 0.25,
   "claude": {
    "previsions": 531,
    "brier": 0.252,
    "annonce_moyenne_pct": 51
   },
   "gpt": {
    "previsions": 207,
    "brier": 0.25,
    "annonce_moyenne_pct": 52
   },
   "temoin": {
    "previsions": 531,
    "brier": 0.251,
    "annonce_moyenne_pct": 50
   },
   "effet_de_la_memoire": {
    "cas_compares": 531,
    "brier_avec_memoire": 0.252,
    "brier_sans_memoire": 0.251
   },
   "niveau_de_preuve": "préliminaire"
  },
  "hausse_7_seances": {
   "arrive_en_realite_pct": 47,
   "brier_si_on_annoncait_toujours_cette_moyenne": 0.249,
   "claude": {
    "previsions": 232,
    "brier": 0.252,
    "annonce_moyenne_pct": 52
   },
   "gpt": {
    "previsions": 207,
    "brier": 0.252,
    "annonce_moyenne_pct": 53
   },
   "temoin": {
    "previsions": 232,
    "brier": 0.25,
    "annonce_moyenne_pct": 52
   },
   "effet_de_la_memoire": {
    "cas_compares": 232,
    "brier_avec_memoire": 0.252,
    "brier_sans_memoire": 0.25
   },
   "niveau_de_preuve": "exploratoire"
  },
  "plus5_avant_stop": {
   "arrive_en_realite_pct": 47,
   "brier_si_on_annoncait_toujours_cette_moyenne": 0.249,
   "claude": {
    "previsions": 232,
    "brier": 0.247,
    "annonce_moyenne_pct": 37
   },
   "gpt": {
    "previsions": 207,
    "brier": 0.242,
    "annonce_moyenne_pct": 44
   },
   "temoin": {
    "previsions": 232,
    "brier": 0.244,
    "annonce_moyenne_pct": 37
   },
   "effet_de_la_memoire": {
    "cas_compares": 232,
    "brier_avec_memoire": 0.247,
    "brier_sans_memoire": 0.244
   },
   "niveau_de_preuve": "exploratoire"
  }
 },
 "carnet_crypto": {
  "depuis": "2026-12-16",
  "tout_le_marche": {
   "cas": 95,
   "mesures": 65,
   "moyenne_j1_pct": 2.1,
   "moyenne_j3_pct": 5.0,
   "moyenne_j7_pct": -1.9,
   "gagnants_j3_pct": 38,
   "stop_touche_pct": 60,
   "resultat_moyen_3j_avec_stop_pct": 7.6
  },
  "hors_alpaca": {
   "cas": 94,
   "mesures": 64,
   "moyenne_j1_pct": 2.3,
   "moyenne_j3_pct": 5.1,
   "moyenne_j7_pct": -1.9,
   "gagnants_j3_pct": 39,
   "stop_touche_pct": 61,
   "resultat_moyen_3j_avec_stop_pct": 7.8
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
    "id": "ritual",
    "symbol": "RITUAL",
    "nom": "Ritual",
    "prix": 0.03159143,
    "variation_24h_pct": 24.6,
    "rang": 340,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T17:31:18.709696+00:00"
   },
   {
    "id": "turbo",
    "symbol": "TURBO",
    "nom": "Turbo",
    "prix": 0.00053878,
    "variation_24h_pct": 20.4,
    "rang": 447,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T14:13:46.988148+00:00"
   },
   {
    "id": "instadapp",
    "symbol": "FLUID",
    "nom": "Fluid",
    "prix": 1.32,
    "variation_24h_pct": 20.8,
    "rang": 212,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T14:13:46.988148+00:00"
   },
   {
    "id": "mina-protocol",
    "symbol": "MINA",
    "nom": "Mina Protocol",
    "prix": 0.04552261,
    "variation_24h_pct": 25.7,
    "rang": 340,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T14:09:16.845343+00:00"
   },
   {
    "id": "comedian",
    "symbol": "BAN",
    "nom": "Comedian",
    "prix": 0.09526,
    "variation_24h_pct": 21.3,
    "rang": 243,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T06:00:43.069537+00:00"
   },
   {
    "id": "jelly-my-jelly",
    "symbol": "JELLYJELLY",
    "nom": "Jelly-My-Jelly",
    "prix": 0.03298932,
    "variation_24h_pct": 23.2,
    "rang": 490,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T06:00:43.069537+00:00"
   },
   {
    "id": "magma-finance",
    "symbol": "MAGMA",
    "nom": "Magma Finance",
    "prix": 4.9,
    "variation_24h_pct": 26.5,
    "rang": 68,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T06:00:43.069537+00:00"
   },
   {
    "id": "acurast",
    "symbol": "ACU",
    "nom": "Acurast",
    "prix": 0.106397,
    "variation_24h_pct": 27.4,
    "rang": 359,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T06:00:43.069537+00:00"
   },
   {
    "id": "qanplatform",
    "symbol": "QANX",
    "nom": "QANplatform",
    "prix": 0.02050261,
    "variation_24h_pct": 28.5,
    "rang": 473,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T06:00:43.069537+00:00"
   },
   {
    "id": "starknet",
    "symbol": "STRK",
    "nom": "Starknet",
    "prix": 0.083607,
    "variation_24h_pct": 29.7,
    "rang": 81,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T06:00:43.069537+00:00"
   },
   {
    "id": "zama",
    "symbol": "ZAMA",
    "nom": "Zama",
    "prix": 0.04211926,
    "variation_24h_pct": 34.0,
    "rang": 219,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T06:00:43.069537+00:00"
   },
   {
    "id": "victoria-vr",
    "symbol": "VR",
    "nom": "Victoria VR",
    "prix": 0.00463422,
    "variation_24h_pct": 34.9,
    "rang": 272,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T06:00:43.069537+00:00"
   },
   {
    "id": "redstone-oracles",
    "symbol": "RED",
    "nom": "RedStone",
    "prix": 0.118502,
    "variation_24h_pct": 50.7,
    "rang": 287,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T06:00:43.069537+00:00"
   },
   {
    "id": "enjincoin",
    "symbol": "ENJ",
    "nom": "Enjin Coin",
    "prix": 0.02389287,
    "variation_24h_pct": 57.3,
    "rang": 386,
    "chez_alpaca": false,
    "jour": "2026-12-31",
    "t": "2026-12-31T06:00:43.069537+00:00"
   },
   {
    "id": "qanplatform",
    "symbol": "QANX",
    "nom": "QANplatform",
    "prix": 0.02118614,
    "variation_24h_pct": 33.2,
    "rang": 455,
    "chez_alpaca": false,
    "jour": "2026-12-30",
    "t": "2026-12-30T20:16:46.561565+00:00"
   },
   {
    "id": "enjincoin",
    "symbol": "ENJ",
    "nom": "Enjin Coin",
    "prix": 0.02152449,
    "variation_24h_pct": 47.1,
    "rang": 403,
    "chez_alpaca": false,
    "jour": "2026-12-30",
    "t": "2026-12-30T20:16:46.561565+00:00"
   },
   {
    "id": "victoria-vr",
    "symbol": "VR",
    "nom": "Victoria VR",
    "prix": 0.0043083,
    "variation_24h_pct": 26.9,
    "rang": 289,
    "chez_alpaca": false,
    "jour": "2026-12-30",
    "t": "2026-12-30T17:31:12.377062+00:00"
   },
   {
    "id": "comedian",
    "symbol": "BAN",
    "nom": "Comedian",
    "prix": 0.097858,
    "variation_24h_pct": 27.2,
    "rang": 229,
    "chez_alpaca": false,
    "jour": "2026-12-30",
    "t": "2026-12-30T17:31:12.377062+00:00"
   },
   {
    "id": "zama",
    "symbol": "ZAMA",
    "nom": "Zama",
    "prix": 0.03561109,
    "variation_24h_pct": 21.0,
    "rang": 248,
    "chez_alpaca": false,
    "jour": "2026-12-30",
    "t": "2026-12-30T14:10:34.500200+00:00"
   },
   {
    "id": "cow-protocol",
    "symbol": "COW",
    "nom": "CoW Protocol",
    "prix": 0.133438,
    "variation_24h_pct": 22.1,
    "rang": 281,
    "chez_alpaca": false,
    "jour": "2026-12-30",
    "t": "2026-12-30T14:10:34.500200+00:00"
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
    "cycles_presides": 31,
    "taux_reussite_pct": 69.2
   },
   "gpt": {
    "propositions_adoptees": 13,
    "trades_clos": 12,
    "trades_gagnes": 8,
    "pl_usd_attribue": 161.79,
    "vetos_poses": 1,
    "cycles_presides": 19,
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
   "equity": 10018.86,
   "cash": 4090.93,
   "n_positions": 6,
   "positions": [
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
     "symbol": "AVAH",
     "qty": 75,
     "prix_entree": 13.515,
     "stop": 12.57,
     "ouverte_le": "2026-12-30T14:16:33.315765+00:00"
    },
    {
     "symbol": "OXY",
     "qty": 21,
     "prix_entree": 52.85,
     "stop": 49.15,
     "ouverte_le": "2026-12-31T14:20:48.205226+00:00"
    },
    {
     "symbol": "ABT",
     "qty": 9,
     "prix_entree": 110.53,
     "stop": 102.79,
     "ouverte_le": "2026-12-31T17:35:10.991553+00:00"
    }
   ],
   "history": [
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
    },
    {
     "t": "2026-12-29T20:23:00.220452+00:00",
     "equity": 10154.09
    },
    {
     "t": "2026-12-29T20:25:46.655621+00:00",
     "equity": 10151.71
    },
    {
     "t": "2026-12-29T20:40:34.708275+00:00",
     "equity": 10147.11
    },
    {
     "t": "2026-12-29T20:55:40.278436+00:00",
     "equity": 10154.24
    },
    {
     "t": "2026-12-30T14:16:33.315765+00:00",
     "equity": 10153.8
    },
    {
     "t": "2026-12-30T14:40:27.705965+00:00",
     "equity": 10126.42
    },
    {
     "t": "2026-12-30T14:55:33.194526+00:00",
     "equity": 10114.34
    },
    {
     "t": "2026-12-30T15:10:36.404031+00:00",
     "equity": 10120.72
    },
    {
     "t": "2026-12-30T15:25:31.221003+00:00",
     "equity": 10109.26
    },
    {
     "t": "2026-12-30T15:40:38.237109+00:00",
     "equity": 10112.11
    },
    {
     "t": "2026-12-30T15:55:42.189980+00:00",
     "equity": 10097.7
    },
    {
     "t": "2026-12-30T16:10:36.032896+00:00",
     "equity": 10084.03
    },
    {
     "t": "2026-12-30T16:25:33.918435+00:00",
     "equity": 10090.62
    },
    {
     "t": "2026-12-30T16:40:31.281405+00:00",
     "equity": 10082.8
    },
    {
     "t": "2026-12-30T16:55:31.774446+00:00",
     "equity": 10072.6
    },
    {
     "t": "2026-12-30T17:10:29.814234+00:00",
     "equity": 10069.11
    },
    {
     "t": "2026-12-30T17:25:29.121295+00:00",
     "equity": 10072.49
    },
    {
     "t": "2026-12-30T17:34:48.408560+00:00",
     "equity": 10073.38
    },
    {
     "t": "2026-12-30T17:40:34.222220+00:00",
     "equity": 10070.88
    },
    {
     "t": "2026-12-30T17:55:33.402438+00:00",
     "equity": 10071.6
    },
    {
     "t": "2026-12-30T18:10:39.648300+00:00",
     "equity": 10075.58
    },
    {
     "t": "2026-12-30T18:25:32.429451+00:00",
     "equity": 10066.03
    },
    {
     "t": "2026-12-30T18:40:34.817965+00:00",
     "equity": 10079.72
    },
    {
     "t": "2026-12-30T18:55:34.737367+00:00",
     "equity": 10070.42
    },
    {
     "t": "2026-12-30T19:10:31.091094+00:00",
     "equity": 10074.85
    },
    {
     "t": "2026-12-30T19:25:33.957160+00:00",
     "equity": 10069.73
    },
    {
     "t": "2026-12-30T19:40:35.827357+00:00",
     "equity": 10068.38
    },
    {
     "t": "2026-12-30T19:55:32.432276+00:00",
     "equity": 10069.2
    },
    {
     "t": "2026-12-30T20:10:34.543519+00:00",
     "equity": 10061.74
    },
    {
     "t": "2026-12-30T20:22:46.804169+00:00",
     "equity": 10067.11
    },
    {
     "t": "2026-12-30T20:25:30.091187+00:00",
     "equity": 10074.99
    },
    {
     "t": "2026-12-30T20:40:35.295882+00:00",
     "equity": 10073.7
    },
    {
     "t": "2026-12-30T20:53:41.921293+00:00",
     "equity": 10079.89
    },
    {
     "t": "2026-12-31T14:20:48.205226+00:00",
     "equity": 10090.8
    },
    {
     "t": "2026-12-31T14:40:33.032816+00:00",
     "equity": 10109.56
    },
    {
     "t": "2026-12-31T14:55:28.560313+00:00",
     "equity": 10054.4
    },
    {
     "t": "2026-12-31T15:09:58.271193+00:00",
     "equity": 10068.63
    },
    {
     "t": "2026-12-31T15:25:05.500855+00:00",
     "equity": 10046.22
    },
    {
     "t": "2026-12-31T15:40:03.437422+00:00",
     "equity": 10045.68
    },
    {
     "t": "2026-12-31T15:55:08.557012+00:00",
     "equity": 10033.0
    },
    {
     "t": "2026-12-31T16:10:13.269990+00:00",
     "equity": 10023.0
    },
    {
     "t": "2026-12-31T16:25:27.992136+00:00",
     "equity": 10023.53
    },
    {
     "t": "2026-12-31T16:40:21.385973+00:00",
     "equity": 10019.73
    },
    {
     "t": "2026-12-31T16:55:27.411796+00:00",
     "equity": 10014.18
    },
    {
     "t": "2026-12-31T17:10:29.045397+00:00",
     "equity": 10020.36
    },
    {
     "t": "2026-12-31T17:25:31.420091+00:00",
     "equity": 10019.97
    },
    {
     "t": "2026-12-31T17:35:10.991553+00:00",
     "equity": 10019.71
    },
    {
     "t": "2026-12-31T17:40:31.530891+00:00",
     "equity": 10009.01
    },
    {
     "t": "2026-12-31T17:55:27.136265+00:00",
     "equity": 9997.68
    },
    {
     "t": "2026-12-31T18:10:28.613511+00:00",
     "equity": 10001.73
    },
    {
     "t": "2026-12-31T18:25:24.503727+00:00",
     "equity": 10015.19
    },
    {
     "t": "2026-12-31T18:40:27.966122+00:00",
     "equity": 10018.57
    },
    {
     "t": "2026-12-31T18:55:24.212124+00:00",
     "equity": 10016.74
    },
    {
     "t": "2026-12-31T19:10:29.559873+00:00",
     "equity": 10020.52
    },
    {
     "t": "2026-12-31T19:25:28.828728+00:00",
     "equity": 10018.69
    },
    {
     "t": "2026-12-31T19:40:29.001862+00:00",
     "equity": 10017.58
    },
    {
     "t": "2026-12-31T19:55:21.902982+00:00",
     "equity": 10017.24
    },
    {
     "t": "2026-12-31T20:10:31.675209+00:00",
     "equity": 10022.25
    },
    {
     "t": "2026-12-31T20:24:51.277614+00:00",
     "equity": 10026.99
    },
    {
     "t": "2026-12-31T20:25:28.874119+00:00",
     "equity": 10026.72
    },
    {
     "t": "2026-12-31T20:39:35.327378+00:00",
     "equity": 10024.37
    },
    {
     "t": "2026-12-31T20:50:14.392670+00:00",
     "equity": 10018.86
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
    },
    {
     "t": "2026-12-29T20:23:00.220512+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T20:25:46.655672+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T20:40:34.708335+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-29T20:55:40.278506+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T14:16:33.315860+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T14:40:27.706013+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T14:55:33.194585+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T15:10:36.404082+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T15:25:31.221092+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T15:40:38.237168+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T15:55:42.190029+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T16:10:36.032957+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T16:25:33.918503+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T16:40:31.281454+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T16:55:31.774495+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T17:10:29.814283+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T17:25:29.121346+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T17:34:48.408640+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T17:40:34.222276+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T17:55:33.402491+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T18:10:39.648360+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T18:25:32.429505+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T18:40:34.818026+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T18:55:34.737423+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T19:10:31.091146+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T19:25:33.957217+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T19:40:35.827503+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T19:55:32.432363+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T20:10:34.543636+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T20:22:46.804252+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T20:25:30.091248+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T20:40:35.295938+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-30T20:53:41.921371+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T14:20:48.205307+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T14:40:33.032872+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T14:55:28.560375+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T15:09:58.271259+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T15:25:05.500954+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T15:40:03.437479+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T15:55:08.557068+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T16:10:13.270034+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T16:25:27.992226+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T16:40:21.386026+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T16:55:27.411874+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T17:10:29.045494+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T17:25:31.420151+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T17:35:10.991634+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T17:40:31.530935+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T17:55:27.136321+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T18:10:28.613575+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T18:25:24.503769+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T18:40:27.966175+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T18:55:24.212174+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T19:10:29.559929+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T19:25:28.828787+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T19:40:29.001921+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T19:55:21.903028+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T20:10:31.675254+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T20:24:51.277668+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T20:25:28.874168+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T20:39:35.327414+00:00",
     "equity": 10480.31
    },
    {
     "t": "2026-12-31T20:50:14.392728+00:00",
     "equity": 10480.31
    }
   ]
  },
  "temoin": {
   "equity": 10111.53,
   "cash": 4137.72,
   "n_positions": 6,
   "positions": [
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
    },
    {
     "symbol": "ABT",
     "qty": 10,
     "prix_entree": 111.41,
     "stop": 103.61,
     "ouverte_le": "2026-12-31T14:20:48.205320+00:00"
    },
    {
     "symbol": "TRMD",
     "qty": 25,
     "prix_entree": 40.265,
     "stop": 37.45,
     "ouverte_le": "2026-12-31T14:20:48.205320+00:00"
    }
   ],
   "history": [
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
    },
    {
     "t": "2026-12-29T20:23:00.220522+00:00",
     "equity": 10209.47
    },
    {
     "t": "2026-12-29T20:25:46.655683+00:00",
     "equity": 10209.19
    },
    {
     "t": "2026-12-29T20:40:34.708348+00:00",
     "equity": 10204.2
    },
    {
     "t": "2026-12-29T20:55:40.278518+00:00",
     "equity": 10215.39
    },
    {
     "t": "2026-12-30T14:16:33.315871+00:00",
     "equity": 10215.29
    },
    {
     "t": "2026-12-30T14:40:27.706019+00:00",
     "equity": 10193.59
    },
    {
     "t": "2026-12-30T14:55:33.194595+00:00",
     "equity": 10200.23
    },
    {
     "t": "2026-12-30T15:10:36.404090+00:00",
     "equity": 10208.14
    },
    {
     "t": "2026-12-30T15:25:31.221111+00:00",
     "equity": 10190.8
    },
    {
     "t": "2026-12-30T15:40:38.237179+00:00",
     "equity": 10193.22
    },
    {
     "t": "2026-12-30T15:55:42.190035+00:00",
     "equity": 10179.9
    },
    {
     "t": "2026-12-30T16:10:36.032967+00:00",
     "equity": 10161.58
    },
    {
     "t": "2026-12-30T16:25:33.918512+00:00",
     "equity": 10166.09
    },
    {
     "t": "2026-12-30T16:40:31.281461+00:00",
     "equity": 10162.29
    },
    {
     "t": "2026-12-30T16:55:31.774502+00:00",
     "equity": 10154.48
    },
    {
     "t": "2026-12-30T17:10:29.814289+00:00",
     "equity": 10156.81
    },
    {
     "t": "2026-12-30T17:25:29.121352+00:00",
     "equity": 10159.05
    },
    {
     "t": "2026-12-30T17:34:48.408651+00:00",
     "equity": 10161.9
    },
    {
     "t": "2026-12-30T17:40:34.222285+00:00",
     "equity": 10158.94
    },
    {
     "t": "2026-12-30T17:55:33.402499+00:00",
     "equity": 10162.29
    },
    {
     "t": "2026-12-30T18:10:39.648370+00:00",
     "equity": 10168.67
    },
    {
     "t": "2026-12-30T18:25:32.429514+00:00",
     "equity": 10167.58
    },
    {
     "t": "2026-12-30T18:40:34.818035+00:00",
     "equity": 10175.12
    },
    {
     "t": "2026-12-30T18:55:34.737431+00:00",
     "equity": 10158.86
    },
    {
     "t": "2026-12-30T19:10:31.091152+00:00",
     "equity": 10159.53
    },
    {
     "t": "2026-12-30T19:25:33.957228+00:00",
     "equity": 10154.16
    },
    {
     "t": "2026-12-30T19:40:35.827516+00:00",
     "equity": 10156.43
    },
    {
     "t": "2026-12-30T19:55:32.432377+00:00",
     "equity": 10156.67
    },
    {
     "t": "2026-12-30T20:10:34.543648+00:00",
     "equity": 10149.14
    },
    {
     "t": "2026-12-30T20:22:46.804264+00:00",
     "equity": 10152.42
    },
    {
     "t": "2026-12-30T20:25:30.091256+00:00",
     "equity": 10159.66
    },
    {
     "t": "2026-12-30T20:40:35.295947+00:00",
     "equity": 10154.33
    },
    {
     "t": "2026-12-30T20:53:41.921385+00:00",
     "equity": 10160.66
    },
    {
     "t": "2026-12-31T14:20:48.205320+00:00",
     "equity": 10175.61
    },
    {
     "t": "2026-12-31T14:40:33.032882+00:00",
     "equity": 10189.38
    },
    {
     "t": "2026-12-31T14:55:28.560389+00:00",
     "equity": 10142.17
    },
    {
     "t": "2026-12-31T15:09:58.271268+00:00",
     "equity": 10149.87
    },
    {
     "t": "2026-12-31T15:25:05.500972+00:00",
     "equity": 10133.88
    },
    {
     "t": "2026-12-31T15:40:03.437488+00:00",
     "equity": 10132.32
    },
    {
     "t": "2026-12-31T15:55:08.557078+00:00",
     "equity": 10120.48
    },
    {
     "t": "2026-12-31T16:10:13.270043+00:00",
     "equity": 10112.17
    },
    {
     "t": "2026-12-31T16:25:27.992246+00:00",
     "equity": 10113.4
    },
    {
     "t": "2026-12-31T16:40:21.386034+00:00",
     "equity": 10105.2
    },
    {
     "t": "2026-12-31T16:55:27.411886+00:00",
     "equity": 10099.18
    },
    {
     "t": "2026-12-31T17:10:29.045511+00:00",
     "equity": 10094.37
    },
    {
     "t": "2026-12-31T17:25:31.420162+00:00",
     "equity": 10094.11
    },
    {
     "t": "2026-12-31T17:35:10.991646+00:00",
     "equity": 10100.25
    },
    {
     "t": "2026-12-31T17:40:31.530945+00:00",
     "equity": 10090.3
    },
    {
     "t": "2026-12-31T17:55:27.136331+00:00",
     "equity": 10081.88
    },
    {
     "t": "2026-12-31T18:10:28.613585+00:00",
     "equity": 10089.23
    },
    {
     "t": "2026-12-31T18:25:24.503778+00:00",
     "equity": 10105.66
    },
    {
     "t": "2026-12-31T18:40:27.966185+00:00",
     "equity": 10112.47
    },
    {
     "t": "2026-12-31T18:55:24.212183+00:00",
     "equity": 10110.34
    },
    {
     "t": "2026-12-31T19:10:29.559937+00:00",
     "equity": 10114.74
    },
    {
     "t": "2026-12-31T19:25:28.828798+00:00",
     "equity": 10111.16
    },
    {
     "t": "2026-12-31T19:40:29.001930+00:00",
     "equity": 10115.8
    },
    {
     "t": "2026-12-31T19:55:21.903036+00:00",
     "equity": 10114.94
    },
    {
     "t": "2026-12-31T20:10:31.675263+00:00",
     "equity": 10122.85
    },
    {
     "t": "2026-12-31T20:24:51.277678+00:00",
     "equity": 10122.72
    },
    {
     "t": "2026-12-31T20:25:28.874176+00:00",
     "equity": 10123.05
    },
    {
     "t": "2026-12-31T20:39:35.327422+00:00",
     "equity": 10121.26
    },
    {
     "t": "2026-12-31T20:50:14.392739+00:00",
     "equity": 10111.53
    }
   ],
   "depuis": "2026-12-16T17:40:31.816109+00:00"
  }
 },
 "graphes_positions": {
  "BTC/USD": {
   "points": [
    {
     "t": "2026-12-30T14:30:00Z",
     "c": 48867.8885
    },
    {
     "t": "2026-12-30T14:45:00Z",
     "c": 49070.3735
    },
    {
     "t": "2026-12-30T15:00:00Z",
     "c": 48889.172
    },
    {
     "t": "2026-12-30T15:15:00Z",
     "c": 48850.28
    },
    {
     "t": "2026-12-30T15:30:00Z",
     "c": 48663.766
    },
    {
     "t": "2026-12-30T15:45:00Z",
     "c": 48838.8665
    },
    {
     "t": "2026-12-30T16:00:00Z",
     "c": 48695.124
    },
    {
     "t": "2026-12-30T16:15:00Z",
     "c": 48790.6
    },
    {
     "t": "2026-12-30T16:30:00Z",
     "c": 48689.7
    },
    {
     "t": "2026-12-30T16:45:00Z",
     "c": 48636.15
    },
    {
     "t": "2026-12-30T17:00:00Z",
     "c": 48654.09
    },
    {
     "t": "2026-12-30T17:15:00Z",
     "c": 48642.31
    },
    {
     "t": "2026-12-30T17:30:00Z",
     "c": 48509.83
    },
    {
     "t": "2026-12-30T17:45:00Z",
     "c": 48358.627
    },
    {
     "t": "2026-12-30T18:00:00Z",
     "c": 48169
    },
    {
     "t": "2026-12-30T18:15:00Z",
     "c": 48394.5755
    },
    {
     "t": "2026-12-30T18:30:00Z",
     "c": 48410.6265
    },
    {
     "t": "2026-12-30T18:45:00Z",
     "c": 48273.6835
    },
    {
     "t": "2026-12-30T19:00:00Z",
     "c": 48275.9275
    },
    {
     "t": "2026-12-30T19:15:00Z",
     "c": 48244.348
    },
    {
     "t": "2026-12-30T19:30:00Z",
     "c": 48330.063
    },
    {
     "t": "2026-12-30T19:45:00Z",
     "c": 48354.37
    },
    {
     "t": "2026-12-30T20:00:00Z",
     "c": 48363.03
    },
    {
     "t": "2026-12-30T20:15:00Z",
     "c": 48330.115
    },
    {
     "t": "2026-12-30T20:30:00Z",
     "c": 48276.3095
    },
    {
     "t": "2026-12-30T20:45:00Z",
     "c": 48226.2815
    },
    {
     "t": "2026-12-30T21:00:00Z",
     "c": 48385.961
    },
    {
     "t": "2026-12-30T21:15:00Z",
     "c": 48663.045
    },
    {
     "t": "2026-12-30T21:30:00Z",
     "c": 48965.53
    },
    {
     "t": "2026-12-30T21:45:00Z",
     "c": 48817.4585
    },
    {
     "t": "2026-12-30T22:00:00Z",
     "c": 49701.432
    },
    {
     "t": "2026-12-30T22:15:00Z",
     "c": 49527.4505
    },
    {
     "t": "2026-12-30T22:30:00Z",
     "c": 49765.595
    },
    {
     "t": "2026-12-30T22:45:00Z",
     "c": 49595.4325
    },
    {
     "t": "2026-12-30T23:00:00Z",
     "c": 49754.855
    },
    {
     "t": "2026-12-30T23:15:00Z",
     "c": 49744.735
    },
    {
     "t": "2026-12-30T23:30:00Z",
     "c": 49755.758
    },
    {
     "t": "2026-12-30T23:45:00Z",
     "c": 49949.237
    },
    {
     "t": "2026-12-31T00:00:00Z",
     "c": 49920.17
    },
    {
     "t": "2026-12-31T00:15:00Z",
     "c": 50647.665
    },
    {
     "t": "2026-12-31T00:30:00Z",
     "c": 50898.4225
    },
    {
     "t": "2026-12-31T00:45:00Z",
     "c": 50989.245
    },
    {
     "t": "2026-12-31T01:00:00Z",
     "c": 51405.5
    },
    {
     "t": "2026-12-31T01:15:00Z",
     "c": 51413.764
    },
    {
     "t": "2026-12-31T01:30:00Z",
     "c": 50748.108
    },
    {
     "t": "2026-12-31T01:45:00Z",
     "c": 50801.47
    },
    {
     "t": "2026-12-31T02:00:00Z",
     "c": 50836.8945
    },
    {
     "t": "2026-12-31T02:15:00Z",
     "c": 50954.1575
    },
    {
     "t": "2026-12-31T02:30:00Z",
     "c": 50860.18
    },
    {
     "t": "2026-12-31T02:45:00Z",
     "c": 50962.3875
    },
    {
     "t": "2026-12-31T03:00:00Z",
     "c": 50709.066
    },
    {
     "t": "2026-12-31T03:15:00Z",
     "c": 50805.9
    },
    {
     "t": "2026-12-31T03:30:00Z",
     "c": 51000.7155
    },
    {
     "t": "2026-12-31T03:45:00Z",
     "c": 51072.5035
    },
    {
     "t": "2026-12-31T04:00:00Z",
     "c": 51184.705
    },
    {
     "t": "2026-12-31T04:15:00Z",
     "c": 51047.3225
    },
    {
     "t": "2026-12-31T04:30:00Z",
     "c": 51165.977
    },
    {
     "t": "2026-12-31T04:45:00Z",
     "c": 51294.7955
    },
    {
     "t": "2026-12-31T05:00:00Z",
     "c": 51244.68
    },
    {
     "t": "2026-12-31T05:15:00Z",
     "c": 51120.252
    },
    {
     "t": "2026-12-31T05:30:00Z",
     "c": 51183.9155
    },
    {
     "t": "2026-12-31T05:45:00Z",
     "c": 51354.615
    },
    {
     "t": "2026-12-31T06:00:00Z",
     "c": 51271.125
    },
    {
     "t": "2026-12-31T06:15:00Z",
     "c": 51137.255
    },
    {
     "t": "2026-12-31T06:30:00Z",
     "c": 51115.0465
    },
    {
     "t": "2026-12-31T06:45:00Z",
     "c": 50914.9655
    },
    {
     "t": "2026-12-31T07:00:00Z",
     "c": 50836.88
    },
    {
     "t": "2026-12-31T07:15:00Z",
     "c": 51057.785
    },
    {
     "t": "2026-12-31T07:30:00Z",
     "c": 51249.6
    },
    {
     "t": "2026-12-31T07:45:00Z",
     "c": 51207.25
    },
    {
     "t": "2026-12-31T08:00:00Z",
     "c": 51019.67
    },
    {
     "t": "2026-12-31T08:15:00Z",
     "c": 51098.8
    },
    {
     "t": "2026-12-31T08:30:00Z",
     "c": 51014.751
    },
    {
     "t": "2026-12-31T08:45:00Z",
     "c": 50941.605
    },
    {
     "t": "2026-12-31T09:00:00Z",
     "c": 51044.371
    },
    {
     "t": "2026-12-31T09:15:00Z",
     "c": 50681.07
    },
    {
     "t": "2026-12-31T09:30:00Z",
     "c": 50812.491
    },
    {
     "t": "2026-12-31T09:45:00Z",
     "c": 50827.3785
    },
    {
     "t": "2026-12-31T10:00:00Z",
     "c": 50911.25
    },
    {
     "t": "2026-12-31T10:15:00Z",
     "c": 50751.549
    },
    {
     "t": "2026-12-31T10:30:00Z",
     "c": 50923.49
    },
    {
     "t": "2026-12-31T10:45:00Z",
     "c": 50832.606
    },
    {
     "t": "2026-12-31T11:00:00Z",
     "c": 51033.454
    },
    {
     "t": "2026-12-31T11:15:00Z",
     "c": 50968.2755
    },
    {
     "t": "2026-12-31T11:30:00Z",
     "c": 51022.53
    },
    {
     "t": "2026-12-31T11:45:00Z",
     "c": 51002.755
    },
    {
     "t": "2026-12-31T12:00:00Z",
     "c": 50943.7485
    },
    {
     "t": "2026-12-31T12:15:00Z",
     "c": 50831.11
    },
    {
     "t": "2026-12-31T12:30:00Z",
     "c": 50999.4
    },
    {
     "t": "2026-12-31T12:45:00Z",
     "c": 50937.7945
    },
    {
     "t": "2026-12-31T13:00:00Z",
     "c": 50923.45
    },
    {
     "t": "2026-12-31T13:15:00Z",
     "c": 50821.6
    },
    {
     "t": "2026-12-31T13:30:00Z",
     "c": 50809.15
    },
    {
     "t": "2026-12-31T13:45:00Z",
     "c": 50895.497
    },
    {
     "t": "2026-12-31T14:00:00Z",
     "c": 50956.516
    },
    {
     "t": "2026-12-31T14:15:00Z",
     "c": 50712.5655
    },
    {
     "t": "2026-12-31T14:30:00Z",
     "c": 50881.795
    },
    {
     "t": "2026-12-31T14:45:00Z",
     "c": 50674.595
    },
    {
     "t": "2026-12-31T15:00:00Z",
     "c": 50393.6435
    },
    {
     "t": "2026-12-31T15:15:00Z",
     "c": 50426.0945
    },
    {
     "t": "2026-12-31T15:30:00Z",
     "c": 50222.82
    },
    {
     "t": "2026-12-31T15:45:00Z",
     "c": 49586.4205
    },
    {
     "t": "2026-12-31T16:00:00Z",
     "c": 49500.7655
    },
    {
     "t": "2026-12-31T16:15:00Z",
     "c": 49181.65
    },
    {
     "t": "2026-12-31T16:30:00Z",
     "c": 49141.2
    },
    {
     "t": "2026-12-31T16:45:00Z",
     "c": 49107.801
    },
    {
     "t": "2026-12-31T17:00:00Z",
     "c": 49040.592
    },
    {
     "t": "2026-12-31T17:15:00Z",
     "c": 49192.995
    },
    {
     "t": "2026-12-31T17:30:00Z",
     "c": 49167.34
    },
    {
     "t": "2026-12-31T17:45:00Z",
     "c": 49089.475
    },
    {
     "t": "2026-12-31T18:00:00Z",
     "c": 49079.677
    },
    {
     "t": "2026-12-31T18:15:00Z",
     "c": 49038.002
    },
    {
     "t": "2026-12-31T18:30:00Z",
     "c": 49070.337
    },
    {
     "t": "2026-12-31T18:45:00Z",
     "c": 49058.5555
    },
    {
     "t": "2026-12-31T19:00:00Z",
     "c": 49085.441
    },
    {
     "t": "2026-12-31T19:15:00Z",
     "c": 49156.85
    },
    {
     "t": "2026-12-31T19:30:00Z",
     "c": 49254.575
    },
    {
     "t": "2026-12-31T19:45:00Z",
     "c": 49272.835
    },
    {
     "t": "2026-12-31T20:00:00Z",
     "c": 49181.9875
    },
    {
     "t": "2026-12-31T20:15:00Z",
     "c": 49249.9275
    },
    {
     "t": "2026-12-31T20:30:00Z",
     "c": 49189.413
    },
    {
     "t": "2026-12-31T20:45:00Z",
     "c": 49212.385
    },
    {
     "t": "2026-12-31T21:00:00Z",
     "c": 49206.365
    },
    {
     "t": "2026-12-31T21:15:00Z",
     "c": 49384.7265
    },
    {
     "t": "2026-12-31T21:30:00Z",
     "c": 49377.8835
    },
    {
     "t": "2026-12-31T21:45:00Z",
     "c": 49358.88
    },
    {
     "t": "2026-12-31T22:00:00Z",
     "c": 49542.375
    },
    {
     "t": "2026-12-31T22:15:00Z",
     "c": 49515.7665
    },
    {
     "t": "2026-12-31T22:30:00Z",
     "c": 49585.5595
    },
    {
     "t": "2026-12-31T22:45:00Z",
     "c": 49535.03
    },
    {
     "t": "2026-12-31T23:00:00Z",
     "c": 49259.015
    },
    {
     "t": "2026-12-31T23:15:00Z",
     "c": 49180.73
    },
    {
     "t": "2026-12-31T23:30:00Z",
     "c": 49238.1195
    },
    {
     "t": "2026-12-31T23:45:00Z",
     "c": 49316.7
    },
    {
     "t": "2027-01-01T00:00:00Z",
     "c": 49377.85
    },
    {
     "t": "2027-01-01T00:15:00Z",
     "c": 49394.907
    },
    {
     "t": "2027-01-01T00:30:00Z",
     "c": 49169.065
    },
    {
     "t": "2027-01-01T00:45:00Z",
     "c": 49212.564
    },
    {
     "t": "2027-01-01T01:00:00Z",
     "c": 49194.589
    },
    {
     "t": "2027-01-01T01:15:00Z",
     "c": 49141.5905
    },
    {
     "t": "2027-01-01T01:30:00Z",
     "c": 49061.97
    },
    {
     "t": "2027-01-01T01:45:00Z",
     "c": 49125.523
    },
    {
     "t": "2027-01-01T02:00:00Z",
     "c": 49181.44
    },
    {
     "t": "2027-01-01T02:15:00Z",
     "c": 49164.373
    },
    {
     "t": "2027-01-01T02:30:00Z",
     "c": 49223.7605
    },
    {
     "t": "2027-01-01T02:45:00Z",
     "c": 49269.44
    },
    {
     "t": "2027-01-01T03:00:00Z",
     "c": 49267.2
    },
    {
     "t": "2027-01-01T03:15:00Z",
     "c": 49258.954
    },
    {
     "t": "2027-01-01T03:30:00Z",
     "c": 49226.623
    },
    {
     "t": "2027-01-01T03:45:00Z",
     "c": 49161.936
    },
    {
     "t": "2027-01-01T04:00:00Z",
     "c": 49164.323
    },
    {
     "t": "2027-01-01T04:15:00Z",
     "c": 49165.682
    },
    {
     "t": "2027-01-01T04:30:00Z",
     "c": 49089.831
    },
    {
     "t": "2027-01-01T04:45:00Z",
     "c": 49072.2175
    },
    {
     "t": "2027-01-01T05:00:00Z",
     "c": 49127.05
    },
    {
     "t": "2027-01-01T05:15:00Z",
     "c": 49081.31
    },
    {
     "t": "2027-01-01T05:30:00Z",
     "c": 49069.485
    },
    {
     "t": "2027-01-01T05:45:00Z",
     "c": 49099.535
    },
    {
     "t": "2027-01-01T06:00:00Z",
     "c": 49124.1915
    },
    {
     "t": "2027-01-01T06:15:00Z",
     "c": 49272.778
    },
    {
     "t": "2027-01-01T06:30:00Z",
     "c": 49317.8535
    },
    {
     "t": "2027-01-01T06:45:00Z",
     "c": 49328.685
    },
    {
     "t": "2027-01-01T07:00:00Z",
     "c": 49295.9205
    },
    {
     "t": "2027-01-01T07:15:00Z",
     "c": 49258.204
    },
    {
     "t": "2027-01-01T07:30:00Z",
     "c": 49289.8775
    },
    {
     "t": "2027-01-01T07:45:00Z",
     "c": 49351.619
    },
    {
     "t": "2027-01-01T08:00:00Z",
     "c": 49330.218
    },
    {
     "t": "2027-01-01T08:15:00Z",
     "c": 49350.145
    },
    {
     "t": "2027-01-01T08:30:00Z",
     "c": 49359.858
    },
    {
     "t": "2027-01-01T08:45:00Z",
     "c": 49331.415
    },
    {
     "t": "2027-01-01T09:00:00Z",
     "c": 49438.9625
    },
    {
     "t": "2027-01-01T09:15:00Z",
     "c": 49468.21
    },
    {
     "t": "2027-01-01T09:30:00Z",
     "c": 49453.145
    },
    {
     "t": "2027-01-01T09:45:00Z",
     "c": 49443.3865
    },
    {
     "t": "2027-01-01T10:00:00Z",
     "c": 49492.9
    },
    {
     "t": "2027-01-01T10:15:00Z",
     "c": 49388.8625
    },
    {
     "t": "2027-01-01T10:30:00Z",
     "c": 49456.9085
    },
    {
     "t": "2027-01-01T10:45:00Z",
     "c": 49515.02
    },
    {
     "t": "2027-01-01T11:00:00Z",
     "c": 49578.8445
    },
    {
     "t": "2027-01-01T11:15:00Z",
     "c": 49515.002
    },
    {
     "t": "2027-01-01T11:30:00Z",
     "c": 49456.95
    },
    {
     "t": "2027-01-01T11:45:00Z",
     "c": 49407.535
    },
    {
     "t": "2027-01-01T12:00:00Z",
     "c": 49422.668
    },
    {
     "t": "2027-01-01T12:15:00Z",
     "c": 49350.7575
    },
    {
     "t": "2027-01-01T12:30:00Z",
     "c": 49388.7025
    },
    {
     "t": "2027-01-01T12:45:00Z",
     "c": 49327.13
    },
    {
     "t": "2027-01-01T13:00:00Z",
     "c": 49462.877
    },
    {
     "t": "2027-01-01T13:15:00Z",
     "c": 49444.4985
    },
    {
     "t": "2027-01-01T13:30:00Z",
     "c": 49498.8225
    },
    {
     "t": "2027-01-01T13:45:00Z",
     "c": 49473.723
    },
    {
     "t": "2027-01-01T14:00:00Z",
     "c": 49345.1555
    },
    {
     "t": "2027-01-01T14:15:00Z",
     "c": 49256.48
    }
   ],
   "entree": 50340.2,
   "stop": 44299.376,
   "pl_pct": -2.01
  },
  "GLD": {
   "points": [
    {
     "t": "2026-12-30T14:30:00Z",
     "c": 324.8
    },
    {
     "t": "2026-12-30T14:45:00Z",
     "c": 325.45
    },
    {
     "t": "2026-12-30T15:00:00Z",
     "c": 325
    },
    {
     "t": "2026-12-30T15:15:00Z",
     "c": 324.59
    },
    {
     "t": "2026-12-30T15:30:00Z",
     "c": 324.09
    },
    {
     "t": "2026-12-30T15:45:00Z",
     "c": 323.77
    },
    {
     "t": "2026-12-30T16:00:00Z",
     "c": 322.82
    },
    {
     "t": "2026-12-30T16:15:00Z",
     "c": 322.695
    },
    {
     "t": "2026-12-30T16:30:00Z",
     "c": 322.805
    },
    {
     "t": "2026-12-30T16:45:00Z",
     "c": 322.32
    },
    {
     "t": "2026-12-30T17:00:00Z",
     "c": 322.3
    },
    {
     "t": "2026-12-30T17:15:00Z",
     "c": 321.9
    },
    {
     "t": "2026-12-30T17:30:00Z",
     "c": 321.76
    },
    {
     "t": "2026-12-30T17:45:00Z",
     "c": 321.83
    },
    {
     "t": "2026-12-30T18:00:00Z",
     "c": 322.025
    },
    {
     "t": "2026-12-30T18:15:00Z",
     "c": 322.32
    },
    {
     "t": "2026-12-30T18:30:00Z",
     "c": 322.98
    },
    {
     "t": "2026-12-30T18:45:00Z",
     "c": 322.71
    },
    {
     "t": "2026-12-30T19:00:00Z",
     "c": 323.4
    },
    {
     "t": "2026-12-30T19:15:00Z",
     "c": 322.86
    },
    {
     "t": "2026-12-30T19:30:00Z",
     "c": 322.77
    },
    {
     "t": "2026-12-30T19:45:00Z",
     "c": 322.245
    },
    {
     "t": "2026-12-30T20:00:00Z",
     "c": 321.91
    },
    {
     "t": "2026-12-30T20:15:00Z",
     "c": 322.62
    },
    {
     "t": "2026-12-30T20:30:00Z",
     "c": 322.935
    },
    {
     "t": "2026-12-30T20:45:00Z",
     "c": 322.21
    },
    {
     "t": "2026-12-31T13:30:00Z",
     "c": 326.05
    },
    {
     "t": "2026-12-31T14:30:00Z",
     "c": 328.075
    },
    {
     "t": "2026-12-31T14:45:00Z",
     "c": 327.745
    },
    {
     "t": "2026-12-31T15:00:00Z",
     "c": 328.015
    },
    {
     "t": "2026-12-31T15:15:00Z",
     "c": 328.235
    },
    {
     "t": "2026-12-31T15:30:00Z",
     "c": 327.5
    },
    {
     "t": "2026-12-31T15:45:00Z",
     "c": 327.01
    },
    {
     "t": "2026-12-31T16:00:00Z",
     "c": 327.01
    },
    {
     "t": "2026-12-31T16:15:00Z",
     "c": 327.02
    },
    {
     "t": "2026-12-31T16:30:00Z",
     "c": 327.465
    },
    {
     "t": "2026-12-31T16:45:00Z",
     "c": 327.535
    },
    {
     "t": "2026-12-31T17:00:00Z",
     "c": 327.63
    },
    {
     "t": "2026-12-31T17:15:00Z",
     "c": 327.49
    },
    {
     "t": "2026-12-31T17:30:00Z",
     "c": 327.12
    },
    {
     "t": "2026-12-31T17:45:00Z",
     "c": 327.32
    },
    {
     "t": "2026-12-31T18:00:00Z",
     "c": 327.77
    },
    {
     "t": "2026-12-31T18:15:00Z",
     "c": 328.35
    },
    {
     "t": "2026-12-31T18:30:00Z",
     "c": 327.68
    },
    {
     "t": "2026-12-31T18:45:00Z",
     "c": 327.555
    },
    {
     "t": "2026-12-31T19:00:00Z",
     "c": 327.84
    },
    {
     "t": "2026-12-31T19:15:00Z",
     "c": 327.38
    },
    {
     "t": "2026-12-31T19:30:00Z",
     "c": 327.35
    },
    {
     "t": "2026-12-31T19:45:00Z",
     "c": 327.4
    },
    {
     "t": "2026-12-31T20:00:00Z",
     "c": 327.41
    },
    {
     "t": "2026-12-31T20:15:00Z",
     "c": 327.51
    },
    {
     "t": "2026-12-31T20:30:00Z",
     "c": 327.07
    },
    {
     "t": "2026-12-31T20:45:00Z",
     "c": 326.87
    }
   ],
   "entree": 329.953333,
   "stop": 308.72,
   "pl_pct": -0.93
  },
  "IEF": {
   "points": [
    {
     "t": "2026-12-30T14:30:00Z",
     "c": 90.56
    },
    {
     "t": "2026-12-30T14:45:00Z",
     "c": 90.58
    },
    {
     "t": "2026-12-30T15:00:00Z",
     "c": 90.54
    },
    {
     "t": "2026-12-30T15:15:00Z",
     "c": 90.53
    },
    {
     "t": "2026-12-30T15:30:00Z",
     "c": 90.54
    },
    {
     "t": "2026-12-30T15:45:00Z",
     "c": 90.55
    },
    {
     "t": "2026-12-30T16:00:00Z",
     "c": 90.58
    },
    {
     "t": "2026-12-30T16:15:00Z",
     "c": 90.545
    },
    {
     "t": "2026-12-30T16:30:00Z",
     "c": 90.58
    },
    {
     "t": "2026-12-30T16:45:00Z",
     "c": 90.57
    },
    {
     "t": "2026-12-30T17:00:00Z",
     "c": 90.605
    },
    {
     "t": "2026-12-30T17:15:00Z",
     "c": 90.57
    },
    {
     "t": "2026-12-30T17:30:00Z",
     "c": 90.57
    },
    {
     "t": "2026-12-30T17:45:00Z",
     "c": 90.575
    },
    {
     "t": "2026-12-30T18:00:00Z",
     "c": 90.58
    },
    {
     "t": "2026-12-30T18:15:00Z",
     "c": 90.58
    },
    {
     "t": "2026-12-30T18:30:00Z",
     "c": 90.555
    },
    {
     "t": "2026-12-30T18:45:00Z",
     "c": 90.565
    },
    {
     "t": "2026-12-30T19:00:00Z",
     "c": 90.6
    },
    {
     "t": "2026-12-30T19:15:00Z",
     "c": 90.65
    },
    {
     "t": "2026-12-30T19:30:00Z",
     "c": 90.585
    },
    {
     "t": "2026-12-30T19:45:00Z",
     "c": 90.595
    },
    {
     "t": "2026-12-30T20:00:00Z",
     "c": 90.585
    },
    {
     "t": "2026-12-30T20:15:00Z",
     "c": 90.6
    },
    {
     "t": "2026-12-30T20:30:00Z",
     "c": 90.6
    },
    {
     "t": "2026-12-30T20:45:00Z",
     "c": 90.555
    },
    {
     "t": "2026-12-31T14:00:00Z",
     "c": 90.12
    },
    {
     "t": "2026-12-31T14:15:00Z",
     "c": 90.03
    },
    {
     "t": "2026-12-31T14:30:00Z",
     "c": 89.925
    },
    {
     "t": "2026-12-31T14:45:00Z",
     "c": 89.95
    },
    {
     "t": "2026-12-31T15:00:00Z",
     "c": 89.94
    },
    {
     "t": "2026-12-31T15:15:00Z",
     "c": 89.88
    },
    {
     "t": "2026-12-31T15:30:00Z",
     "c": 89.88
    },
    {
     "t": "2026-12-31T15:45:00Z",
     "c": 89.82
    },
    {
     "t": "2026-12-31T16:00:00Z",
     "c": 89.86
    },
    {
     "t": "2026-12-31T16:15:00Z",
     "c": 89.83
    },
    {
     "t": "2026-12-31T16:30:00Z",
     "c": 89.83
    },
    {
     "t": "2026-12-31T16:45:00Z",
     "c": 89.87
    },
    {
     "t": "2026-12-31T17:00:00Z",
     "c": 89.835
    },
    {
     "t": "2026-12-31T17:15:00Z",
     "c": 89.81
    },
    {
     "t": "2026-12-31T17:30:00Z",
     "c": 89.825
    },
    {
     "t": "2026-12-31T17:45:00Z",
     "c": 89.765
    },
    {
     "t": "2026-12-31T18:00:00Z",
     "c": 89.735
    },
    {
     "t": "2026-12-31T18:15:00Z",
     "c": 89.705
    },
    {
     "t": "2026-12-31T18:30:00Z",
     "c": 89.73
    },
    {
     "t": "2026-12-31T18:45:00Z",
     "c": 89.71
    },
    {
     "t": "2026-12-31T19:00:00Z",
     "c": 89.69
    },
    {
     "t": "2026-12-31T19:15:00Z",
     "c": 89.69
    },
    {
     "t": "2026-12-31T19:30:00Z",
     "c": 89.69
    },
    {
     "t": "2026-12-31T19:45:00Z",
     "c": 89.695
    },
    {
     "t": "2026-12-31T20:00:00Z",
     "c": 89.695
    },
    {
     "t": "2026-12-31T20:15:00Z",
     "c": 89.71
    },
    {
     "t": "2026-12-31T20:30:00Z",
     "c": 89.68
    },
    {
     "t": "2026-12-31T20:45:00Z",
     "c": 89.64
    },
    {
     "t": "2026-12-31T21:00:00Z",
     "c": 89.64
    },
    {
     "t": "2026-12-31T21:15:00Z",
     "c": 89.64
    }
   ],
   "entree": 90.75625,
   "stop": 84.37,
   "pl_pct": -1.25
  },
  "SGOV": {
   "points": [
    {
     "t": "2026-12-30T14:30:00Z",
     "c": 100.405
    },
    {
     "t": "2026-12-30T14:45:00Z",
     "c": 100.405
    },
    {
     "t": "2026-12-30T15:00:00Z",
     "c": 100.405
    },
    {
     "t": "2026-12-30T15:15:00Z",
     "c": 100.405
    },
    {
     "t": "2026-12-30T15:30:00Z",
     "c": 100.405
    },
    {
     "t": "2026-12-30T18:00:00Z",
     "c": 100.405
    },
    {
     "t": "2026-12-30T19:00:00Z",
     "c": 100.405
    },
    {
     "t": "2026-12-30T19:15:00Z",
     "c": 100.405
    },
    {
     "t": "2026-12-30T20:00:00Z",
     "c": 100.405
    },
    {
     "t": "2026-12-30T20:30:00Z",
     "c": 100.405
    },
    {
     "t": "2026-12-30T20:45:00Z",
     "c": 100.405
    },
    {
     "t": "2026-12-30T21:00:00Z",
     "c": 100.41
    },
    {
     "t": "2026-12-30T21:30:00Z",
     "c": 100.41
    },
    {
     "t": "2026-12-31T16:30:00Z",
     "c": 100.45
    },
    {
     "t": "2026-12-31T16:45:00Z",
     "c": 100.45
    },
    {
     "t": "2026-12-31T17:00:00Z",
     "c": 100.45
    },
    {
     "t": "2026-12-31T17:15:00Z",
     "c": 100.45
    },
    {
     "t": "2026-12-31T17:30:00Z",
     "c": 100.45
    },
    {
     "t": "2026-12-31T17:45:00Z",
     "c": 100.45
    },
    {
     "t": "2026-12-31T18:00:00Z",
     "c": 100.45
    },
    {
     "t": "2026-12-31T18:15:00Z",
     "c": 100.45
    },
    {
     "t": "2026-12-31T18:30:00Z",
     "c": 100.445
    },
    {
     "t": "2026-12-31T18:45:00Z",
     "c": 100.455
    },
    {
     "t": "2026-12-31T19:00:00Z",
     "c": 100.45
    },
    {
     "t": "2026-12-31T19:45:00Z",
     "c": 100.455
    },
    {
     "t": "2026-12-31T20:00:00Z",
     "c": 100.455
    },
    {
     "t": "2026-12-31T20:15:00Z",
     "c": 100.455
    },
    {
     "t": "2026-12-31T20:30:00Z",
     "c": 100.46
    },
    {
     "t": "2026-12-31T21:00:00Z",
     "c": 100.46
    }
   ],
   "entree": 100.3068,
   "stop": 93.27,
   "pl_pct": 0.15
  },
  "SPY": {
   "points": [
    {
     "t": "2026-12-30T14:30:00Z",
     "c": 736.7
    },
    {
     "t": "2026-12-30T14:45:00Z",
     "c": 736.18
    },
    {
     "t": "2026-12-30T15:00:00Z",
     "c": 735.99
    },
    {
     "t": "2026-12-30T15:15:00Z",
     "c": 735.245
    },
    {
     "t": "2026-12-30T15:30:00Z",
     "c": 733.15
    },
    {
     "t": "2026-12-30T15:45:00Z",
     "c": 733.39
    },
    {
     "t": "2026-12-30T16:00:00Z",
     "c": 732.27
    },
    {
     "t": "2026-12-30T16:15:00Z",
     "c": 731.89
    },
    {
     "t": "2026-12-30T16:30:00Z",
     "c": 731.73
    },
    {
     "t": "2026-12-30T16:45:00Z",
     "c": 731.65
    },
    {
     "t": "2026-12-30T17:00:00Z",
     "c": 731.43
    },
    {
     "t": "2026-12-30T17:15:00Z",
     "c": 731.535
    },
    {
     "t": "2026-12-30T17:30:00Z",
     "c": 730.8
    },
    {
     "t": "2026-12-30T17:45:00Z",
     "c": 730
    },
    {
     "t": "2026-12-30T18:00:00Z",
     "c": 729.53
    },
    {
     "t": "2026-12-30T18:15:00Z",
     "c": 729.8
    },
    {
     "t": "2026-12-30T18:30:00Z",
     "c": 729.755
    },
    {
     "t": "2026-12-30T18:45:00Z",
     "c": 728.71
    },
    {
     "t": "2026-12-30T19:00:00Z",
     "c": 728.54
    },
    {
     "t": "2026-12-30T19:15:00Z",
     "c": 727.42
    },
    {
     "t": "2026-12-30T19:30:00Z",
     "c": 727.99
    },
    {
     "t": "2026-12-30T19:45:00Z",
     "c": 728.32
    },
    {
     "t": "2026-12-30T20:00:00Z",
     "c": 727.81
    },
    {
     "t": "2026-12-30T20:15:00Z",
     "c": 729.1
    },
    {
     "t": "2026-12-30T20:30:00Z",
     "c": 729.7
    },
    {
     "t": "2026-12-30T20:45:00Z",
     "c": 729.58
    },
    {
     "t": "2026-12-30T21:15:00Z",
     "c": 729.86
    },
    {
     "t": "2026-12-30T21:30:00Z",
     "c": 729.65
    },
    {
     "t": "2026-12-31T13:45:00Z",
     "c": 727.34
    },
    {
     "t": "2026-12-31T14:00:00Z",
     "c": 727.8
    },
    {
     "t": "2026-12-31T14:30:00Z",
     "c": 725.29
    },
    {
     "t": "2026-12-31T14:45:00Z",
     "c": 727.29
    },
    {
     "t": "2026-12-31T15:00:00Z",
     "c": 726.64
    },
    {
     "t": "2026-12-31T15:15:00Z",
     "c": 725.2
    },
    {
     "t": "2026-12-31T15:30:00Z",
     "c": 723.36
    },
    {
     "t": "2026-12-31T15:45:00Z",
     "c": 723.24
    },
    {
     "t": "2026-12-31T16:00:00Z",
     "c": 722.14
    },
    {
     "t": "2026-12-31T16:15:00Z",
     "c": 720.96
    },
    {
     "t": "2026-12-31T16:30:00Z",
     "c": 721.19
    },
    {
     "t": "2026-12-31T16:45:00Z",
     "c": 721.44
    },
    {
     "t": "2026-12-31T17:00:00Z",
     "c": 720.48
    },
    {
     "t": "2026-12-31T17:15:00Z",
     "c": 720.84
    },
    {
     "t": "2026-12-31T17:30:00Z",
     "c": 719.01
    },
    {
     "t": "2026-12-31T17:45:00Z",
     "c": 720.59
    },
    {
     "t": "2026-12-31T18:00:00Z",
     "c": 719.65
    },
    {
     "t": "2026-12-31T18:15:00Z",
     "c": 720.04
    },
    {
     "t": "2026-12-31T18:30:00Z",
     "c": 720.93
    },
    {
     "t": "2026-12-31T18:45:00Z",
     "c": 720.53
    },
    {
     "t": "2026-12-31T19:00:00Z",
     "c": 720.91
    },
    {
     "t": "2026-12-31T19:15:00Z",
     "c": 721.27
    },
    {
     "t": "2026-12-31T19:30:00Z",
     "c": 720.97
    },
    {
     "t": "2026-12-31T19:45:00Z",
     "c": 721.9
    },
    {
     "t": "2026-12-31T20:00:00Z",
     "c": 722.51
    },
    {
     "t": "2026-12-31T20:15:00Z",
     "c": 723.44
    },
    {
     "t": "2026-12-31T20:30:00Z",
     "c": 722.79
    },
    {
     "t": "2026-12-31T20:45:00Z",
     "c": 723.07
    },
    {
     "t": "2026-12-31T21:15:00Z",
     "c": 722.28
    }
   ],
   "entree": 703.4775,
   "stop": 644.37,
   "pl_pct": 2.83
  }
 },
 "decisions": [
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
  },
  {
   "id": "2026-12-29_2017",
   "timestamp": "2026-12-29T20:17:40.970730+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Marché calme (SPY -0,34 %), sans signal hostile. Le seul mouvement groupé du jour est le transport maritime (CMBT, INSW, DHT, ECO, LPG, SBLK à +3,5 % à +6 %, volume 2 à 3,4x, tous au plus haut de séance), mais aucune news fournie ne l'explique. Côté news, seule JNJ (accord talc, cours pas encore étiré) offre une entrée correcte : MRNA est déjà à +7,5 % avec une amplitude quotidienne supérieure au stop, IONQ et AVAH ont rendu leur gap, et APO baisse malgré une bonne nouvelle.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "Thèse invalidée : la sortie prévue était « si 50 000 $ ne tient pas », le cours est à 47 900 $ (-4,8 %). Les titres du jour sont défavorables (sorties de capitaux record, risque 45 000 $ avec la hausse des taux) ; mieux vaut sortir que subir le stop à 44 300 $.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 10.0,
       "raison": "Vente PARTIELLE de 15 parts sur 25 (environ 1 506 $) pour financer JNJ et CMBT en gardant le cash au-dessus de 15 %. Il reste environ 10 % du portefeuille en SGOV.",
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
       "symbol": "BTC/USD",
       "avis": "vendre",
       "raison": "Thèse invalidée : la sortie prévue à l'achat était « si 50 000 $ ne tient pas », or le cours est à 47 900 $ (-4,8 %). Les titres du jour sont défavorables (sorties de capitaux record, risque 45 000 $ avec la hausse des taux) et l'achat avait été fait à confiance 5 près du plus haut : rien ne justifi"
      },
      {
       "symbol": "SGOV",
       "avis": "garder",
       "raison": "Refuge quasi-cash gardé par défaut : après la vente du BTC, le cash dépasse le minimum de 15 % d'environ 840 $, et aucune idée du jour n'a encore de besoin de financement établi (pétroliers en hausse groupée sans cause connue, MRNA déjà à +7,5 %). C'est la première ligne à vendre dès que le comité r"
      },
      {
       "symbol": "SPY",
       "avis": "garder",
       "raison": "Refuge en gain de 4,65 %, indice calme (-0,34 %), aucun signal de marché hostile. À vendre seulement après SGOV si le desk a besoin de cash."
      },
      {
       "symbol": "IEF",
       "avis": "garder",
       "raison": "Refuge obligataire quasi à l'équilibre (-0,23 %), gardé par défaut. La remontée des taux est à surveiller, mais le repli du jour (-0,19 %) est ordinaire."
      },
      {
       "symbol": "GLD",
       "avis": "garder",
       "raison": "Refuge sans thèse ni limite de durée : le recul du jour (-1,4 %) reste dans l'amplitude normale de l'or et ne justifie pas de sortir. À vendre après SGOV si une idée a besoin de cash."
      }
     ],
     "ventes": [
      {
       "symbol": "BTC/USD",
       "avis": "vendre",
       "raison": "Thèse invalidée : la sortie prévue à l'achat était « si 50 000 $ ne tient pas », or le cours est à 47 900 $ (-4,8 %). Les titres du jour sont défavorables (sorties de capitaux record, risque 45 000 $ avec la hausse des taux) et l'achat avait été fait à confiance 5 près du plus haut : rien ne justifi"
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
       "poids_pct": 10.0,
       "confiance": 8
      },
      {
       "action": "acheter",
       "symbol": "JNJ",
       "poids_pct": 12.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "CMBT",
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
       "confiance": 5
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
        "symbol": "BTC/USD",
        "poids_pct": 0.0,
        "raison": "Thèse invalidée : la sortie prévue était « si 50 000 $ ne tient pas », le cours est à 47 900 $ (-4,8 %). Les titres du jour sont défavorables (sorties de capitaux record, risque 45 000 $ avec la hausse des taux) ; mieux vaut sortir que subir le stop à 44 300 $.",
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
        "poids_pct": 10.0,
        "raison": "Vente PARTIELLE de 15 parts sur 25 (environ 1 506 $) pour financer JNJ et CMBT en gardant le cash au-dessus de 15 %. Il reste environ 10 % du portefeuille en SGOV.",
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
   "id": "2026-12-29_2225",
   "timestamp": "2026-12-29T22:25:37.511404+00:00",
   "president": "claude",
   "declencheur": "réunion d'urgence : WIF/USD +11.1 % en 24 h (seuil crypto : 10 %), Bourse fermée",
   "modeles": null,
   "steps": {
    "decision_commune": {
     "resume": "Le marché crypto est sans direction : BTC est plat sur 7 jours (+0,4 %) et la seule news macro est négative (hausse des taux américains, risque évoqué vers 45 000 $). Aucune crypto de la liste n'a perdu 10 % en 24 h, donc aucun achat de rebond n'est justifié. La seule hausse marquée, WIF (+10,9 %), n'a ni titre de presse ni rang de tendance, un cas où la majorité des hausses baisse ensuite (41 % de gagnants à trois jours). Je n'achète donc rien et je conserve la petite ligne BTC sous son stop fixe.",
     "ordres": []
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "garder",
       "symbol": "BTC/USD",
       "poids_pct": 2.8,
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
   "id": "2026-12-30_0600",
   "timestamp": "2026-12-30T06:00:49.871460+00:00",
   "president": "claude",
   "declencheur": "réunion d'urgence : WIF/USD +12.0 % en 24 h (seuil crypto : 10 %), Bourse fermée",
   "modeles": null,
   "steps": {
    "decision_commune": {
     "resume": "Marché crypto sans direction et plutôt fragile : BTC s'effrite (-0,7 % sur 24 h) sur fond de hausse des taux, avec des titres défavorables (exploit Coinbase de 87,5 M$, fermeture d'ETF par 21Shares, fermeture du prêteur Solana Save). Aucune crypto de la liste n'offre de rebond statistique (aucune baisse de 10 % ou plus), et la seule hausse marquée, WIF à +11,9 %, n'a ni cause identifiée ni vraie tendance de recherche. Je n'achète rien et je conserve BTC.",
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
   "id": "2026-12-30_1410",
   "timestamp": "2026-12-30T14:10:34.500200+00:00",
   "president": "claude",
   "declencheur": "réunion de pré-ouverture — ordres exécutés à la cloche",
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] SPY est plat près de ses plus hauts, à deux séances de la fin d'année, avec peu de liquidité : nos statistiques disent que les hausses déjà faites et les gaps d'ouverture se paient, donc je ne poursuis rien. Le desk n'a aucune ligne en actions : je vends SGOV et le BTC pour ouvrir trois thèses distinctes, modestes et non étirées à l'entrée (flux indiciel sur AVAH, activiste sur FUL, achat d'un grand actionnaire sur UTI), avec limites impératives et un cash d'environ 17 % après opérations. J'écarte ASML (une action dépasse le plafond de 12 %, et aucune réaction visible à la news), SHAZ et ANT (news ambiguës sur des titres à +45/+53 % en 20 séances), RIVN (bonne news sans réaction) et CYPH (hausse sans cause).",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "raison": "Vente des 25 titres (environ 2 510 $) pour financer les trois achats : c'est le refuge à vendre en premier selon le mandat. Les achats ne passent que si cette vente est exécutée.",
       "horizon_jours": 0,
       "confiance": 8,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "La condition de sortie fixée à l'achat (50 000 $ doit tenir) est invalidée depuis plusieurs jours, et l'échéance tombe le 1er janvier, Bourse fermée puis week-end sans surveillance. Je sors à -3 %, près du plus haut de 24 h, plutôt que d'espérer une cassure sans avantage identifié ; cette vente sécurise aussi le plancher de 15 % de cash.",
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
       "symbol": "AVAH",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "FUL",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "UTI",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "GLD",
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
        "symbol": "SGOV",
        "poids_pct": 0.0,
        "raison": "Vente des 25 titres (environ 2 510 $) pour financer les trois achats : c'est le refuge à vendre en premier selon le mandat. Les achats ne passent que si cette vente est exécutée.",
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
        "raison": "La condition de sortie fixée à l'achat (50 000 $ doit tenir) est invalidée depuis plusieurs jours, et l'échéance tombe le 1er janvier, Bourse fermée puis week-end sans surveillance. Je sors à -3 %, près du plus haut de 24 h, plutôt que d'espérer une cassure sans avantage identifié ; cette vente sécurise aussi le plancher de 15 % de cash.",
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
   "id": "2026-12-30_1731",
   "timestamp": "2026-12-30T17:31:12.377062+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-opus-5-5",
    "gpt": "gpt-6.2-sol"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Séance de fin d'année nerveuse : le SPY recule de 0,65 % avant les minutes de la Fed et le pont du Nouvel An. Deux rotations sectorielles se dégagent. La première touche la cybersécurité et le logiciel (TENB, RPD, CVLT) : forte hausse sans aucune news, donc statistiquement fragile. La seconde touche les pétroliers (FRO, ECO, CMBT, TRMD) : tendance de plusieurs jours avec du volume contre un marché baissier. Plusieurs bonnes nouvelles s'accompagnent d'un cours en baisse (ASML, NRG, FUL, KTOS), ce qui est un signal d'évitement. Je retiens les catalyseurs que le prix confirme (ANT, MRNA) et la tendance des pétroliers, financés par SGOV et par la sortie de BTC.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "La condition de sortie fixée le 25/12 (« vendre si 50 000 $ ne tient pas ») est remplie à 48 600 $, soit -3,45 %. Garder exposerait la position deux jours sans surveillance, entre les minutes de la Fed et le pont férié.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 0.0,
       "raison": "C'est le premier refuge à vendre pour financer trois vraies positions. Le desk n'en détient aucune, contre 3 à 6 visées par le mandat. Vente quasi neutre en coût.",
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
       "raison": "L'achat du 25/12 avait une condition de sortie explicite : vendre si 50 000 $ ne tient pas. BTC cote 48 600 $, à -3,45 %, et les minutes de la Fed ainsi que le pont du Nouvel An imposeraient de porter la position deux jours sans surveillance. La thèse est invalidée par son propre critère : on solde."
      },
      {
       "symbol": "SGOV",
       "avis": "vendre",
       "raison": "Le desk n'a aucune vraie position et seulement environ 555 $ de cash disponible au-dessus du plancher de 15 %. Le mandat vise 3 à 6 positions et des idées sont à l'étude (ANT, armateurs, TENB) : SGOV est le premier refuge à vendre pour les financer. C'est du quasi-cash, donc la vente ne coûte rien m"
      },
      {
       "symbol": "SPY",
       "avis": "garder",
       "raison": "Refuge actions à +3,98 %, sans thèse à invalider. Le repli du jour (-0,65 %) est ordinaire. On garde par défaut : il ne sera vendu qu'après SGOV si une autre idée l'exige."
      },
      {
       "symbol": "IEF",
       "avis": "garder",
       "raison": "Refuge obligataire quasi à l'équilibre (-0,18 %), stable aujourd'hui. Il diversifie la poche refuge face à un marché actions un peu nerveux."
      },
      {
       "symbol": "GLD",
       "avis": "garder",
       "raison": "Refuge or à -2,38 %, sans limite de durée ni thèse à invalider. On le garde comme diversification, plafond de 10 % respecté."
      }
     ],
     "ventes": [
      {
       "symbol": "BTC/USD",
       "avis": "vendre",
       "raison": "L'achat du 25/12 avait une condition de sortie explicite : vendre si 50 000 $ ne tient pas. BTC cote 48 600 $, à -3,45 %, et les minutes de la Fed ainsi que le pont du Nouvel An imposeraient de porter la position deux jours sans surveillance. La thèse est invalidée par son propre critère : on solde."
      },
      {
       "symbol": "SGOV",
       "avis": "vendre",
       "raison": "Le desk n'a aucune vraie position et seulement environ 555 $ de cash disponible au-dessus du plancher de 15 %. Le mandat vise 3 à 6 positions et des idées sont à l'étude (ANT, armateurs, TENB) : SGOV est le premier refuge à vendre pour les financer. C'est du quasi-cash, donc la vente ne coûte rien m"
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
       "poids_pct": 0.0,
       "confiance": 7
      },
      {
       "action": "acheter",
       "symbol": "ANT",
       "poids_pct": 11.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "FRO",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "MRNA",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 28.6,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 14.2,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 9.4,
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
        "raison": "La condition de sortie fixée le 25/12 (« vendre si 50 000 $ ne tient pas ») est remplie à 48 600 $, soit -3,45 %. Garder exposerait la position deux jours sans surveillance, entre les minutes de la Fed et le pont férié.",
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
        "raison": "C'est le premier refuge à vendre pour financer trois vraies positions. Le desk n'en détient aucune, contre 3 à 6 visées par le mandat. Vente quasi neutre en coût.",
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
   "id": "2026-12-30_2016",
   "timestamp": "2026-12-30T20:16:46.561565+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Séance nerveuse : SPY à -1,1 %, collé à son plus bas, sans cause fournie au dossier, à la veille du dernier jour de l'année. Je n'achète que deux titres qui ont à la fois une news datée du jour et un cours qui résiste à la baisse (CME, KTOS), financés par SGOV. J'écarte les bonnes nouvelles vendues par le marché (SHAZ -8,6 % et NRG -3,8 % depuis l'ouverture), les hausses sans cause (cybersécurité S/PANW/CVLT/GEN, pétroliers FRO/ECO/CMBT/TRMD, ABT, JBS, ULCC) et ASML, dont la commande SK Hynix n'a produit ni gap ni volume.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "La condition de sortie fixée à l'achat (« si 50 000 $ ne tient pas ») est remplie à 48 363 $. L'échéance tombe pendant le pont du 1er janvier, sans surveillance, et l'achat de crypto n'a plus d'avantage statistique à 7 jours.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 7.0,
       "raison": "Vente PARTIELLE : 18 parts sur 25, pour ramener la ligne à environ 7 % et financer CME et KTOS. Le cash resterait vers 17-20 %, au-dessus du minimum de 15 %.",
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
       "poids_pct": 7.0,
       "confiance": 8
      },
      {
       "action": "acheter",
       "symbol": "CME",
       "poids_pct": 11.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "KTOS",
       "poids_pct": 10.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 28.5,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 14.0,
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
        "symbol": "BTC/USD",
        "poids_pct": 0.0,
        "raison": "La condition de sortie fixée à l'achat (« si 50 000 $ ne tient pas ») est remplie à 48 363 $. L'échéance tombe pendant le pont du 1er janvier, sans surveillance, et l'achat de crypto n'a plus d'avantage statistique à 7 jours.",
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
        "poids_pct": 7.0,
        "raison": "Vente PARTIELLE : 18 parts sur 25, pour ramener la ligne à environ 7 % et financer CME et KTOS. Le cash resterait vers 17-20 %, au-dessus du minimum de 15 %.",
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
   "id": "2026-12-31_0600",
   "timestamp": "2026-12-31T06:00:43.069537+00:00",
   "president": "claude",
   "declencheur": "réunion d'urgence : XTZ/USD +10.0 % en 24 h (seuil crypto : 10 %), Bourse fermée",
   "modeles": null,
   "steps": {
    "decision_commune": {
     "resume": "Bitcoin repasse au-dessus de 51K grâce à une liquidation de 350 M$ de positions short, alors que le contexte macro est hostile (minutes du FOMC très restrictives, Fed évoquant des hausses de taux plus fortes, Nasdaq en baisse). Les altcoins de la liste (XTZ, UNI, AAVE, BAT) montent de 7 à 10% sans cause identifiée et cotent près de leurs plus hauts, or l'historique fourni montre que ces hausses se retournent le plus souvent. Je n'achète donc rien et je conserve le BTC déjà détenu, sans le renforcer.",
     "ordres": []
    },
    "analyse_claude": {
     "propositions": [
      {
       "action": "garder",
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
   "id": "2026-12-31_1409",
   "timestamp": "2026-12-31T14:09:16.845343+00:00",
   "president": "claude",
   "declencheur": "réunion de pré-ouverture — ordres exécutés à la cloche",
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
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
   "id": "2026-12-31_1413",
   "timestamp": "2026-12-31T14:13:46.988148+00:00",
   "president": "claude",
   "declencheur": "réunion de pré-ouverture — ordres exécutés à la cloche",
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Dernière séance de l'année avant trois jours de fermeture, dans un marché qui s'effrite (SPY -0,24 % en pré-ouverture) et avec une Fed qui évoque des hausses de taux plus fortes : IEF recule, l'or monte, et l'énergie tient (OXY +4 %, IMO +5,3 %, TRMD +7,5 % sur 5 séances, TS au plus haut de 20 séances). Je sors BTC et IEF, je garde SGOV, et j'ouvre deux lignes non étirées, OXY et ABT, car les statistiques du desk pénalisent les achats de titres déjà montés. J'écarte CYPH et PLAY (verticales sans cause documentée), CVLT, QLYS, AVPT et FSLY (+25 % en 20 séances), NRG (pic à 112 $ puis clôture au plus bas malgré la news) et CAI (entrée en indice sans date d'effet, le gap paie déjà la prime). Je n'ai pas de troisième idée à confiance 6, donc je ne force pas.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "J'encaisse +1,27 % : la hausse vient d'une liquidation de shorts, les adresses actives sont au plus bas depuis 2019 et la Fed durcit le ton. L'échéance approche et je ne veux pas porter cette ligne trois jours sans surveillance sur une thèse d'entrée déjà faible.",
       "horizon_jours": 0,
       "confiance": 7,
       "categorie": "prise_de_profit"
      },
      {
       "action": "vendre",
       "symbol": "IEF",
       "poids_pct": 0.0,
       "raison": "Le Trésor 7-10 ans est le refuge directement touché par le discours Fed (-0,48 % en pré-ouverture, -0,78 % depuis l'entrée) et il ne protège plus quand actions et obligations baissent ensemble. Je déroge à « SGOV en premier » parce que SGOV est justement le refuge adapté à ce contexte ; cette vente finance OXY et ABT.",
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
       "symbol": "BTC/USD",
       "avis": "vendre",
       "raison": "J'encaisse +1,27 % : la hausse vient d'une liquidation de shorts (350 M$), alors que les adresses actives sont au plus bas depuis 2019 et que la Fed évoque des hausses de taux plus fortes. L'achat du 25/12 était déjà jugé faible (confiance 5, news du 24/12 épuisées) et un week-end férié de trois jou"
      },
      {
       "symbol": "SGOV",
       "avis": "garder",
       "raison": "Cash parqué, gardé par défaut : aucune idée du jour ne me paraît assez nette pour le mobiliser (statistiques du desk négatives sur tous les types d'achat, dernière séance de l'année). Après la vente de BTC, il reste environ 860 $ de cash libre au-dessus du minimum de 15 % ; si le comité valide une i"
      },
      {
       "symbol": "SPY",
       "avis": "garder",
       "raison": "Refuge actions à +3,5 %, marché en léger repli (-0,24 %) sans signal hostile. Je le garde par défaut ; il ne serait vendu qu'après SGOV si le desk avait besoin de cash."
      },
      {
       "symbol": "IEF",
       "avis": "garder",
       "raison": "Refuge obligataire gardé par défaut malgré -0,78 %. À surveiller : le discours de la Fed sur des hausses de taux plus fortes pèse sur la duration, et ce serait le refuge à alléger après SGOV si la baisse s'accentue."
      },
      {
       "symbol": "GLD",
       "avis": "garder",
       "raison": "Refuge or proche de l'équilibre (-0,5 %), en hausse ce jour : il diversifie face à un discours Fed plus dur et à l'inflation qui stagne. Je le garde par défaut, sans besoin de cash qui justifie de le vendre."
      }
     ],
     "ventes": [
      {
       "symbol": "BTC/USD",
       "avis": "vendre",
       "raison": "J'encaisse +1,27 % : la hausse vient d'une liquidation de shorts (350 M$), alors que les adresses actives sont au plus bas depuis 2019 et que la Fed évoque des hausses de taux plus fortes. L'achat du 25/12 était déjà jugé faible (confiance 5, news du 24/12 épuisées) et un week-end férié de trois jou"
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
       "symbol": "IEF",
       "poids_pct": 0.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "OXY",
       "poids_pct": 11.0,
       "confiance": 6
      },
      {
       "action": "acheter",
       "symbol": "ABT",
       "poids_pct": 11.0,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "SGOV",
       "poids_pct": 24.5,
       "confiance": 8
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 28.4,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 9.6,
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
        "symbol": "BTC/USD",
        "poids_pct": 0.0,
        "raison": "J'encaisse +1,27 % : la hausse vient d'une liquidation de shorts, les adresses actives sont au plus bas depuis 2019 et la Fed durcit le ton. L'échéance approche et je ne veux pas porter cette ligne trois jours sans surveillance sur une thèse d'entrée déjà faible.",
        "horizon_jours": 0,
        "confiance": 7,
        "categorie": "prise_de_profit"
       },
       "raison": "risk manager indisponible"
      },
      {
       "ordre": {
        "action": "vendre",
        "symbol": "IEF",
        "poids_pct": 0.0,
        "raison": "Le Trésor 7-10 ans est le refuge directement touché par le discours Fed (-0,48 % en pré-ouverture, -0,78 % depuis l'entrée) et il ne protège plus quand actions et obligations baissent ensemble. Je déroge à « SGOV en premier » parce que SGOV est justement le refuge adapté à ce contexte ; cette vente finance OXY et ABT.",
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
   "id": "2026-12-31_1731",
   "timestamp": "2026-12-31T17:31:18.709696+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-opus-5-5",
    "gpt": "gpt-6.2-sol"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Dernière séance de 2026 en mode risk-off : SPY à -1,24 %, au plus bas du jour, avec un jour férié devant nous (1er janvier). Les hausses du jour sont de deux sortes. Les cuivres (SCCO, ERO) ont ouvert en gap puis rendu une partie du gain. Les agri et transporteurs (BG, CHRW, ZIM) montent sans cause identifiée. Les bonnes nouvelles affichées sur PLTR, XEL et PTEN coïncident avec un cours en baisse, ce que nos leçons classent en signal d'évitement. Nos statistiques montrent aussi que la sélection sous-performe le marché à J+3 et J+7, même quand elle a été achetée. Je privilégie donc deux défensives à catalyseur et à force relative (ABT, CME), financées par SGOV et la sortie de BTC. Les refuges restent en place : marché nerveux, donc SGOV et IEF maintenus à côté de SPY.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "Achat du 25/12 sans thèse (confiance 5, acheté sur une alerte BAT), à -2,3 % et proche de l'échéance. Adresses actives au plus bas depuis 2019, avis Sonnet à 1 et longue période sans surveillance (férié puis week-end) : on solde.",
       "horizon_jours": 0,
       "confiance": 6,
       "categorie": "autre"
      },
      {
       "action": "vendre",
       "symbol": "SGOV",
       "poids_pct": 11.0,
       "raison": "Vendre environ 14 parts (~1 400 $) pour financer ABT et CME. SGOV reste autour de 11 % du portefeuille, et le cash reste au-dessus de 15 %.",
       "horizon_jours": 0,
       "confiance": 7,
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
       "poids_pct": 11.0,
       "confiance": 7
      },
      {
       "action": "acheter",
       "symbol": "ABT",
       "poids_pct": 11.0,
       "confiance": 5
      },
      {
       "action": "acheter",
       "symbol": "CME",
       "poids_pct": 10.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 28.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 14.0,
       "confiance": 5
      },
      {
       "action": "garder",
       "symbol": "GLD",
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
        "raison": "Achat du 25/12 sans thèse (confiance 5, acheté sur une alerte BAT), à -2,3 % et proche de l'échéance. Adresses actives au plus bas depuis 2019, avis Sonnet à 1 et longue période sans surveillance (férié puis week-end) : on solde.",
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
        "poids_pct": 11.0,
        "raison": "Vendre environ 14 parts (~1 400 $) pour financer ABT et CME. SGOV reste autour de 11 % du portefeuille, et le cash reste au-dessus de 15 %.",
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
   "id": "2026-12-31_2019",
   "timestamp": "2026-12-31T20:19:36.802402+00:00",
   "president": "claude",
   "declencheur": null,
   "modeles": {
    "claude": "claude-fable-5-2",
    "gpt": "gpt-6.3-astra"
   },
   "steps": {
    "decision_commune": {
     "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Dernière séance de l'année sous tension : SPY à -0,9 %, forte baisse des obligations (IEF -0,95 %), droits de douane sur le cuivre et frappes sur l'Iran à l'étude, avant trois jours sans Bourse. Aucun achat ne dépasse la confiance 5, donc je m'abstiens : les cuivres (SCCO, ERO, TECK) ont une cause identifiée mais toute leur hausse est dans le gap et ils refluent depuis l'ouverture, les hausses en séance (CHRW, OLN, WEN, BG) n'ont pas de cause connue, et les bonnes nouvelles (XEL, ABT, RTX, PLTR) sont accueillies par des cours en baisse. Je vends BTC et je garde les refuges ; le cash remonte vers 23 %, excédent assumé car SGOV, GLD et SPY sont à leurs plafonds et je ne veux pas rajouter d'IEF. À revoir lundi : TECK et ERO si le gap tient, RTX si le risque Iran se concrétise.",
     "ordres": [
      {
       "action": "vendre",
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "La condition de sortie posée à l'entrée (« si 50 000 $ ne tient pas ») est remplie : 49 200 $, à -4,2 % du plus haut de 24 h, avec des adresses actives au plus bas et l'échéance de 7 jours atteinte. Je ne veux pas la porter trois jours sans surveillance avec le risque Iran et la tension obligataire.",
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
       "raison": "La condition de sortie fixée à l'entrée (« si 50 000 $ ne tient pas ») est remplie : cours à 49 211 $, à -4,2 % du plus haut de 24 h, sur fond de krach obligataire et d'adresses actives au plus bas depuis 2019. La position arrive à son échéance de 7 jours sans dynamique, et le desk ne se réunira pas"
      },
      {
       "symbol": "SGOV",
       "avis": "garder",
       "raison": "Refuge monétaire stable et seul vrai quasi-cash du portefeuille, utile dans un marché nerveux. C'est le premier à vendre si le desk finance une idée du jour, le cash libre au-dessus du plancher de 15 % étant faible."
      },
      {
       "symbol": "IEF",
       "avis": "garder",
       "raison": "Refuge gardé par défaut malgré une séance obligataire très mauvaise (-0,95 %) ; la ligne ne pèse que 14 % et reste loin de son stop. C'est le deuxième refuge à vendre après SGOV si le desk a besoin de cash, et à réexaminer si la débâcle obligataire se prolonge."
      },
      {
       "symbol": "GLD",
       "avis": "garder",
       "raison": "Refuge gardé par défaut : l'or monte de 1,65 % aujourd'hui et joue son rôle de couverture face au risque géopolitique (Iran) et au stress obligataire. Ligne sous le plafond de 10 %."
      },
      {
       "symbol": "SPY",
       "avis": "garder",
       "raison": "Refuge actions en gain de 2,8 %, gardé par défaut : un repli de 0,9 % en dernière séance de l'année ne justifie pas à lui seul de sortir de l'indice. Vendable après SGOV si une vraie idée demande du cash."
      }
     ],
     "ventes": [
      {
       "symbol": "BTC/USD",
       "avis": "vendre",
       "raison": "La condition de sortie fixée à l'entrée (« si 50 000 $ ne tient pas ») est remplie : cours à 49 211 $, à -4,2 % du plus haut de 24 h, sur fond de krach obligataire et d'adresses actives au plus bas depuis 2019. La position arrive à son échéance de 7 jours sans dynamique, et le desk ne se réunira pas"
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
       "action": "garder",
       "symbol": "SGOV",
       "poids_pct": 24.6,
       "confiance": 8
      },
      {
       "action": "garder",
       "symbol": "SPY",
       "poids_pct": 28.3,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "GLD",
       "poids_pct": 9.6,
       "confiance": 6
      },
      {
       "action": "garder",
       "symbol": "IEF",
       "poids_pct": 14.1,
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
        "raison": "La condition de sortie posée à l'entrée (« si 50 000 $ ne tient pas ») est remplie : 49 200 $, à -4,2 % du plus haut de 24 h, avec des adresses actives au plus bas et l'échéance de 7 jours atteinte. Je ne veux pas la porter trois jours sans surveillance avec le risque Iran et la tension obligataire.",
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
  }
 ],
 "societes": {
  "BTC/USD": "Monnaie numérique décentralisée, échangée sans banque centrale ni intermédiaire",
  "GLD": "Fonds qui détient de l'or physique et suit son cours",
  "IEF": "Fonds qui suit des obligations du Trésor américain à 7-10 ans",
  "SGOV": "Fonds qui suit des bons du Trésor américain à très court terme",
  "SPY": "Fonds qui suit les 500 plus grandes entreprises américaines",
  "CTRI": "Services d'infrastructure pour réseaux de gaz et d'électricité",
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
  "PSX": "Raffine du pétrole, vend carburants et produits chimiques",
  "ALM": "Extrait du tungstène, un métal utilisé dans l'outillage et l'industrie",
  "JNJ": "Fabrique des médicaments et des dispositifs médicaux pour hôpitaux et patients",
  "CMBT": "Armateur de navires pour transporter pétrole, gaz et vrac maritime",
  "FUL": "Fabrique des colles, adhésifs et mastics industriels",
  "UTI": "Écoles privées formant des techniciens automobiles, diesel et motos",
  "ANT": "Entreprise d'intelligence artificielle, secteur technologique",
  "FRO": "Exploite une flotte de pétroliers transportant pétrole brut et produits raffinés",
  "MRNA": "Développe des vaccins et traitements à base d'ARN messager",
  "CME": "Exploite des bourses de produits dérivés et de matières premières",
  "KTOS": "Fabrique des drones militaires, cibles aériennes et systèmes de défense",
  "OXY": "Produit du pétrole et du gaz naturel, exploite aussi une branche chimique",
  "ABT": "Fabrique des appareils médicaux, tests de diagnostic, produits nutritionnels et médicament"
 },
 "veille": [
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
  },
  {
   "t": "2026-12-29T20:26:09.512628+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Mouvements de titres suivis ≥5% : QMCO +8,54 %, IONQ +7,68 %, MRNA +7,49 %, INSW +5,86 %, BCO +5,01 %. SGLY (+25,7 %) n'a pas de news identifiable."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la réunion d'il y a 8 minutes. BTC (-2,2 % sur la journée) reste loin du seuil crypto de 10 %, et le recul de GLD (-1,4 %) est ordinaire. Côté opportunités, MRNA (+7,5 %, victoire en appel sur un brevet) n'atteint pas 8 %. IONQ est à plat depuis l'ouverture et SGLY (+25,7 % sur le jour) est à -7 % depuis l'ouverture, sans news. Aucun résultat imminent ni aucune consigne du comité."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T20:40:52.859467+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la réunion d'il y a 23 min : BTC -2,24% (seuil crypto 10%), GLD -1,38%, SPY -0,33%. Aucun résultat imminent ni consigne remplie. MRNA (+7,16% depuis l'ouverture, victoire en appel) reste sous le seuil de 8%, et IONQ (+0,6% depuis l'ouverture) et SGLY (-7,68%) ont fait leur mouvement avant l'ouverture."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-29T20:56:00.385153+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : IONQ (candidat scanner hors portefeuille) à +8,21 % avec une raison identifiable dans les news (entrée au S&P MidCap 400)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "IONQ (+8,2 % sur le jour) est à seulement +0,2 % depuis l'ouverture : le mouvement s'est fait pendant la nuit et n'est plus accessible. Le catalyseur (entrée au S&P MidCap 400) est mineur et déjà connu depuis la veille. Aucune position du portefeuille ne bouge de ±3 % : BTC est à -2,1 % sur 24 h, loin du seuil crypto de 10 %. Aucun résultat imminent, et la réunion date de 38 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-29T22:25:37.416424+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "réveil crypto : WIF/USD +11.1 % en 24 h"
  },
  {
   "t": "2026-12-30T06:00:49.814389+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "réveil crypto : WIF/USD +12.0 % en 24 h"
  },
  {
   "t": "2026-12-30T14:40:35.750060+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de façon notable depuis la réunion d'il y a 30 min : SPY est stable, BTC fait +1,28 % sur le jour (seuil crypto de 10 %), et il n'y a pas de résultat imminent. Les gros mouvements du scanner (SGLY, CYPH, OKTA, USAR) n'ont aucun catalyseur clair dans les news, et leur gain est déjà en bonne partie fait avant l'ouverture."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-30T14:55:45.339838+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CYPH +19,79 % sur la journée sans news identifiée, et USAR -6,22 % (titre suivi, mouvement ≥5 %)"
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % depuis la réunion d'il y a 45 min (SPY +0,03 %, BTC +2,24 % sur 24 h, sous le seuil crypto de 10 %), et aucun résultat imminent. CYPH (+11 % depuis l'ouverture, sans news) et USAR (-6 %, non détenu) ne justifient pas de réveil, et les autres candidats ont fait leur mouvement avant l'ouverture ou n'ont pas de catalyseur clair."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T15:10:48.516621+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CYPH en hausse de +26,06 % sur la journée (+16,88 % depuis l'ouverture) et USAR en baisse de -6,01 %, deux titres suivis dépassant le seuil de ±5 %. Opportunité possible : RBRK (+10,33 %, notes Morgan Stanley)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % (SPY -0,02 %, BTC +2,3 % sous le seuil crypto de 10 %, GLD/IEF/SGOV stables), aucun résultat imminent et le marché est calme. CYPH (+16,9 % depuis l'ouverture) n'a pas de catalyseur clair dans les news et reproduit le cas du 29/12 déjà vu. RBRK n'a qu'une note Morgan Stanley datée du 17/12, ce qui n'est pas un catalyseur frais. USAR n'est pas détenu."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T15:25:44.065744+00:00",
   "haiku": {
    "suspect": true,
    "raison": "USAR baisse de -7,18 % sur la journée (titre suivi, seuil ±5 % dépassé). CYPH, candidat scanner hors portefeuille, progresse de +21,57 % avec une raison identifiable dans les news (trésorerie Zcash et production minière)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille (BTC, GLD, IEF, SGOV, SPY) ne bouge de ±3 % sur la journée, aucun résultat imminent, et USAR n'est pas portée. CYPH fait +21,6 % (+12,7 % depuis l'ouverture), mais les news datent du 9 et du 16/12 : le catalyseur du jour n'est pas clair, et la réunion date de 75 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T15:40:48.844399+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de façon notable : SPY -0,32 %, GLD, IEF et SGOV stables, et BTC (+1,74 % sur le jour) reste très loin du seuil crypto de 10 %. Aucun résultat imminent ni consigne du comité. Les candidats du scanner (DFLI, CYPH, SGLY) n'ont aucun catalyseur clair dans les news, qui sont anciennes ou sans rapport, donc pas d'opportunité exceptionnelle."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-30T15:55:52.132407+00:00",
   "haiku": {
    "suspect": true,
    "raison": "USAR recule de -7,8% (titre suivi, seuil ±5%). CYPH bondit de +27,8% sur le scanner, avec une raison identifiable dans les news (trésorerie Zcash, split inversé 1 pour 10)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille (BTC, GLD, IEF, SGOV, SPY) ne bouge de ±3 %, aucun résultat n'est imminent et le marché est calme. USAR est suivie mais non détenue. CYPH (+18,5 % depuis l'ouverture) n'a pas de catalyseur du jour : ses news datent des 9 et 16 décembre (split inversé, trésorerie Zcash) et n'expliquent pas la hausse. Les autres candidats du scanner n'ont pas de news clair, et la dernière réunion date de 105 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T16:10:45.255911+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité scanner : USAR chute de -8,84 % (hors portefeuille) sur une raison identifiable, l'extension de la trêve commerciale US-Chine. CYPH (+24,44 %) et JLHL (+40,2 %) sont aussi des candidats à fort mouvement."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la dernière réunion, il y a 120 min (BTC +1,6%, SPY -0,5%, GLD -0,3%), et aucun résultat n'est imminent ni aucune consigne du comité. Côté scanner, USAR (-8,84%, hors portefeuille) baisse sur une news du 24/12, donc non fraîche, et sa baisse est une chute, pas une opportunité d'achat. JLHL (-7,6% depuis l'ouverture) et SGLY (-10,2%) ont fait leur mouvement pendant la nuit. CYPH (+15% depuis l'ouverture) n'a aucun catalyseur clair, seulement une news du 16/12 : c'est le profil « hausse sans cause » dont la mémoire montre qu'il se retourne."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T16:25:51.567236+00:00",
   "haiku": {
    "suspect": true,
    "raison": "CYPH (+27,37 %, hors portefeuille) bouge fortement avec une raison identifiable dans les news (trésorerie Zcash, split 1-pour-10) : opportunité scanner. USAR (-8,29 %) franchit aussi le seuil de ±5 % sur un titre suivi."
   },
   "sonnet": {
    "reveil": false,
    "raison": "CYPH (+27 %, +18 % depuis l'ouverture) n'est pas en portefeuille et ses seules news datent du 9 et du 16/12 (split, trésorerie Zcash). Il n'y a donc pas de catalyseur clair du jour, et le dossier montre qu'un titre sans cause nette retombe souvent. USAR (-8 %) n'est pas détenu et n'a qu'une note d'analyste positive. Aucune position ne bouge de ±3 % depuis la dernière réunion, il n'y a aucun résultat imminent, et le marché est calme (SPY -0,56 %)."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T16:40:37.793435+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la dernière réunion (SPY -0,59%, GLD -0,44%, BTC +1,43% sur 24 h, loin du seuil crypto de 10%) et aucun résultat n'est imminent. CYPH (+16% depuis l'ouverture) n'a aucun catalyseur clair dans les news, qui datent du 9 et du 16/12. Les autres candidats (S, BB, RBRK, OKTA) n'ont que des news mineures. Rien ne justifie un réveil hors planning."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-30T16:55:45.634866+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité scanner : CYPH +25,44 % (rapport sur ses avoirs en Zcash, split inverse 1-pour-10) et USAR -8,15 % (repli après la prolongation de la trêve commerciale US-Chine), tous deux hors portefeuille avec une raison identifiable dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la dernière réunion (SPY -0,6 %, GLD -0,5 %, BTC +1,3 % sur le jour, loin du seuil crypto de 10 %), et aucun résultat ni consigne du comité n'est en jeu. CYPH (+25 %, +16 % depuis l'ouverture) n'a pas de catalyseur clair du jour : ses news datent du 9 et du 16/12, et le même titre avait déjà bougé sans cause le 29/12. USAR est en baisse (-8 %) et hors portefeuille, donc ce n'est pas une opportunité d'achat ; le comité les verra à sa prochaine réunion fixe."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T17:10:41.337967+00:00",
   "haiku": {
    "suspect": true,
    "raison": "USAR (suivi, hors portefeuille) chute de -8,98 % en séance, au-delà du seuil de ±5 %. CYPH (candidat scanner) bondit de +25,81 % avec une raison identifiable dans les news (split inversé 1 pour 10, holdings Zcash), au-delà du seuil de ±8 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % (SPY -0,64 %, GLD -0,6 %, BTC +1,31 %), aucun résultat imminent ni consigne du comité. CYPH (+25,8 %) n'a pas de catalyseur frais : le split inversé date du 9/12 et la news Zcash du 16/12, déjà vus lors du pic du 29/12. USAR n'est pas en portefeuille."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T17:25:41.692100+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Titres suivis en mouvement de plus de 5% : CYPH (+27,6%) et USAR (-9,0%). Opportunités scanner avec raison identifiable : CYPH, RBRK (+11,6%, note Morgan Stanley), OKTA (+8,6%, initiation BofA)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la dernière réunion, il y a 195 min : SPY -0,61 %, GLD -0,7 %, BTC +1,14 % sur 24 h, très loin du seuil crypto de 10 %. CYPH (+18 % depuis l'ouverture) n'a aucune news du jour : la dernière date du 16/12, et un cas identique du 29/12 est déjà en mémoire. RBRK et OKTA reposent sur des notes d'analystes anciennes (17 et 24/12) et ont déjà fait leur mouvement. Aucun résultat imminent, aucune consigne du comité remplie."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T17:40:41.611873+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne franchit un seuil depuis la réunion tenue il y a 9 minutes. BTC est à +1,1 % sur la journée, très loin du seuil crypto de 10 %. Aucun résultat n'est imminent. CYPH (+18 % depuis l'ouverture) n'a aucun catalyseur clair, ses seules news datant du 9 et du 16/12. Pour S et RBRK, les news ne sont pas un catalyseur, et le mouvement de JLHL s'est fait avant l'ouverture."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-30T17:55:44.092265+00:00",
   "haiku": {
    "suspect": true,
    "raison": "TENB +6,2 % avec news de rachat (Frontrunner to Acquire Novee), et candidats scanner à mouvement ≥8 % avec raison identifiable : CYPH +27,6 % (treasury Zcash, split) et RBRK +11,2 % (Morgan Stanley Buy)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille (BTC, GLD, IEF, SGOV, SPY) ne bouge de ±3 % depuis la réunion d'il y a 24 min, et SPY perd 0,82 %. Les candidats CYPH (+27,6 %) et RBRK (+11,2 %) n'ont pas de catalyseur clair daté d'aujourd'hui : leurs news datent du 9 et du 17/12, et le Buy de Morgan Stanley est seulement maintenu. TENB n'est pas porté."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T18:10:54.687897+00:00",
   "haiku": {
    "suspect": true,
    "raison": "TENB +6,26 % avec une news de rachat potentiel (Novee), CVLT +5,7 % et RPD +6,81 % sur des titres suivis, et CYPH +29,7 % hors portefeuille avec une raison identifiable (trésorerie Zcash, split)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % depuis la dernière réunion, il y a 40 minutes. BTC est à +0,63 % sur le jour, très loin du seuil crypto de 10 %. SPY est à -0,8 %, ce qui n'est pas un décrochage. TENB, CVLT et RPD ne sont pas en portefeuille. CYPH (+20 % depuis l'ouverture) n'a aucun catalyseur du jour : ses seules news datent des 9 et 16 décembre, et les leçons du desk montrent que ce type de hausse se retourne souvent. Aucun résultat imminent ni consigne du comité n'est en jeu."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T18:25:47.719454+00:00",
   "haiku": {
    "suspect": true,
    "raison": "TENB +6,43 % sur un titre suivi, avec une news de rachat potentiel (frontrunner to acquire Novee). CVLT +5,66 %. Candidats scanner CYPH +25 % et RBRK +11 % avec news identifiables."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille (BTC, GLD, IEF, SGOV, SPY) ne bouge de ±3 % depuis la réunion d'il y a 55 minutes, SPY à -0,89 % sur le jour et aucun filet n'est menacé. CYPH (+25 %) et RBRK (+11 %) n'ont pas de catalyseur clair : les news datent du 9, 16 et 17/12 (split inversé, rating maintenu). TENB et CVLT ne sont pas portés, sa rumeur de rachat date du 27/12 et aucun résultat n'est imminent."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T18:40:42.449709+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de façon notable depuis la dernière réunion (il y a 69 min) : SPY -0,84 %, GLD -0,57 %, IEF stable, et BTC +0,77 % sur la journée, très loin du seuil crypto de 10 %. Aucun résultat imminent, aucun filet proche. JLHL (+63 %) et CYPH (+17,9 % depuis l'ouverture) n'ont aucun catalyseur clair dans les news (celles de CYPH datent de décembre), donc pas d'opportunité exceptionnelle."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-30T18:55:50.002579+00:00",
   "haiku": {
    "suspect": true,
    "raison": "TENB +5,86 % (titre suivi, seuil ±5 % atteint) et news d'acquisition potentielle (Frontrunner to Acquire Novee). Également RPD +6,07 % et CVLT +5,70 % (titres suivis, ±5 % atteints). Opportunités scanner : CYPH +26,37 % (news : treasury Zcash, reverse split) et RBRK +10,62 % (relèvement Morgan Stanley)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % sur le jour (SPY -1,01 %, GLD -0,49 %, BTC +0,57 % sur 24 h) et le marché ne décroche pas. CYPH et RBRK n'ont pas de catalyseur frais : les news datent des 9, 16 et 17/12 et RBRK n'est qu'une note « maintient Buy ». Leur gain accessible depuis l'ouverture est limité (+17 % et +4,9 %), et TENB, RPD et CVLT ne sont pas en portefeuille. Pas de résultats imminents ni de consigne du comité remplie."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T19:10:44.143260+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Titres suivis en mouvement de +5% ou plus (CVLT +5,79 %, RPD +5,76 %, TENB +6,13 %). TENB est aussi cité comme candidat rapproché à une acquisition (fusion). Opportunité scanner : CYPH +26,62 % avec une raison identifiable dans les news (trésorerie Zcash, split inverse)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3% sur la journée (SPY -1,01 %, BTC +0,46 %, GLD -0,35 %, IEF et SGOV stables), aucun résultat imminent, et les filets sont loin. CYPH (+17,4 % depuis l'ouverture) n'a pas de catalyseur frais : ses news datent du 9 et du 16/12, et le même titre avait déjà flambé sans cause le 29/12. Les autres titres suivis à +5-6 % (CVLT, RPD, TENB) n'ont pas de news majeure ni de position associée, donc on dort."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T19:25:49.608866+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Titres suivis en hausse de plus de 5% sur la journée (CVLT +5,34 %, TENB +5,32 %, RPD +5,32 %). TENB est aussi cité comme candidat au rachat d'une startup (Novee). Opportunités du scanner au-dessus de 8 % avec raison identifiable dans les news : CYPH +26 %, BB +11 %, RBRK +9,8 %, S +8,8 %, USAR -9,6 %, ASTS -8,3 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position n'approche ±3 % depuis la dernière réunion (SPY -1,19 % sur le jour, GLD -0,39 %, BTC +0,35 % sur 24 h, loin du seuil crypto de 10 %), pas de résultat imminent ni de consigne du comité, et le marché ne décroche pas. Les mouvements du scanner (CYPH, BB, RBRK, S) n'ont pas de catalyseur clair dans les news : dépêches anciennes ou sans rapport (rachat d'action, vote d'assemblée, note d'analyste maintenue). USAR et ASTS reculent même sur leurs bonnes nouvelles, ce qui est un signal d'évitement."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T19:40:42.577143+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la dernière réunion (SPY -1,2 %, GLD -0,5 %, BTC +0,4 % sur la journée, très loin du seuil crypto de 10 %), et le marché ne décroche pas. Les gros mouvements du scanner (JLHL, CYPH) n'ont aucun catalyseur clair dans les news, et aucun résultat n'est imminent."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-30T19:55:44.482297+00:00",
   "haiku": {
    "suspect": true,
    "raison": "RPD (+5,32 %) et TENB (+5,04 %) dépassent le seuil de ±5 % sur des titres suivis. TENB est aussi cité comme repreneur probable d'une startup (Novee), ce qui relève d'une fusion. Côté scanner, CYPH (+25 %) a une raison identifiable dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % sur la séance (SPY -1,08 %, BTC +0,64 %, GLD -0,56 %), le marché ne décroche pas, aucun résultat n'est imminent et aucune consigne du comité n'est remplie. RPD et TENB ne sont pas portés, et la rumeur Novee sur TENB (27/12) reste mineure. CYPH (+16 % depuis l'ouverture) n'a pas de catalyseur clair : les seules news sont du 9 et du 16/12 (split inversé, avoirs Zcash)."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T20:10:48.000160+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité possible : CYPH +24,4 % sur le scanner, avec news identifiables (trésorerie Zcash, split 1-pour-10, à vérifier). News M&A sur titres suivis : FUL (acquisition finalisée, activiste Ancora) et TENB (candidat repreneur de Novee)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (SPY -1,17 %, GLD -0,68 %, BTC +0,71 % sur 24 h) et aucun résultat n'est imminent. CYPH (+15 % depuis l'ouverture) n'a pas de catalyseur clair : les news datent du 9 et du 16/12 et le reverse split est mécanique, d'où une hausse inexpliquée, déjà vue le 29/12. JLHL n'a aucune news. FUL et TENB ne sont pas détenus."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T20:25:38.740552+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Titres suivis en mouvement ≥5% : S +7,86 %, ULCC +7,15 %, SHAZ -5,33 %. Opportunité scanner : CYPH +26,31 % (news identifiable : trésorerie Zcash, split 1-pour-10)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Réunion tenue il y a 9 minutes, aucune position ne bouge de ±3 % (SPY -0,97 %, BTC dans son bruit habituel), aucun résultat imminent et aucun filet proche. CYPH (+26 %, +17 % depuis l'ouverture) n'a pas de catalyseur frais : la news Zcash date du 16/12 et le split du 9/12. JLHL n'a pas de news, et SGLY est déjà en baisse depuis l'ouverture."
   },
   "note": ""
  },
  {
   "t": "2026-12-30T20:40:43.644340+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la réunion d'il y a 24 min : SPY -0,86%, GLD -0,39%, BTC +0,44% (seuil crypto 10%), IEF et SGOV stables. Parmi les candidats du scanner, aucun n'a de catalyseur clair : JLHL (+70%) n'a aucune news, S, RBRK et NTSK n'ont que des news mineures (assemblée, relèvement d'objectif d'analyste, note ancienne). Pas de résultat imminent, les filets du courtier ne sont pas menacés."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-30T20:53:53.061274+00:00",
   "haiku": {
    "suspect": true,
    "raison": "SHAZ (-7,33 %, financement de 330 M$ annoncé) et ULCC (+6,91 %, sans news) sont des titres suivis qui bougent de plus de 5 %."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % depuis la dernière réunion, il y a 37 min. SPY -0,78 %, GLD -0,59 %, et BTC +0,42 % sur la journée, très loin du seuil crypto de 10 %. Aucun résultat imminent. Parmi les candidats, JLHL, BB, RBRK et NTSK n'ont aucun catalyseur clair dans les news (relèvement d'objectif, vente d'initié, notes anciennes), et SGLY est en baisse depuis l'ouverture. SHAZ et ULCC ne sont pas détenus."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T06:00:42.924757+00:00",
   "haiku": null,
   "sonnet": null,
   "note": "réveil crypto : XTZ/USD +10.0 % en 24 h"
  },
  {
   "t": "2026-12-31T14:40:41.271062+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% depuis la réunion d'il y a 27 minutes : SPY -0,49% sur le jour, BTC +2,27% (seuil crypto 10%), GLD, IEF et SGOV stables. Les gros mouvements du scanner (DFLI, JLHL, FCX) se sont faits pendant la nuit : depuis l'ouverture ils sont à -5,6%, -3,1% et +1,45%, donc plus accessibles. Aucun résultat imminent et aucune consigne du comité remplie."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-31T14:55:44.136369+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs signaux : CVLT et PPC visés par une enquête (news), opportunités scanner avec raison identifiable (FCX +13,37 % sur droits de douane cuivre ; DFLI +25,66 % sur décision de justice), et CYPH à -5,2 % depuis l'ouverture."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille (BTC, GLD, IEF, SGOV, SPY) ne bouge de ±3 % depuis la dernière réunion (il y a 42 min) : SPY -0,52 %, GLD -0,85 % sur la position, et aucun résultat imminent ni consigne du comité. CVLT et PPC ne sont pas détenus (et l'enquête PPC date du 17/12). FCX (+1,81 % depuis l'ouverture) et DFLI (-9 % depuis l'ouverture) ont fait leur mouvement avant l'ouverture, donc le gain n'est plus accessible ; CYPH n'est pas en portefeuille."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T15:10:11.017523+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité FCX (+14 %) liée à l'annonce de droits de 15 % sur le cuivre raffiné. Enquêtes sur deux titres suivis (CVLT, PPC). CYPH à -10,7 % depuis l'ouverture sans news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille (BTC, GLD, IEF, SGOV, SPY) ne bouge de ±3 % depuis la dernière réunion, il y a 56 minutes, et aucun résultat n'est imminent. FCX (+14 % sur le jour) n'est que +2,4 % depuis l'ouverture : le gain s'est fait avant la cloche et n'est plus accessible. CYPH (-10,7 % sans news) n'est pas une position du portefeuille, et les enquêtes sur CVLT et PPC ne sont pas des événements majeurs."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T15:25:17.674442+00:00",
   "haiku": {
    "suspect": true,
    "raison": "FCX (+13,9 %, hors portefeuille) a un mouvement supérieur à 8 % avec une cause identifiée : tarif de 15 % sur le cuivre raffiné. D'autres signaux existent : CVLT et PPC font l'objet d'enquêtes dans les news, CYPH (-6,2 %) et CAI (-5,0 %) ont baissé de plus de 5 % depuis l'ouverture."
   },
   "sonnet": {
    "reveil": false,
    "raison": "FCX (+13,9 % sur le jour) n'est que de +2,28 % depuis l'ouverture : le gain s'est fait avant la cloche avec le tarif sur le cuivre, il n'est plus accessible. Aucune position du portefeuille ne bouge de ±3 % (SPY -0,63 % sur le jour, BTC +0,9 %), aucun résultat n'est imminent, aucune consigne n'est remplie. CVLT, PPC, CYPH et CAI ne sont pas portés, et leurs news ou baisses ne justifient rien. TGB n'a aucune news."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T15:40:10.482779+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % (SPY -0,86 % sur le jour, GLD +1,7 %, BTC +0,43 %) et aucune news majeure ne les touche. Les gros mouvements du scanner (JLHL, TGB, FCX) ont été faits avant l'ouverture : depuis l'ouverture ils ne font que +1,7 % à +5,8 %, donc le gain n'est plus accessible. Pas de résultat imminent ni de consigne du comité."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-31T15:55:23.950648+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité scanner : FCX +13,18 % avec une cause identifiable (droit de 15 % sur le cuivre raffiné). Enquête sur PPC (don de 5 M$) et annonce par un cabinet d'avocats d'une enquête sur CVLT, à vérifier."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille (BTC, GLD, IEF, SGOV, SPY) ne bouge de ±3 %, il n'y a ni résultat imminent ni consigne remplie. FCX (+13 %) a fait l'essentiel de son mouvement avant l'ouverture, avec seulement +1,64 % depuis, donc le gain n'est plus accessible. JLHL (+13,9 % depuis l'ouverture) et TGB n'ont pas de catalyseur dans les news. Les alertes PPC et CVLT sont mineures et concernent des titres que le desk ne porte pas."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T16:10:24.037354+00:00",
   "haiku": {
    "suspect": true,
    "raison": "FCX (candidat hors portefeuille) bondit de +12,75 % avec une raison identifiable : tarif de 15 % sur les importations de cuivre raffiné. Autres signaux : enquête sur PPC (Pilgrim's Pride) et CVLT, et mouvements depuis l'ouverture de CYPH (-9,37 %), FSLY (-6,65 %) et CAI (-5,91 %)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (SPY -0,98 %, GLD -0,92 % depuis l'entrée, BTC -1,0 % sur 24 h, loin du seuil de 10 %), pas de résultat imminent et aucune consigne du comité remplie. FCX (+12,75 % sur le jour, avec le tarif sur le cuivre comme catalyseur) ne progresse que de +1,26 % depuis l'ouverture : le mouvement s'est fait avant l'ouverture et n'est plus accessible. JLHL (+15 % depuis l'ouverture) n'a aucune news, et le reste est du bruit."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T16:25:39.527678+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : FCX (candidat scanner) +12,99 % avec news identifiable (droits de 15 % sur le cuivre raffiné). Titres suivis avec une enquête dans les news : CVLT (cabinet d'avocats, investigation) et PPC (investigation sur un don)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille ne bouge de ±3 % depuis la dernière réunion (SPY +2,59 % sur la position, BTC, GLD et IEF autour de -1 %), et aucun résultat n'est imminent. FCX a fait son +13 % pendant la nuit (seulement +1,47 % depuis l'ouverture), donc le gain n'est plus accessible. JLHL n'a aucun catalyseur dans les news, et les enquêtes de cabinets d'avocats sur CVLT et PPC sont mineures et ne concernent pas des positions détenues."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T16:40:30.851232+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3% (BTC -1,56%, SPY -1,13%, GLD +1,59% sur le jour), le marché ne décroche pas, aucun résultat imminent et aucune consigne du comité n'est remplie. Parmi les candidats du scanner, JLHL (+17,8% depuis l'ouverture) n'a aucune news qui l'explique, et FCX (+1,15% depuis l'ouverture) a fait son mouvement avant l'ouverture."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-31T16:55:42.597048+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunités scanner à ±8%+ avec raison dans les news (JLHL, DFLI, TGB, IE, FCX). Signaux titres suivis : CYPH -9,5% depuis l'ouverture sans news, CVLT et PPC visés par des enquêtes."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (SPY -1,21 % sur le jour, BTC -2,1 % bien sous le seuil crypto de 10 %), aucun résultat imminent et aucune consigne remplie. Parmi les candidats du scanner, FCX, IE et DFLI ont des news claires mais leur gain s'est fait avant l'ouverture (+0,98 %, +3,14 %, -7,97 % depuis l'ouverture), et JLHL (+8,42 % depuis l'ouverture) n'a aucune news."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T17:10:39.394261+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs signaux : FSLY (-6,6 %), CYPH (-7,5 %) et CAI (-5,9 %) bougent de plus de 5 % depuis l'ouverture ; QLYS recule de -4,1 % sur la journée. Enquêtes annoncées sur CVLT et PPC. Opportunités scanner : IE (+19 %) et FCX (+13 %) avec des raisons identifiables dans les news (tarifs sur le cuivre)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille (BTC, GLD, IEF, SGOV, SPY) ne bouge de ±3 % et le SPY à -1,2 % n'est pas un décrochage. IE (+3,8 % depuis l'ouverture) et FCX (+1,5 %) ont fait leur mouvement pendant la nuit, le gain n'est plus accessible. JLHL monte depuis l'ouverture mais sans catalyseur identifié. FSLY, CYPH, CAI, QLYS, CVLT et PPC ne sont pas en portefeuille, et aucun résultat n'est imminent."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T17:25:45.797837+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Enquête visant CVLT (cabinet d'avocats) et PPC (investigation) sur des titres suivis ; opportunités scanner identifiables : IE (+19 %) et FCX (+13 %) avec raisons dans les news (droits de douane sur le cuivre)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position (BTC, GLD, IEF, SGOV, SPY) ne bouge de ±3 % et le SPY (-1,18 %) ne décroche pas. IE (+3,96 % depuis l'ouverture) et FCX (+1,47 %) ont fait leur mouvement avant l'ouverture sur les droits de douane sur le cuivre, donc le gain n'est plus accessible. WNW et JLHL n'ont aucun catalyseur dans les news. Les enquêtes sur CVLT et PPC visent des titres non portés."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T17:40:39.111657+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "La réunion date de 9 minutes. Aucune position ne bouge de ±3% (SPY -1,37% sur le jour, BTC -1,56%, bien au-dessus des filets), et aucun résultat n'est imminent. FCX et IE ont fait leur mouvement cuivre/tarifs avant l'ouverture (+1,1% et +3,6% depuis l'ouverture), donc le gain n'est plus accessible. WNW et JLHL n'ont aucune news qui explique leur envolée."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-31T17:55:40.866837+00:00",
   "haiku": {
    "suspect": true,
    "raison": "SCCO +5,04 % sur le jour (titre suivi, seuil ±5 % atteint). Opportunités scanner : FCX +12,5 % et IE +18,8 % avec une raison identifiable (droits de douane sur le cuivre), DFLI +28 % (décision de justice)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (SPY -1,39 %, GLD +1,55 %, BTC -1,85 %) et aucun résultat imminent. Les mouvements du cuivre (FCX, IE, SCCO) se sont faits avant l'ouverture : depuis l'ouverture ils sont à +1,03 %, +3,63 % et -1,05 %, donc le gain n'est plus accessible. DFLI est à -7 % depuis l'ouverture, et WNW, JLHL et TGB n'ont aucune cause identifiée. La dernière réunion date de 24 minutes."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T18:10:40.747402+00:00",
   "haiku": {
    "suspect": true,
    "raison": "FCX (candidat scanner) +12,55 % avec une raison identifiée : droits de douane de 15 % sur le cuivre raffiné. SCCO (titre suivi) +5,27 % sur la même nouvelle."
   },
   "sonnet": {
    "reveil": false,
    "raison": "FCX (+12,55 % sur le jour) a fait son mouvement avant l'ouverture : il n'est que de +1,08 % depuis l'ouverture, donc le gain n'est plus accessible. Aucune position ne bouge de ±3 % (SPY -1,33 %, BTC -1,7 %, GLD +1,76 % sur le jour), aucun résultat imminent n'est annoncé et le marché ne décroche pas brutalement."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T18:25:36.341488+00:00",
   "haiku": {
    "suspect": true,
    "raison": "FCX (candidat scanner) +13,1% avec news de tarif cuivre 15% (opportunité); ERO +5,22% et SCCO +5,13% sur titres suivis, SCCO lié à la même news de tarif"
   },
   "sonnet": {
    "reveil": false,
    "raison": "FCX fait +13,1% sur le jour mais seulement +1,57% depuis l'ouverture : la news du tarif cuivre date de la pré-ouverture, le mouvement est déjà fait et le gain n'est plus accessible. SCCO et ERO sont à -0,97% et -1,96% depuis l'ouverture. Aucune position ne bouge de ±3% de façon marquante (SPY -1,28% sur le jour, BTC -1,7% sous le seuil crypto de 10%), aucun résultat imminent, et aucun filet n'est approché."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T18:40:36.924432+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position n'approche ±3% (BTC -1,8% sur le jour, SPY -1,1%, GLD +1,8%), aucun résultat imminent et aucune news majeure sur les lignes détenues ; le marché ne décroche pas. FCX (+13%) a fait son mouvement avant l'ouverture (+1,5% depuis l'ouverture) et JEM (+44% depuis l'ouverture) n'a aucun catalyseur dans les news, donc pas d'opportunité exceptionnelle accessible."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-31T18:55:35.523625+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Signaux réels : SCCO +5,01 % sur le jour (titre suivi), et opportunités scanner avec raison identifiable : DFLI +25 % (décision judiciaire dans une action en justice) et FCX +12,7 % (annonce de droits de douane sur le cuivre). JEM +99,9 % n'a pas de news explicative."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la réunion d'il y a 84 min : BTC -1,7 % sur le jour, SPY -1,2 %, un recul de marché ordinaire. FCX (+1,2 % depuis l'ouverture), SCCO (-1,1 %) et DFLI (-9,4 %) ont fait leur mouvement avant l'ouverture, donc le gain n'est plus accessible. JEM (+45 % depuis l'ouverture) n'a aucune news, ce qui rappelle le cas du 29/12 et les ventes de la verticale sans cause. Pas de résultat imminent ni de consigne du comité."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T19:10:42.065918+00:00",
   "haiku": {
    "suspect": true,
    "raison": "SCCO +5,5 % sur un titre suivi, XIFR visé par une enquête des cabinets d'avocats, et candidats scanner hors portefeuille à mouvement exceptionnel (DFLI, TGB, FCX) avec raisons identifiées dans les news."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (BTC -1,64 %, SPY -1,12 %, GLD +1,74 %), SPY ne décroche pas et aucun résultat n'est imminent. FCX (+12,96 %) et SCCO (+5,5 %) ont fait leur mouvement avant l'ouverture sur les droits de douane sur le cuivre (+1,45 % et -0,63 % depuis l'ouverture), donc le gain n'est plus accessible. DFLI est à -7,8 % depuis l'ouverture, TGB n'a aucune news, et la news XIFR date du 29/12 sans effet sur le cours."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T19:25:45.159500+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Plusieurs signaux : SCCO +5,18 % sur un titre suivi, FCX +12,43 % et DFLI +28,41 % sur le scanner avec news identifiables (tarif cuivre, décision de justice), et une news d'enquête sur XIFR."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (SPY -1,14 %, GLD +1,63 %, BTC -1,59 %) et aucun résultat n'est imminent. FCX (+0,97 % depuis l'ouverture) et SCCO (-0,93 %) ont fait leur mouvement avant l'ouverture, donc le gain n'est plus accessible. DFLI est à -7 % depuis l'ouverture, et JEM comme TGB n'ont aucune news. XIFR n'est pas porté et son cours est plat."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T19:40:36.787116+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position n'approche ±3% sur le jour : GLD +1,6%, SPY -1,2%, IEF -0,9%, BTC -1,3% (seuil crypto 10%). Le marché baisse sans décrocher, aucun résultat n'est imminent et aucun filet n'est menacé. Côté scanner, FCX (+12% sur le jour, tarif sur le cuivre) est à +0,7% depuis l'ouverture : le gain s'est fait pendant la nuit. WNW et JEM n'ont aucune news, ce qui évoque un artefact de données, et DFLI est en baisse depuis l'ouverture."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-31T19:55:34.824854+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Candidat scanner FCX +12,56 % avec raison identifiable (droits de 15 % sur le cuivre raffiné). ERO +5,04 % sans news. Titre suivi XIFR : des cabinets de défense des droits des investisseurs ouvrent une enquête sur la cession XPLR à Ares."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (SPY -1,05 %, IEF -0,97 %, BTC -1,34 % très loin du seuil crypto de 10 %), et aucun résultat imminent ni consigne du comité. FCX (+12,56 %) n'est qu'à +1,09 % depuis l'ouverture : le gain s'est fait pendant la nuit. L'enquête sur XIFR, titre non détenu et collé au prix d'offre, ne bouge pas le cours."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T20:10:41.364485+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Opportunité : FCX (hors portefeuille) à +13,09 % avec une cause identifiable (tarif de 15 % sur le cuivre raffiné). Mouvement suivi : ERO à +5,28 % sur la journée."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % depuis la dernière réunion (SPY -1,01 %, BTC -1,6 %, GLD, IEF et SGOV stables), aucun résultat imminent et aucune consigne du comité. FCX (+13 %, tarif sur le cuivre) a fait son mouvement avant l'ouverture : +1,56 % seulement depuis l'ouverture, le gain n'est plus accessible. Les autres candidats (WNW, JEM, DFLI, TGB) n'ont pas de catalyseur exploitable ou ont déjà fini leur mouvement."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T20:25:39.481877+00:00",
   "haiku": {
    "suspect": true,
    "raison": "Candidat scanner FCX +13,3% avec raison identifiée (tarif 15% cuivre raffiné) ; titre suivi OLN +6,1% sur la journée ; CVLT visé par une annonce d'enquête."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % (SPY -0,89 %, GLD +1,62 %, BTC -1,41 %), pas de résultats imminents, aucune consigne du comité. FCX +13,3 % (tarif cuivre) ne vaut que +1,74 % depuis l'ouverture : le gain s'est fait pendant la nuit et n'est plus accessible. La réunion date de 6 minutes. OLN et CVLT sont suivis mais non portés, sans news majeure."
   },
   "note": ""
  },
  {
   "t": "2026-12-31T20:39:42.223809+00:00",
   "haiku": null,
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position ne bouge de ±3 % : SPY -0,88 %, BTC -1,42 % (seuil crypto 10 %), GLD, IEF et SGOV sont stables, et aucun résultat n'est imminent. FCX (+13 %, droits de douane sur le cuivre) n'est qu'à +1,8 % depuis l'ouverture, donc le gain s'est fait pendant la nuit. JEM (+24 % depuis l'ouverture) n'a aucune news, et DFLI est en baisse depuis l'ouverture. Le comité s'est réuni il y a 20 minutes."
   },
   "note": "ronde horaire"
  },
  {
   "t": "2026-12-31T20:50:26.953089+00:00",
   "haiku": {
    "suspect": true,
    "raison": "OLN (+5,69 %) et ERO (+5,25 %) dépassent le seuil de ±5 % sur titres suivis ; FCX (+12,74 %) est un candidat du scanner avec une raison identifiable (droits de 15 % sur le cuivre raffiné)."
   },
   "sonnet": {
    "reveil": false,
    "raison": "Aucune position du portefeuille (BTC, GLD, IEF, SGOV, SPY) ne bouge de ±3 % et le marché reste ordonné (SPY -1,07 %). FCX (+12,74 %) a fait son mouvement pendant la nuit, il n'est que de +1,25 % depuis l'ouverture, donc l'opportunité n'est plus accessible. OLN et ERO ne sont pas portés, aucun résultat n'est imminent et la dernière réunion date de 31 minutes."
   },
   "note": ""
  }
 ],
 "autopsies": [
  {
   "jour": "2026-12-29",
   "symbol": "CYPH",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 13.73,
   "variation_jour_pct": 16.82,
   "simulation": {
    "prix_achat_possible": 14.2,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 18.84,
    "heure_plus_haut_NY": "11:15",
    "plus_bas_ensuite_pct": 0.0,
    "heure_plus_bas_NY": "09:30",
    "garde_jusqu_au_bilan_pct": 12.96,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.38,
     "+12%": 12.0
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%",
     "+12%"
    ],
    "prix_marche": 737.64,
    "marche_pct": -0.19
   },
   "verdict": "occasion ratée",
   "cause": "Aucune news fournie n'explique la hausse de 16,8 %. Ni le marché (SPY -0,34 %) ni les valeurs liées à la crypto visibles (CIFR -6 %, BMNR -4 %) ne la portent : la cause est propre au titre et inconnue.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant, hormis l'alerte du scanner en pré-ouverture (13,73) suivie d'une ouverture plus haute (14,20) sans jamais repasser dessous.",
   "achat_et_vente": "Un achat à l'ouverture (14,20) n'est jamais passé sous son prix d'entrée et a touché tous les objectifs jusqu'à +12 %. Le plus haut (+18,8 %) est tombé à 11h15 NY et il restait +13 % au bilan : vendre par paliers dans la matinée était le meilleur plan.",
   "erreur_de_raisonnement": "Le desk n'a formulé aucune thèse : le titre signalé par le scanner n'a pas été proposé. Ne pas acheter une hausse sans cause identifiée se défend, mais elle méritait au moins une petite position test avec stop serré.",
   "suite": {
    "seances_suivies": 2,
    "clotures_pct": {
     "J+0": 12.96,
     "J+1": 40.53,
     "J+2": 38.31
    },
    "clotures_moins_marche_pct": {
     "J+0": 13.15,
     "J+1": 41.62,
     "J+2": 40.29
    },
    "plus_haut_pct": 63.66,
    "plus_bas_pct": 0.0,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.38,
     "+12%": 12.0
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-29",
   "symbol": "QMCO",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 22,
   "variation_jour_pct": 9.19,
   "simulation": {
    "prix_achat_possible": 21.95,
    "stop_pct": 7,
    "heure_achat_NY": "15:30",
    "plus_haut_ensuite_pct": 1.23,
    "heure_plus_haut_NY": "15:30",
    "plus_bas_ensuite_pct": -0.09,
    "heure_plus_bas_NY": "15:30",
    "garde_jusqu_au_bilan_pct": 0.73,
    "vente_a_objectif_pct": {
     "+3%": 0.73,
     "+5%": 0.73,
     "+8%": 0.73,
     "+12%": 0.73
    },
    "sorties_touchees": [],
    "prix_marche": 736.2,
    "marche_pct": 0.01
   },
   "verdict": "sans enjeu",
   "cause": "Aucune news fournie n'explique la hausse de 9,2 %. Elle était déjà faite quand le scanner l'a signalée à 15h30 NY.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant.",
   "achat_et_vente": "Il ne fallait pas acheter : à 15h30 NY il ne restait que +0,7 % jusqu'au bilan et aucun objectif n'a été touché.",
   "erreur_de_raisonnement": "Pas d'erreur : le titre est arrivé trop tard dans la séance pour offrir un gain. Le seul point à revoir est la détection tardive par le scanner.",
   "suite": {
    "seances_suivies": 2,
    "clotures_pct": {
     "J+0": 0.73,
     "J+1": 4.74,
     "J+2": 4.17
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.73,
     "J+1": 5.64,
     "J+2": 5.95
    },
    "plus_haut_pct": 6.7,
    "plus_bas_pct": -0.09,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 4.17,
     "+12%": 4.17
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-29",
   "symbol": "IONQ",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 31.53,
   "variation_jour_pct": 8.8,
   "simulation": {
    "prix_achat_possible": 31.91,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 7.93,
    "heure_plus_haut_NY": "10:00",
    "plus_bas_ensuite_pct": -1.19,
    "heure_plus_bas_NY": "14:30",
    "garde_jusqu_au_bilan_pct": 0.5,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 0.5,
     "+12%": 0.5
    },
    "sorties_touchees": [
     "+3%",
     "+5%"
    ],
    "prix_marche": 737.64,
    "marche_pct": -0.19
   },
   "verdict": "occasion ratée",
   "cause": "L'entrée d'IonQ dans le S&P MidCap 400 a été annoncée la veille après la clôture, avec effet le 4 janvier 2027, ce qui déclenche des achats anticipés. Le quantique montait aussi (QBTS et RGTI environ +3 %), mais IONQ a fait près de trois fois mieux.",
   "certitude": "confirmée",
   "type": "technique",
   "preuves": [
    {
     "titre": "IonQ, Inc. to Join S&P MidCap 400",
     "date": "2026-12-28T23:02:14Z",
     "url": "https://www.prnewswire.com/news-releases/flex-set-to-join-sp-500-ionq-to-join-sp-midcap-400-others-to-join-sp-smallcap-600-302975560.html",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Un communiqué S&P Dow Jones d'entrée dans un indice publié après la clôture, avec une date d'effet à quelques jours.",
   "achat_et_vente": "Il fallait acheter à l'ouverture (31,91) et vendre dans la première demi-heure : plus haut à +7,9 % dès 10h00 NY, objectifs +3 % et +5 % touchés. Gardé jusqu'au bilan, il ne restait que +0,5 %.",
   "erreur_de_raisonnement": "La news était connue avant l'ouverture et le scanner avait signalé le titre, mais aucun analyste ne l'a proposé. C'était un catalyseur clair et daté, à jouer en aller-retour rapide, pas à ignorer.",
   "suite": {
    "seances_suivies": 2,
    "clotures_pct": {
     "J+0": 0.5,
     "J+1": 6.33,
     "J+2": 1.72
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.69,
     "J+1": 7.42,
     "J+2": 3.7
    },
    "plus_haut_pct": 9.46,
    "plus_bas_pct": -1.19,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": 1.72
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-29",
   "symbol": "MRNA",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 245.39,
   "variation_jour_pct": 6.84,
   "simulation": {
    "prix_achat_possible": 245.82,
    "stop_pct": 7,
    "heure_achat_NY": "10:45",
    "plus_haut_ensuite_pct": 3.04,
    "heure_plus_haut_NY": "15:15",
    "plus_bas_ensuite_pct": -0.14,
    "heure_plus_bas_NY": "10:45",
    "garde_jusqu_au_bilan_pct": 2.06,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 2.06,
     "+8%": 2.06,
     "+12%": 2.06
    },
    "sorties_touchees": [
     "+3%"
    ],
    "prix_marche": 737.19,
    "marche_pct": -0.13
   },
   "verdict": "occasion ratée",
   "cause": "Une cour d'appel fédérale a donné raison à Moderna dans le litige de brevets contre Arbutus. Mais la dépêche est horodatée 14h02 NY, alors que l'essentiel de la hausse était déjà fait quand la garde a repéré le titre à 10h45 : le lien avec le mouvement du matin reste probable, pas prouvé.",
   "certitude": "hypothèse",
   "type": "reglementation",
   "preuves": [
    {
     "titre": "Moderna Wins Appeals Court Ruling in Covid Vaccine Patent Case",
     "date": "2026-12-29T19:02:06Z",
     "url": "https://www.marketscreener.com/news/moderna-wins-appeals-court-ruling-in-covid-vaccine-patent-case-ce7959d8da80f624",
     "connue_au_moment_du_choix": false
    }
   ],
   "signal_a_reperer": "Une forte hausse sans news publiée, dans un marché en baisse, sur un titre qui a un litige de brevets en appel : aller vérifier le rôle de la cour.",
   "achat_et_vente": "Un achat à 10h45 NY (245,82) ne risquait presque rien (plus bas -0,14 %) et touchait +3 % vers 15h15 NY. Le gain était modeste : vendre à +3 %, sinon il restait +2,1 % au bilan.",
   "erreur_de_raisonnement": "La garde a repéré le titre mais il n'a jamais été étudié en réunion, donc aucune thèse. Sans news connue à ce moment, l'abstention se comprend ; le défaut est de ne pas avoir cherché la cause d'une telle hausse.",
   "suite": {
    "seances_suivies": 2,
    "clotures_pct": {
     "J+0": 2.06,
     "J+1": 5.69,
     "J+2": 3.76
    },
    "clotures_moins_marche_pct": {
     "J+0": 2.19,
     "J+1": 6.72,
     "J+2": 5.68
    },
    "plus_haut_pct": 7.92,
    "plus_bas_pct": -0.14,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 3.76,
     "+12%": 3.76
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-29",
   "symbol": "UTI",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 27.005,
   "variation_jour_pct": 6.67,
   "simulation": {
    "prix_achat_possible": 28.665,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 0.75,
    "heure_plus_haut_NY": "10:45",
    "plus_bas_ensuite_pct": -3.87,
    "heure_plus_bas_NY": "09:30",
    "garde_jusqu_au_bilan_pct": 0.49,
    "vente_a_objectif_pct": {
     "+3%": 0.49,
     "+5%": 0.49,
     "+8%": 0.49,
     "+12%": 0.49
    },
    "sorties_touchees": [],
    "prix_marche": 737.64,
    "marche_pct": -0.19
   },
   "verdict": "sans enjeu",
   "cause": "Plusieurs analystes (Texas Capital, Lake Street) ont mis à jour notes et objectifs de cours à 9h02 NY. La dépêche ne dit pas dans quel sens, donc le lien avec le bond avant l'ouverture reste une hypothèse.",
   "certitude": "hypothèse",
   "type": "analystes",
   "preuves": [
    {
     "titre": "Analysts Update Ratings and Price Targets for Universal Technical Institute, Inc.",
     "date": "2026-12-29T14:02:27Z",
     "url": "https://www.futunn.com/hk/options/UTI270115P12500-US/news",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Une salve de révisions d'analystes avant l'ouverture, avec un cours qui grimpe déjà en pré-marché (27,00 vu, 28,67 à l'ouverture).",
   "achat_et_vente": "Il ne fallait pas acheter à l'ouverture : la hausse du jour était déjà dans l'écart d'ouverture. Ensuite le titre a fait +0,75 % au mieux, -3,9 % au pire et +0,5 % au bilan, sans toucher aucun objectif.",
   "erreur_de_raisonnement": "Pas d'erreur : ne pas poursuivre un écart d'ouverture déjà fait sur des notes d'analystes était le bon réflexe. Le gain du jour n'était pas accessible après l'ouverture.",
   "suite": {
    "seances_suivies": 2,
    "clotures_pct": {
     "J+0": 0.49,
     "J+1": -3.16,
     "J+2": -3.33
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.68,
     "J+1": -2.07,
     "J+2": -1.35
    },
    "plus_haut_pct": 1.08,
    "plus_bas_pct": -4.85,
    "vente_a_objectif_pct": {
     "+3%": -3.33,
     "+5%": -3.33,
     "+8%": -3.33,
     "+12%": -3.33
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-29",
   "symbol": "UUUU",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 7.13,
   "variation_jour_pct": -6.31,
   "simulation": {
    "prix_achat_possible": 7.1,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 3.1,
    "heure_plus_haut_NY": "09:30",
    "plus_bas_ensuite_pct": -8.1,
    "heure_plus_bas_NY": "14:45",
    "garde_jusqu_au_bilan_pct": -7.0,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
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
    "prix_marche": 737.64,
    "marche_pct": -0.19
   },
   "verdict": "bonne abstention",
   "cause": "Aucune news fournie n'explique la baisse de 6,3 %. Le marché recule à peine et les terres rares visibles montent (MP +1,6 %, USAR +4,9 %), donc la cause semble propre au titre et reste inconnue.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant.",
   "achat_et_vente": "Il ne fallait pas acheter : après un bref +3,1 % à l'ouverture, le titre a glissé jusqu'à -8,1 % vers 14h45 NY et le stop à -7 % a été touché. Seule une vente immédiate à +3 % évitait la perte.",
   "erreur_de_raisonnement": "Pas d'erreur : s'abstenir sur un titre signalé par le scanner sans news ni thèse était le bon choix, et le résultat le confirme.",
   "suite": {
    "seances_suivies": 2,
    "clotures_pct": {
     "J+0": -5.92,
     "J+1": -6.9,
     "J+2": -7.54
    },
    "clotures_moins_marche_pct": {
     "J+0": -5.73,
     "J+1": -5.81,
     "J+2": -5.56
    },
    "plus_haut_pct": 3.1,
    "plus_bas_pct": -9.15,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": -7.0,
     "+8%": -7.0,
     "+12%": -7.0
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-30",
   "symbol": "UTI",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 28.805,
   "variation_jour_pct": -3.63,
   "simulation": {
    "prix_achat_possible": 28.975,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 0.0,
    "heure_plus_haut_NY": "09:30",
    "plus_bas_ensuite_pct": -5.16,
    "heure_plus_bas_NY": "15:30",
    "garde_jusqu_au_bilan_pct": -4.19,
    "vente_a_objectif_pct": {
     "+3%": -4.19,
     "+5%": -4.19,
     "+8%": -4.19,
     "+12%": -4.19
    },
    "sorties_touchees": [],
    "prix_marche": 736.39,
    "marche_pct": -0.92
   },
   "verdict": "bonne abstention",
   "cause": "Aucune news n'explique la baisse du jour (-3,63 % contre -0,9 % pour SPY). L'achat de Coliseum avait déjà fait monter le titre la veille ; le plus probable est une prise de bénéfices après +58 % en 20 séances, dans un marché faible.",
   "certitude": "hypothèse",
   "type": "technique",
   "preuves": [
    {
     "titre": "Coliseum Capital Management Acquires Nearly 1 Million Shares of Universal Technical Institute",
     "date": "2026-12-29T22:32:47Z",
     "url": "https://www.marketscreener.com/news/universal-technical-institute-stock-rises-after-coliseum-acquires-almost-1-million-shares-ce7959d8dd8df724",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Titre à +58 % en 20 séances dont la bonne nouvelle (achat d'un grand actionnaire) a déjà été saluée par un gap et une clôture au plus haut la veille : le lendemain, il n'y a plus d'acheteur marginal.",
   "achat_et_vente": "Il ne fallait pas acheter. L'ordre à l'ouverture (28,975 $, sous la limite de 29,40 $) aurait été servi au plus haut de la séance, puis -5,16 % au pire et -4,19 % au bilan, sans jamais toucher un objectif. L'abstention était la bonne décision.",
   "erreur_de_raisonnement": "L'analyste a présenté comme « non étirée » une entrée sur un titre à +58 % en 20 séances, et a traité une news déjà dans le prix comme un catalyseur encore à venir. La limite à +2 % protégeait du gap, pas du retournement.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": -4.19,
     "J+1": -4.37
    },
    "clotures_moins_marche_pct": {
     "J+0": -3.27,
     "J+1": -2.56
    },
    "plus_haut_pct": 0.0,
    "plus_bas_pct": -5.87,
    "vente_a_objectif_pct": {
     "+3%": -4.37,
     "+5%": -4.37,
     "+8%": -4.37,
     "+12%": -4.37
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-30",
   "symbol": "MRNA",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 259.7,
   "variation_jour_pct": 3.56,
   "simulation": {
    "prix_achat_possible": 258.55,
    "stop_pct": 7,
    "heure_achat_NY": "12:45",
    "plus_haut_ensuite_pct": 0.99,
    "heure_plus_haut_NY": "14:00",
    "plus_bas_ensuite_pct": -0.45,
    "heure_plus_bas_NY": "15:00",
    "garde_jusqu_au_bilan_pct": 0.49,
    "vente_a_objectif_pct": {
     "+3%": 0.49,
     "+5%": 0.49,
     "+8%": 0.49,
     "+12%": 0.49
    },
    "sorties_touchees": [],
    "prix_marche": 730.82,
    "marche_pct": -0.17
   },
   "verdict": "sans enjeu",
   "cause": "Victoire en appel dans le litige de brevets Covid contre Arbutus, publiée le 29/12 vers 14h NY. Le titre a pris +2,1 % ce jour-là puis +3,56 % le lendemain contre un marché en baisse : heure et sens concordent.",
   "certitude": "confirmée",
   "type": "reglementation",
   "preuves": [
    {
     "titre": "Moderna Wins Appeals Court Ruling in Covid Vaccine Patent Case",
     "date": "2026-12-29T19:02:06Z",
     "url": "https://www.marketscreener.com/news/moderna-wins-appeals-court-ruling-in-covid-vaccine-patent-case-ce7959d8da80f624",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Décision de justice favorable publiée en séance, suivie d'une clôture en hausse sur volume supérieur à 2x : la poursuite se joue à l'ouverture du lendemain, pas à la mi-journée.",
   "achat_et_vente": "Quand le desk l'a vu à 12h45 NY, l'essentiel des +3,56 % était déjà fait : un achat à 258,55 $ donnait au mieux +0,99 % et +0,49 % au bilan. Le bon moment était la veille après la news ou à l'ouverture du 30. À mi-séance, il n'y avait plus d'enjeu.",
   "erreur_de_raisonnement": "La lecture « catalyseur confirmé par le prix » était juste, mais faite trop tard. L'analyste proposait d'acheter une hausse déjà réalisée en comptant sur les 8,6 % restants jusqu'au plus haut de 20 séances, que rien n'a validé dans l'après-midi.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 0.49,
     "J+1": -1.34
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.66,
     "J+1": -0.28
    },
    "plus_haut_pct": 1.33,
    "plus_bas_pct": -3.96,
    "vente_a_objectif_pct": {
     "+3%": -1.34,
     "+5%": -1.34,
     "+8%": -1.34,
     "+12%": -1.34
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-30",
   "symbol": "FUL",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 46.715,
   "variation_jour_pct": -2.75,
   "simulation": {
    "prix_achat_possible": 46.93,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 1.66,
    "heure_plus_haut_NY": "09:30",
    "plus_bas_ensuite_pct": -3.33,
    "heure_plus_bas_NY": "15:45",
    "garde_jusqu_au_bilan_pct": -3.2,
    "vente_a_objectif_pct": {
     "+3%": -3.2,
     "+5%": -3.2,
     "+8%": -3.2,
     "+12%": -3.2
    },
    "sorties_touchees": [],
    "prix_marche": 736.39,
    "marche_pct": -0.92
   },
   "verdict": "bonne abstention",
   "cause": "Aucune news n'explique la baisse de -2,75 %, trois fois celle du marché. La seule nouvelle connue (campagne activiste d'Ancora) est positive et n'a pas été achetée.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Annonce activiste accompagnée d'un volume 2,3x sans hausse du cours : quelqu'un vend dans la nouvelle, c'est un signal d'évitement et non un titre « non étiré ».",
   "achat_et_vente": "Il ne fallait pas acheter à l'ouverture. À 46,93 $, le plus haut (+1,66 %) est fait dès 9h30, puis glissade jusqu'à -3,33 % et -3,2 % au bilan. Une thèse activiste sur 5 à 7 séances ne se juge pas en un jour, mais mieux vaut attendre que le cours cesse de baisser sur la news avant d'entrer.",
   "erreur_de_raisonnement": "L'analyste a lu un gros volume sans hausse comme une opportunité, alors que c'était une bonne nouvelle vendue par le marché. Le second résumé du desk l'a correctement reclassée en signal d'évitement.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": -3.2,
     "J+1": -3.88
    },
    "clotures_moins_marche_pct": {
     "J+0": -2.28,
     "J+1": -2.07
    },
    "plus_haut_pct": 1.66,
    "plus_bas_pct": -4.99,
    "vente_a_objectif_pct": {
     "+3%": -3.88,
     "+5%": -3.88,
     "+8%": -3.88,
     "+12%": -3.88
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-30",
   "symbol": "AVAH",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 13.515,
   "variation_jour_pct": -0.96,
   "simulation": {
    "prix_achat_possible": 13.55,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 0.37,
    "heure_plus_haut_NY": "09:30",
    "plus_bas_ensuite_pct": -1.85,
    "heure_plus_bas_NY": "13:45",
    "garde_jusqu_au_bilan_pct": -1.22,
    "vente_a_objectif_pct": {
     "+3%": -1.22,
     "+5%": -1.22,
     "+8%": -1.22,
     "+12%": -1.22
    },
    "sorties_touchees": [],
    "prix_marche": 736.39,
    "marche_pct": -0.92
   },
   "verdict": "sans enjeu",
   "cause": "Baisse de -0,96 %, en ligne avec SPY (-0,9 %) : le titre a simplement suivi le marché. L'effet d'annonce de l'entrée au S&P SmallCap 600 s'était déjà dégonflé la veille et aucune news nouvelle n'est venue.",
   "certitude": "hypothèse",
   "type": "marche_general",
   "preuves": [
    {
     "titre": "Aveanna Healthcare Holdings Inc. to Join S&P SmallCap 600",
     "date": "2026-12-28T23:02:21Z",
     "url": "https://www.marketscreener.com/news/aveanna-healthcare-set-to-join-s-p-smallcap-600-ce7959d8d989f226",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Gap d'annonce d'entrée en indice entièrement refermé dès le lendemain, avec une date d'effet inconnue : sans cette date, le flux indiciel attendu n'a pas de calendrier.",
   "achat_et_vente": "Pas d'enjeu : un achat à 13,55 $ donnait +0,37 % au mieux, -1,85 % au pire et -1,22 % au bilan, soit à peu près le marché. Si on joue ce thème, il faut d'abord connaître la date d'effet et se positionner à l'approche de celle-ci, pas deux jours après l'annonce.",
   "erreur_de_raisonnement": "La thèse reposait sur une date d'effet supposée, ce que l'analyste a reconnu lui-même. Le raisonnement n'était pas absurde, mais trop peu étayé pour justifier une position dans un marché baissier de fin d'année.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": -1.22,
     "J+1": -5.24
    },
    "clotures_moins_marche_pct": {
     "J+0": -0.3,
     "J+1": -3.43
    },
    "plus_haut_pct": 0.37,
    "plus_bas_pct": -5.87,
    "vente_a_objectif_pct": {
     "+3%": -5.24,
     "+5%": -5.24,
     "+8%": -5.24,
     "+12%": -5.24
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-30",
   "symbol": "FRO",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 55.02,
   "variation_jour_pct": -0.37,
   "simulation": {
    "prix_achat_possible": 55.06,
    "stop_pct": 7,
    "heure_achat_NY": "12:45",
    "plus_haut_ensuite_pct": 0.05,
    "heure_plus_haut_NY": "13:00",
    "plus_bas_ensuite_pct": -1.96,
    "heure_plus_bas_NY": "14:30",
    "garde_jusqu_au_bilan_pct": -1.87,
    "vente_a_objectif_pct": {
     "+3%": -1.87,
     "+5%": -1.87,
     "+8%": -1.87,
     "+12%": -1.87
    },
    "sorties_touchees": [],
    "prix_marche": 730.82,
    "marche_pct": -0.17
   },
   "verdict": "sans enjeu",
   "cause": "Aucune news. La hausse des pétroliers s'est essoufflée en séance et le panier termine sans direction ni force (FRO -0,37 %, ECO -1,28 %, TRMD -1,01 %, LPG -1,59 %, CMBT +0,44 %). FRO a rendu -1,87 % après 12h45 NY alors que SPY ne perdait que 0,17 % sur la même période.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Panier sectoriel au plus haut de 20 séances après +9,3 % en 5 jours sans aucune cause identifiée : rien ne permet de savoir si le mouvement tient, et il se retourne dès que le marché fléchit.",
   "achat_et_vente": "Il ne fallait pas acheter à la mi-journée. À 55,06 $, le plus haut ensuite n'est que de +0,05 %, le plus bas de -1,96 % et le bilan de -1,87 %. Le mouvement était à prendre plusieurs séances plus tôt ou pas du tout.",
   "erreur_de_raisonnement": "Acheter « sans connaître la cause exacte » un titre au plus haut de 20 séances revenait à poursuivre une hausse déjà faite. Le résumé suivant du desk l'a justement reclassé en « hausse sans cause ».",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": -1.87,
     "J+1": -0.36
    },
    "clotures_moins_marche_pct": {
     "J+0": -1.7,
     "J+1": 0.7
    },
    "plus_haut_pct": 0.49,
    "plus_bas_pct": -1.96,
    "vente_a_objectif_pct": {
     "+3%": -0.36,
     "+5%": -0.36,
     "+8%": -0.36,
     "+12%": -0.36
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-30",
   "symbol": "CME",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 322.915,
   "variation_jour_pct": 0.2,
   "simulation": {
    "prix_achat_possible": 323.06,
    "stop_pct": 7,
    "heure_achat_NY": "15:30",
    "plus_haut_ensuite_pct": 0.39,
    "heure_plus_haut_NY": "15:45",
    "plus_bas_ensuite_pct": 0.0,
    "heure_plus_bas_NY": "15:30",
    "garde_jusqu_au_bilan_pct": 0.39,
    "vente_a_objectif_pct": {
     "+3%": 0.39,
     "+5%": 0.39,
     "+8%": 0.39,
     "+12%": 0.39
    },
    "sorties_touchees": [],
    "prix_marche": 729.12,
    "marche_pct": 0.06
   },
   "verdict": "sans enjeu",
   "cause": "Un juge fédéral a statué contre la CFTC sur les contrats perpétuels sur actions, décision favorable aux bourses traditionnelles dont CME. Le titre a résisté (+0,2 % contre -0,9 % pour SPY), mais le mouvement est minime et le volume faible (0,67x) : le lien avec la news reste plausible, pas démontré.",
   "certitude": "hypothèse",
   "type": "reglementation",
   "preuves": [
    {
     "titre": "US District Court Rules Against CFTC in Case Involving CME Group",
     "date": "2026-12-30T19:01:44Z",
     "url": "https://www.manilatimes.net/2026/12/31/business/foreign-business/us-judge-blocks-kalshi-coinbase-stock-perpetuals/2499212",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "News réglementaire favorable du jour et titre qui tient à 0,5 % de son plus haut de 20 séances dans un marché à -1 %. Le signal manquant est le volume : tant qu'il reste sous la normale, le marché n'a pas validé.",
   "achat_et_vente": "Pas d'enjeu sur la séance : un achat à 15h30 NY à 323,06 $ donnait +0,39 % à la clôture, sans baisse intermédiaire. À surveiller le lendemain : n'entrer que si le volume revient et que le plus haut de 20 séances est franchi.",
   "erreur_de_raisonnement": "Le raisonnement était honnête : news datée du jour, force relative, et aveu que le volume ne confirmait pas. Il n'y a pas d'erreur, seulement un catalyseur que le marché n'avait pas encore validé au moment du choix.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 0.39,
     "J+1": 0.25
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.33,
     "J+1": 1.08
    },
    "plus_haut_pct": 0.83,
    "plus_bas_pct": -0.01,
    "vente_a_objectif_pct": {
     "+3%": 0.25,
     "+5%": 0.25,
     "+8%": 0.25,
     "+12%": 0.25
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-30",
   "symbol": "DFLI",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 5.24,
   "variation_jour_pct": 173.63,
   "simulation": {
    "prix_achat_possible": 5.39,
    "stop_pct": 7,
    "heure_achat_NY": "10:45",
    "plus_haut_ensuite_pct": 3.71,
    "heure_plus_haut_NY": "10:45",
    "plus_bas_ensuite_pct": -29.31,
    "heure_plus_bas_NY": "15:30",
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
    "prix_marche": 733.08,
    "marche_pct": -0.48
   },
   "verdict": "bonne abstention",
   "cause": "Aucune news fournie pour expliquer les +173 % du jour. Le marché (SPY -0,9 %) n'y est pour rien, et l'essentiel de la hausse était fait avant que la garde voie le titre à 10:40 NY.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant ; à l'inverse, un titre déjà en hausse de plus de 100 % sans catalyseur identifié, dont le plus haut suivant coïncide avec l'heure d'entrée, signale une fin de mouvement.",
   "achat_et_vente": "Il ne fallait pas acheter : une entrée à 5,39 (10:45 NY) n'offrait que +3,7 % au mieux dans la même barre, puis -29 % au plus bas, stop touché à -7 %. Aucun des objectifs ne sauve le trade dans la simulation.",
   "erreur_de_raisonnement": "Pas d'erreur : le titre n'a pas été étudié et l'abstention était la bonne issue. La règle à garder est de ne pas poursuivre une verticale sans cause connue.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": -25.88,
     "J+1": -4.73
    },
    "clotures_moins_marche_pct": {
     "J+0": -25.4,
     "J+1": -3.36
    },
    "plus_haut_pct": 5.1,
    "plus_bas_pct": -29.31,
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
   "jour": "2026-12-30",
   "symbol": "JLHL",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 12.28,
   "variation_jour_pct": 68.15,
   "simulation": {
    "prix_achat_possible": 13.855,
    "stop_pct": 7,
    "heure_achat_NY": "10:00",
    "plus_haut_ensuite_pct": 53.12,
    "heure_plus_haut_NY": "14:15",
    "plus_bas_ensuite_pct": -2.89,
    "heure_plus_bas_NY": "10:00",
    "garde_jusqu_au_bilan_pct": 38.72,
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
    "prix_marche": 736.19,
    "marche_pct": -0.9
   },
   "verdict": "occasion ratée",
   "cause": "Aucune news fournie pour expliquer les +68 %. Le mouvement est propre au titre, puisque le marché baissait (SPY -0,9 %).",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant ; le seul indice exploitable est venu après le repérage, quand le titre n'a jamais reculé de plus de 2,9 % sous le prix d'entrée de 10:00 NY.",
   "achat_et_vente": "Un achat à 13,855 vers 10:00 NY avec stop à 7 % n'était jamais touché : plus haut à +53 % à 14:15, encore +38,7 % au bilan. Tous les objectifs jusqu'à +12 % étaient atteints, et garder avec un stop suiveur rapportait bien plus.",
   "erreur_de_raisonnement": "Pas de raisonnement à juger, le titre repéré par la garde n'est jamais arrivé en réunion : c'est une faille de processus. Sans cause connue, seule une petite position à stop strict se justifiait, et elle aurait suffi.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 38.72,
     "J+1": 36.7
    },
    "clotures_moins_marche_pct": {
     "J+0": 39.62,
     "J+1": 38.48
    },
    "plus_haut_pct": 118.8,
    "plus_bas_pct": -2.89,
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
   "jour": "2026-12-30",
   "symbol": "SGLY",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 9.12,
   "variation_jour_pct": 30.97,
   "simulation": {
    "prix_achat_possible": 8.35,
    "stop_pct": 7,
    "heure_achat_NY": "09:45",
    "plus_haut_ensuite_pct": 12.57,
    "heure_plus_haut_NY": "10:00",
    "plus_bas_ensuite_pct": -12.93,
    "heure_plus_bas_NY": "11:15",
    "garde_jusqu_au_bilan_pct": -7.0,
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
    "prix_marche": 736.76,
    "marche_pct": -0.97
   },
   "verdict": "occasion ratée",
   "cause": "Aucune news fournie pour expliquer les +31 %. Le mouvement est isolé et très volatil, sans lien avec le marché en baisse.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant ; l'écart entre le prix vu (9,12) et le prix d'achat possible cinq minutes plus tard (8,35) montrait déjà un titre instable.",
   "achat_et_vente": "Un achat à 8,35 à 09:45 NY ne gagnait qu'avec une vente à objectif immédiate : +12,6 % touché dès 10:00, puis -12,9 % à 11:15 et stop à -7 % pour qui gardait. Il fallait donc sortir à objectif fixe dans le premier quart d'heure, ou s'abstenir.",
   "erreur_de_raisonnement": "Aucune thèse du desk à comparer, le titre n'a pas été étudié. L'occasion ratée est réelle mais étroite, car elle dépendait d'une sortie rapide et non d'une conviction.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": -2.75,
     "J+1": -27.49
    },
    "clotures_moins_marche_pct": {
     "J+0": -1.78,
     "J+1": -25.63
    },
    "plus_haut_pct": 12.57,
    "plus_bas_pct": -31.56,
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
   "jour": "2026-12-30",
   "symbol": "CYPH",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 16.04,
   "variation_jour_pct": 24.41,
   "simulation": {
    "prix_achat_possible": 17.3,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 21.76,
    "heure_plus_haut_NY": "12:30",
    "plus_bas_ensuite_pct": -0.49,
    "heure_plus_bas_NY": "09:30",
    "garde_jusqu_au_bilan_pct": 15.35,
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
    "prix_marche": 736.39,
    "marche_pct": -0.92
   },
   "verdict": "occasion ratée",
   "cause": "Aucune news fournie pour expliquer les +24 %. Le titre a monté à contre-courant du marché (SPY -0,9 %), sans catalyseur identifiable dans le dossier.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant l'alerte du scanner ; ensuite, le titre a tenu son prix d'ouverture (repli maximal de -0,5 %) alors que le SPY baissait, signe de force relative.",
   "achat_et_vente": "Un achat à l'ouverture à 17,30 (09:30 NY) ne subissait presque aucun recul : plus haut à +21,8 % à 12:30, +15,4 % au bilan. Tous les objectifs étaient touchés ; le mieux était de vendre une partie à +12 % et de laisser courir le reste avec un stop remonté.",
   "erreur_de_raisonnement": "Le scanner l'avait signalé avant l'ouverture, mais les analystes ne l'ont pas proposé, et le dossier ne dit pas pourquoi. C'est le cas le plus évitable du jour : un signal scanner sans news méritait au moins un examen de l'action du prix à l'ouverture.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 15.35,
     "J+1": 13.53
    },
    "clotures_moins_marche_pct": {
     "J+0": 16.27,
     "J+1": 15.34
    },
    "plus_haut_pct": 34.34,
    "plus_bas_pct": -0.49,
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
   "jour": "2026-12-30",
   "symbol": "ARQQ",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 22.81,
   "variation_jour_pct": 18.08,
   "simulation": {
    "prix_achat_possible": 22.95,
    "stop_pct": 7,
    "heure_achat_NY": "10:45",
    "plus_haut_ensuite_pct": 1.18,
    "heure_plus_haut_NY": "10:45",
    "plus_bas_ensuite_pct": -4.92,
    "heure_plus_bas_NY": "14:15",
    "garde_jusqu_au_bilan_pct": -0.96,
    "vente_a_objectif_pct": {
     "+3%": -0.96,
     "+5%": -0.96,
     "+8%": -0.96,
     "+12%": -0.96
    },
    "sorties_touchees": [],
    "prix_marche": 733.08,
    "marche_pct": -0.48
   },
   "verdict": "sans enjeu",
   "cause": "Aucune news fournie. Hypothèse : le titre, lié au chiffrement, a suivi la forte hausse des valeurs de cybersécurité du jour (RBRK +10 %, S +7,8 %, NET +4,9 %, OKTA +4,8 %) dans un marché en baisse.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Un panier cybersécurité en nette hausse dès l'ouverture alors que le SPY est rouge ; au moment du repérage (10:40 NY), en revanche, le mouvement était déjà fait.",
   "achat_et_vente": "Rien à gagner après le repérage : une entrée à 22,95 donnait +1,2 % au mieux, -4,9 % au pire et -0,96 % au bilan, sans aucun objectif touché. Il aurait fallu être dessus à l'ouverture, pas à 10:45.",
   "erreur_de_raisonnement": "Pas d'erreur : le titre a été vu trop tard et ne pas l'acheter ne coûtait rien. La leçon porte sur la détection plus précoce d'une rotation sectorielle.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": -0.96,
     "J+1": 1.59
    },
    "clotures_moins_marche_pct": {
     "J+0": -0.48,
     "J+1": 2.96
    },
    "plus_haut_pct": 3.01,
    "plus_bas_pct": -6.51,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 1.59,
     "+8%": 1.59,
     "+12%": 1.59
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-30",
   "symbol": "BB",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 13.98,
   "variation_jour_pct": 11.69,
   "simulation": {
    "prix_achat_possible": 14.045,
    "stop_pct": 7,
    "heure_achat_NY": "09:45",
    "plus_haut_ensuite_pct": 4.38,
    "heure_plus_haut_NY": "10:45",
    "plus_bas_ensuite_pct": -0.25,
    "heure_plus_bas_NY": "09:45",
    "garde_jusqu_au_bilan_pct": 3.03,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 3.03,
     "+8%": 3.03,
     "+12%": 3.03
    },
    "sorties_touchees": [
     "+3%"
    ],
    "prix_marche": 736.76,
    "marche_pct": -0.97
   },
   "verdict": "occasion ratée",
   "cause": "Aucune news fournie. Hypothèse : BB a profité de la hausse généralisée de la cybersécurité (RBRK, S, CVLT, RPD, NET, OKTA, TENB entre +4,6 % et +10 %) à contre-courant du SPY ; une cause propre au titre n'est pas exclue, mais rien ne la documente.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Une dizaine de valeurs de cybersécurité en hausse simultanée dès les premières minutes, dans un marché en baisse : le secteur entier était acheté.",
   "achat_et_vente": "Un achat à 14,045 à 09:45 NY donnait un gain modeste et peu risqué : repli maximal de -0,25 %, plus haut à +4,4 % à 10:45, +3,0 % au bilan. Seul l'objectif +3 % était touché, donc il fallait prendre +3 % sans viser plus, l'essentiel des +11,7 % étant déjà fait.",
   "erreur_de_raisonnement": "Le titre n'a pas été étudié, donc aucune thèse à juger. Le manque à gagner est faible (environ +3 %) ; le vrai défaut est de ne pas avoir traité la cybersécurité comme un thème du jour alors que la force relative du secteur était visible.",
   "suite": {
    "seances_suivies": 1,
    "clotures_pct": {
     "J+0": 3.03,
     "J+1": 2.14
    },
    "clotures_moins_marche_pct": {
     "J+0": 4.0,
     "J+1": 4.0
    },
    "plus_haut_pct": 5.87,
    "plus_bas_pct": -0.25,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 2.14,
     "+12%": 2.14
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-31",
   "symbol": "ABT",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 111.41,
   "variation_jour_pct": -1.26,
   "simulation": {
    "prix_achat_possible": 110.92,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 0.39,
    "heure_plus_haut_NY": "09:30",
    "plus_bas_ensuite_pct": -0.92,
    "heure_plus_bas_NY": "15:45",
    "garde_jusqu_au_bilan_pct": -0.82,
    "vente_a_objectif_pct": {
     "+3%": -0.82,
     "+5%": -0.82,
     "+8%": -0.82,
     "+12%": -0.82
    },
    "sorties_touchees": [],
    "prix_marche": 728.3,
    "marche_pct": -0.72
   },
   "verdict": "sans enjeu",
   "cause": "Le bond de +4,2 % lié au remboursement CMS de Cologuard Plus date de la veille. Le 31, le titre a simplement reculé avec le marché (SPY -0,89 %), un peu plus que lui, sans nouvelle du jour.",
   "certitude": "hypothèse",
   "type": "marche_general",
   "preuves": [
    {
     "titre": "Abbott Laboratories Shares Rise Following CMS Reimbursement Update for Cologuard Plus",
     "date": "2026-12-31T01:01:38Z",
     "url": "https://www.finanzen.ch/nachrichten/aktien/aktien-new-york-schluss-schwacher-vorletzter-handelstag-2026-1036856899",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Une news qui écrit elle-même que le titre a déjà pris +4,2 % la veille, puis un cours qui baisse le lendemain malgré cette bonne nouvelle : le catalyseur est déjà payé.",
   "achat_et_vente": "Il ne fallait pas acheter : un achat à l'ouverture (110,92) n'a jamais dépassé +0,39 % et finit à -0,82 %, à peu près comme le marché (-0,72 %). Aucun objectif n'a été touché, et le stop non plus.",
   "erreur_de_raisonnement": "Les deux premières analyses comptaient sur une défensive à catalyseur capable de résister au repli. Or la réaction à la news était consommée la veille et le titre a fait un peu moins bien que SPY sur la journée. L'abstention finale (« bonne nouvelle accueillie par un cours en baisse ») était la bonne lecture.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -0.82
    },
    "clotures_moins_marche_pct": {
     "J+0": -0.1
    },
    "plus_haut_pct": 0.39,
    "plus_bas_pct": -0.92,
    "vente_a_objectif_pct": {
     "+3%": -0.82,
     "+5%": -0.82,
     "+8%": -0.82,
     "+12%": -0.82
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-31",
   "symbol": "OXY",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 52.85,
   "variation_jour_pct": 0.59,
   "simulation": {
    "prix_achat_possible": 53.875,
    "stop_pct": 7,
    "heure_achat_NY": "09:30",
    "plus_haut_ensuite_pct": 0.0,
    "heure_plus_haut_NY": "09:30",
    "plus_bas_ensuite_pct": -1.62,
    "heure_plus_bas_NY": "12:45",
    "garde_jusqu_au_bilan_pct": -1.35,
    "vente_a_objectif_pct": {
     "+3%": -1.35,
     "+5%": -1.35,
     "+8%": -1.35,
     "+12%": -1.35
    },
    "sorties_touchees": [],
    "prix_marche": 728.3,
    "marche_pct": -0.72
   },
   "verdict": "sans enjeu",
   "cause": "La hausse du jour (+0,59 %) s'est faite entièrement dans le gap d'ouverture, dans une énergie légèrement positive (XOM +1,09 %, IMO +0,5 %), puis le titre a reflué toute la séance. L'accord en Algérie date de la veille et ne suffit pas à expliquer ce gap.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Un gap d'ouverture d'environ +2 % au-dessus du prix vu avant l'ouverture (52,85 puis 53,875), sans news fraîche et avec un volume de la veille à 0,87x : la hausse est faite avant qu'on puisse acheter.",
   "achat_et_vente": "Il ne fallait pas acheter à l'ouverture : le prix d'achat était le plus haut de la séance, suivi d'un creux à -1,62 % et d'un bilan à -1,35 %, pire que le marché (-0,72 %). La hausse affichée du jour n'était pas un gain accessible.",
   "erreur_de_raisonnement": "La thèse « l'énergie tient » était vraie de clôture à clôture, mais l'analyste admettait ne pas avoir le cours du pétrole ni de volume confirmant. Un titre « non étiré » la veille peut ouvrir en gap et devenir aussitôt un achat au plus haut. L'abstention a évité une petite perte.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -1.35
    },
    "clotures_moins_marche_pct": {
     "J+0": -0.63
    },
    "plus_haut_pct": 0.0,
    "plus_bas_pct": -1.62,
    "vente_a_objectif_pct": {
     "+3%": -1.35,
     "+5%": -1.35,
     "+8%": -1.35,
     "+12%": -1.35
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-31",
   "symbol": "CME",
   "statut": "proposé par un analyste puis écarté au débat (abstention ou désaccord)",
   "prix_vu": 323.29,
   "variation_jour_pct": -0.14,
   "simulation": {
    "prix_achat_possible": 323.675,
    "stop_pct": 7,
    "heure_achat_NY": "12:45",
    "plus_haut_ensuite_pct": 0.06,
    "heure_plus_haut_NY": "13:45",
    "plus_bas_ensuite_pct": -0.19,
    "heure_plus_bas_NY": "15:45",
    "garde_jusqu_au_bilan_pct": 0.06,
    "vente_a_objectif_pct": {
     "+3%": 0.06,
     "+5%": 0.06,
     "+8%": 0.06,
     "+12%": 0.06
    },
    "sorties_touchees": [],
    "prix_marche": 718.97,
    "marche_pct": 0.57
   },
   "verdict": "sans enjeu",
   "cause": "Aucun vrai mouvement : le titre finit à -0,14 % dans un marché à -0,89 %. La décision de justice contre la CFTC, connue depuis la veille, n'a déclenché ni achat ni volume.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant : un volume à 0,57x sur une news de la veille indiquait plutôt que le marché ne réagissait pas.",
   "achat_et_vente": "Acheter à 12h45 (323,675) n'aurait rien rapporté : +0,06 % au bilan, alors que le marché reprenait +0,57 % sur la même période. Pas d'enjeu, ni gain ni perte.",
   "erreur_de_raisonnement": "La force relative était réelle pendant la baisse, mais une défensive qui résiste le matin ne suit pas le rebond de l'après-midi. La news judiciaire a été prise pour un catalyseur alors que le volume faible montrait l'absence d'acheteurs.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": 0.06
    },
    "clotures_moins_marche_pct": {
     "J+0": -0.51
    },
    "plus_haut_pct": 0.06,
    "plus_bas_pct": -0.19,
    "vente_a_objectif_pct": {
     "+3%": 0.06,
     "+5%": 0.06,
     "+8%": 0.06,
     "+12%": 0.06
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-31",
   "symbol": "WNW",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 5.15,
   "variation_jour_pct": 831.71,
   "simulation": {
    "prix_achat_possible": 5.755,
    "stop_pct": 7,
    "heure_achat_NY": "12:30",
    "plus_haut_ensuite_pct": 18.42,
    "heure_plus_haut_NY": "14:45",
    "plus_bas_ensuite_pct": -33.97,
    "heure_plus_bas_NY": "13:45",
    "garde_jusqu_au_bilan_pct": -18.16,
    "vente_a_objectif_pct": {
     "+3%": 3.21,
     "+5%": 11.56,
     "+8%": 11.56,
     "+12%": 12.0
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%",
     "+12%"
    ],
    "prix_marche": 720.54,
    "marche_pct": 0.35
   },
   "verdict": "occasion ratée",
   "cause": "Cause inconnue : +832 % sur la journée sans aucune news fournie. Rien ne permet de dire s'il s'agit d'une annonce non captée ou d'une pure flambée spéculative sur un petit titre.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant. La garde l'a vu à 12h25 NY, une fois l'essentiel de la hausse déjà fait.",
   "achat_et_vente": "La simulation montre un gain seulement avec une vente immédiate à objectif (+3 % à +12 % touchés, soit +3,2 % à +12 % encaissés). Garder jusqu'au bilan coûtait -18 %, avec un creux à -34 % qui enfonce largement le stop de 7 %. Sans cause identifiée, cela ne se joue qu'en très petite taille, avec un ordre de vente posé dès l'achat.",
   "erreur_de_raisonnement": "Le titre n'a jamais été étudié en réunion, il n'y a donc pas de raisonnement à juger. Ne pas courir après une hausse verticale sans cause documentée reste cohérent avec les règles du desk, même si la simulation affichait un gain à objectif court.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -0.43
    },
    "clotures_moins_marche_pct": {
     "J+0": -0.78
    },
    "plus_haut_pct": 18.42,
    "plus_bas_pct": -33.97,
    "vente_a_objectif_pct": {
     "+3%": 3.21,
     "+5%": 11.56,
     "+8%": 11.56,
     "+12%": 12.0
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-31",
   "symbol": "JEM",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 5.6,
   "variation_jour_pct": 69.09,
   "simulation": {
    "prix_achat_possible": 6.8,
    "stop_pct": 7,
    "heure_achat_NY": "13:15",
    "plus_haut_ensuite_pct": 8.68,
    "heure_plus_haut_NY": "13:30",
    "plus_bas_ensuite_pct": -21.32,
    "heure_plus_bas_NY": "14:15",
    "garde_jusqu_au_bilan_pct": -7.0,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": -7.0
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%",
     "+12%"
    ],
    "prix_marche": 719.62,
    "marche_pct": 0.48
   },
   "verdict": "occasion ratée",
   "cause": "Cause inconnue : +69 % sans aucune news fournie. Le profil (pic puis chute de plus de 20 % en moins d'une heure) ressemble à une flambée spéculative, mais rien ne l'établit.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant. Le titre a été repéré à 13h10 NY, déjà en pleine verticale.",
   "achat_et_vente": "Un achat à 13h15 (6,80) atteignait son plus haut (+8,68 %) quinze minutes plus tard, puis tombait à -21 %. Seuls les objectifs de +3 % à +8 % étaient gagnants ; viser +12 % ou garder finissait au stop (-7 %). Gain possible uniquement avec une vente quasi immédiate.",
   "erreur_de_raisonnement": "Le titre n'a pas été étudié, il n'y a pas de raisonnement à juger. L'occasion existait mais tenait à une fenêtre de quinze minutes sans cause connue : ce n'est pas un raté d'analyse.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -14.34
    },
    "clotures_moins_marche_pct": {
     "J+0": -14.82
    },
    "plus_haut_pct": 8.68,
    "plus_bas_pct": -21.32,
    "vente_a_objectif_pct": {
     "+3%": 3.0,
     "+5%": 5.0,
     "+8%": 8.0,
     "+12%": -7.0
    },
    "verdict": "occasion ratée"
   }
  },
  {
   "jour": "2026-12-31",
   "symbol": "DFLI",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 5.21,
   "variation_jour_pct": 28.54,
   "simulation": {
    "prix_achat_possible": 4.91,
    "stop_pct": 7,
    "heure_achat_NY": "09:45",
    "plus_haut_ensuite_pct": 15.38,
    "heure_plus_haut_NY": "12:15",
    "plus_bas_ensuite_pct": -6.11,
    "heure_plus_bas_NY": "10:45",
    "garde_jusqu_au_bilan_pct": 4.58,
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
    "prix_marche": 725.27,
    "marche_pct": -0.3
   },
   "verdict": "occasion ratée",
   "cause": "Seul déclencheur identifié : un tribunal du Nevada a rejeté la motion anti-SLAPP, ce qui laisse se poursuivre le procès de Dragonfly sur sa marque Battle Born. La news est sortie avant l'ouverture et le sens concorde, mais +28,5 % dépasse largement la portée d'une décision de procédure, donc une part spéculative est probable.",
   "certitude": "hypothèse",
   "type": "reglementation",
   "preuves": [
    {
     "titre": "Nevada Court Denies Anti-SLAPP Motion in Dragonfly Energy Lawsuit",
     "date": "2026-12-31T14:06:27Z",
     "url": "https://www.globenewswire.com/news-release/2026/12/30/3428478/0/en/dragonfly-energy-prevails-in-key-court-ruling-as-will-prowse-s-anti-slapp-motion-is-denied.html",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Un communiqué judiciaire favorable publié avant l'ouverture (14h06 UTC) sur une petite valeur autour de 5 $, que la garde voit déjà en forte hausse dans les dix premières minutes.",
   "achat_et_vente": "Un achat à 09h45 (4,91) était gagnant : tous les objectifs jusqu'à +12 % ont été touchés et le plus haut (+15,4 %) est venu à 12h15. Il fallait vendre à l'objectif, entre +8 % et +12 % : garder jusqu'au bilan ne laissait que +4,6 %. Le creux de 10h45 (-6,1 %) a frôlé le stop de 7 %, donc taille réduite.",
   "erreur_de_raisonnement": "Le titre a été repéré par la garde avec sa news disponible, mais jamais porté en réunion. C'est un défaut de circuit plus que de jugement : une alerte de la garde accompagnée d'une news datée d'avant l'ouverture aurait mérité un examen rapide.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": 4.58
    },
    "clotures_moins_marche_pct": {
     "J+0": 4.88
    },
    "plus_haut_pct": 15.38,
    "plus_bas_pct": -6.11,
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
   "jour": "2026-12-31",
   "symbol": "SGLY",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 7.2,
   "variation_jour_pct": -25.43,
   "simulation": {
    "prix_achat_possible": 6.55,
    "stop_pct": 7,
    "heure_achat_NY": "09:45",
    "plus_haut_ensuite_pct": 0.0,
    "heure_plus_haut_NY": "09:45",
    "plus_bas_ensuite_pct": -12.75,
    "heure_plus_bas_NY": "12:30",
    "garde_jusqu_au_bilan_pct": -8.24,
    "vente_a_objectif_pct": {
     "+3%": -8.24,
     "+5%": -8.24,
     "+8%": -8.24,
     "+12%": -8.24
    },
    "sorties_touchees": [
     "+3%",
     "+5%",
     "+8%",
     "+12%"
    ],
    "prix_marche": 725.27,
    "marche_pct": -0.3
   },
   "verdict": "bonne abstention",
   "cause": "Chute de 25 % sans aucune news fournie, alors que le marché ne recule que de 0,9 % : la cause propre au titre est inconnue.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant ; une chute de 25 % sans catalyseur identifié est en soi un motif pour ne pas y toucher.",
   "achat_et_vente": "Il ne fallait pas acheter : après l'entrée possible à 9h45 (6,55), aucun rebond (plus haut 0,0 %), un creux à -12,75 % à 12h30 et -8,24 % au bilan. Aucun point de vente gagnant n'existait.",
   "erreur_de_raisonnement": "Pas de thèse du desk à juger : le titre a été repéré par la garde mais jamais étudié. Ne pas tenter le rebond sur une chute inexpliquée était la bonne conduite.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -7.56
    },
    "clotures_moins_marche_pct": {
     "J+0": -7.26
    },
    "plus_haut_pct": 0.0,
    "plus_bas_pct": -12.75,
    "vente_a_objectif_pct": {
     "+3%": -8.24,
     "+5%": -8.24,
     "+8%": -8.24,
     "+12%": -8.24
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-31",
   "symbol": "TGB",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 7.18,
   "variation_jour_pct": 24.18,
   "simulation": {
    "prix_achat_possible": 7.18,
    "stop_pct": 7,
    "heure_achat_NY": "10:00",
    "plus_haut_ensuite_pct": 2.02,
    "heure_plus_haut_NY": "10:15",
    "plus_bas_ensuite_pct": -0.7,
    "heure_plus_bas_NY": "11:15",
    "garde_jusqu_au_bilan_pct": 0.14,
    "vente_a_objectif_pct": {
     "+3%": 0.14,
     "+5%": 0.14,
     "+8%": 0.14,
     "+12%": 0.14
    },
    "sorties_touchees": [],
    "prix_marche": 726.94,
    "marche_pct": -0.53
   },
   "verdict": "sans enjeu",
   "cause": "Probable effet sectoriel du tarif douanier de 15 % sur le cuivre raffiné importé : toutes les minières de cuivre montent le même jour (FCX +12,5 %, IE +16 %, ERO +4,9 %, TECK +4,3 %, SCCO +4,5 %). Aucune news ne nomme TGB directement.",
   "certitude": "hypothèse",
   "type": "secteur",
   "preuves": [],
   "signal_a_reperer": "Une annonce de tarif sur le cuivre avant l'ouverture (11h32 UTC) avec des minières en hausse en pré-marché : il faut passer en revue tout le panier cuivre avant la cloche, petits producteurs compris.",
   "achat_et_vente": "Quand le desk l'a vu (10h00 NY, 7,18), l'essentiel de la hausse de 24 % était fait : plus haut ensuite +2,02 % seulement, +0,14 % au bilan. Aucun objectif touché, donc ni achat utile ni perte. Le gain n'était accessible qu'en se positionnant avant ou à l'ouverture.",
   "erreur_de_raisonnement": "Pas de thèse du desk : titre repéré par la garde, jamais étudié. Le seul défaut est de délai : le catalyseur sectoriel était public trois heures avant l'ouverture.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": 0.14
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.67
    },
    "plus_haut_pct": 2.02,
    "plus_bas_pct": -0.7,
    "vente_a_objectif_pct": {
     "+3%": 0.14,
     "+5%": 0.14,
     "+8%": 0.14,
     "+12%": 0.14
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-31",
   "symbol": "IE",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 6.25,
   "variation_jour_pct": 15.99,
   "simulation": {
    "prix_achat_possible": 6.275,
    "stop_pct": 7,
    "heure_achat_NY": "12:00",
    "plus_haut_ensuite_pct": 0.72,
    "heure_plus_haut_NY": "12:15",
    "plus_bas_ensuite_pct": -2.47,
    "heure_plus_bas_NY": "15:45",
    "garde_jusqu_au_bilan_pct": -2.31,
    "vente_a_objectif_pct": {
     "+3%": -2.31,
     "+5%": -2.31,
     "+8%": -2.31,
     "+12%": -2.31
    },
    "sorties_touchees": [],
    "prix_marche": 721.35,
    "marche_pct": 0.24
   },
   "verdict": "bonne abstention",
   "cause": "Tarif de 15 % sur les importations de cuivre raffiné annoncé avant l'ouverture : Ivanhoe Electric est citée nommément parmi les minières américaines en hausse dès les échanges hors séance.",
   "certitude": "confirmée",
   "type": "reglementation",
   "preuves": [
    {
     "titre": "U.S. Mining Stocks Rally Following New Copper Import Tariffs",
     "date": "2026-12-31T14:02:53Z",
     "url": "https://www.moomoo.com/news/post/1008941550/us-mining-stocks-gain-in-early-extended-hours-after-fresh",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "La dépêche de 14h02 UTC signalait déjà la hausse d'IE en pré-marché après le tarif : le signal existait avant l'ouverture, pas à midi.",
   "achat_et_vente": "Vu à 12h00 NY (6,275), c'était trop tard : plus haut ensuite +0,72 %, creux à -2,47 %, -2,31 % au bilan. Il ne fallait pas acheter à ce stade ; la hausse du jour était faite avant et à l'ouverture.",
   "erreur_de_raisonnement": "Pas de thèse du desk : titre jamais étudié en réunion. L'abstention était correcte, car poursuivre à mi-séance un gap sur news du matin aurait coûté 2 %.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -2.31
    },
    "clotures_moins_marche_pct": {
     "J+0": -2.55
    },
    "plus_haut_pct": 0.72,
    "plus_bas_pct": -2.47,
    "vente_a_objectif_pct": {
     "+3%": -2.31,
     "+5%": -2.31,
     "+8%": -2.31,
     "+12%": -2.31
    },
    "verdict": "bonne abstention"
   }
  },
  {
   "jour": "2026-12-31",
   "symbol": "FCX",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 56.5,
   "variation_jour_pct": 12.51,
   "simulation": {
    "prix_achat_possible": 56.925,
    "stop_pct": 7,
    "heure_achat_NY": "09:45",
    "plus_haut_ensuite_pct": 0.58,
    "heure_plus_haut_NY": "10:15",
    "plus_bas_ensuite_pct": -1.53,
    "heure_plus_bas_NY": "11:45",
    "garde_jusqu_au_bilan_pct": -1.15,
    "vente_a_objectif_pct": {
     "+3%": -1.15,
     "+5%": -1.15,
     "+8%": -1.15,
     "+12%": -1.15
    },
    "sorties_touchees": [],
    "prix_marche": 725.27,
    "marche_pct": -0.3
   },
   "verdict": "sans enjeu",
   "cause": "Annonce par le président Trump d'un tarif de 15 % sur le cuivre raffiné importé, favorable aux producteurs américains comme Freeport ; les valeurs cuivre montaient dès le pré-marché. Le remboursement d'obligations de la filiale indonésienne (FCX-2) est sans rapport avec le mouvement.",
   "certitude": "confirmée",
   "type": "reglementation",
   "preuves": [
    {
     "titre": "President Trump Announces 15% Tariff on Refined Copper Imports",
     "date": "2026-12-31T11:32:02Z",
     "url": "https://www.marketscreener.com/news/copper-stocks-rise-pre-bell-after-trump-imposes-15-tariff-on-refined-copper-imports-ce7959d9db88fe20",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Dépêche de 11h32 UTC annonçant le tarif cuivre avec hausse des minières avant la cloche : un catalyseur réglementaire sectoriel visible deux heures avant l'ouverture.",
   "achat_et_vente": "À 9h45 NY (56,925), la hausse de 12,5 % était déjà dans le prix : plus haut ensuite +0,58 %, creux à -1,53 %, -1,15 % au bilan. Pas d'achat utile après l'ouverture, car le gain s'est fait dans le gap et n'était pas accessible.",
   "erreur_de_raisonnement": "Pas de thèse du desk : titre repéré par la garde, non étudié. Ne pas poursuivre un gap de 12 % déjà fait sur une grande capitalisation était raisonnable.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -1.15
    },
    "clotures_moins_marche_pct": {
     "J+0": -0.85
    },
    "plus_haut_pct": 0.58,
    "plus_bas_pct": -1.53,
    "vente_a_objectif_pct": {
     "+3%": -1.15,
     "+5%": -1.15,
     "+8%": -1.15,
     "+12%": -1.15
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-31",
   "symbol": "OLN",
   "statut": "signalé par le scanner, non proposé par les analystes",
   "prix_vu": 14.705,
   "variation_jour_pct": 5.98,
   "simulation": {
    "prix_achat_possible": 14.71,
    "stop_pct": 7,
    "heure_achat_NY": "15:30",
    "plus_haut_ensuite_pct": 0.61,
    "heure_plus_haut_NY": "15:45",
    "plus_bas_ensuite_pct": -0.92,
    "heure_plus_bas_NY": "15:30",
    "garde_jusqu_au_bilan_pct": 0.0,
    "vente_a_objectif_pct": {
     "+3%": 0.0,
     "+5%": 0.0,
     "+8%": 0.0,
     "+12%": 0.0
    },
    "sorties_touchees": [],
    "prix_marche": 723.44,
    "marche_pct": -0.05
   },
   "verdict": "sans enjeu",
   "cause": "Hausse de 6 % sans news fournie, à contre-courant d'un marché en baisse : cause inconnue.",
   "certitude": "inconnue",
   "type": "inconnu",
   "preuves": [],
   "signal_a_reperer": "Aucun signal visible avant.",
   "achat_et_vente": "Signalé à 15h30 NY (14,71), en fin de séance : plus haut ensuite +0,61 %, 0,0 % au bilan. Rien à gagner ni à perdre, il n'y avait pas lieu d'acheter.",
   "erreur_de_raisonnement": "Pas de thèse du desk : signalé par le scanner mais non proposé par les analystes. Sans catalyseur identifié et à 30 minutes de la clôture, ne pas le proposer était cohérent.",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": 0.0
    },
    "clotures_moins_marche_pct": {
     "J+0": 0.05
    },
    "plus_haut_pct": 0.61,
    "plus_bas_pct": -0.92,
    "vente_a_objectif_pct": {
     "+3%": 0.0,
     "+5%": 0.0,
     "+8%": 0.0,
     "+12%": 0.0
    },
    "verdict": "sans enjeu"
   }
  },
  {
   "jour": "2026-12-31",
   "symbol": "ANT",
   "statut": "repéré par la garde, jamais étudié en réunion",
   "prix_vu": 146.97,
   "variation_jour_pct": -5.64,
   "simulation": {
    "prix_achat_possible": 147.42,
    "stop_pct": 7,
    "heure_achat_NY": "10:00",
    "plus_haut_ensuite_pct": 0.05,
    "heure_plus_haut_NY": "10:00",
    "plus_bas_ensuite_pct": -3.68,
    "heure_plus_bas_NY": "12:30",
    "garde_jusqu_au_bilan_pct": -1.81,
    "vente_a_objectif_pct": {
     "+3%": -1.81,
     "+5%": -1.81,
     "+8%": -1.81,
     "+12%": -1.81
    },
    "sorties_touchees": [],
    "prix_marche": 726.94,
    "marche_pct": -0.53
   },
   "verdict": "sans enjeu",
   "cause": "Deux nouvelles négatives sont tombées avant l'ouverture : une attaque informatique visant Anthropic, puis l'annonce d'une priorité à la sécurité en 2027 quitte à ralentir le développement des modèles. Le marché et les valeurs IA reculaient aussi (SPY -0,9 %, CRWV -4,2 %), et aucune news ne lie explicitement la baisse à ces annonces. ANT-2 concerne Anteros Metals, une autre société, et ANT-1 est postérieure.",
   "certitude": "hypothèse",
   "type": "contrat_ou_produit",
   "preuves": [
    {
     "titre": "Anthropic Targeted in Security Breach",
     "date": "2026-12-31T11:31:41Z",
     "url": "https://www.marketscreener.com/news/anthropic-targeted-in-hacking-attack-similar-to-google-ce7959d9d881f720",
     "connue_au_moment_du_choix": true
    },
    {
     "titre": "Anthropic to Prioritize AI Security in 2027",
     "date": "2026-12-31T12:31:51Z",
     "url": "https://www.marketscreener.com/news/anthropic-to-further-prioritize-ai-security-in-2027-even-if-development-slows-ce7959d9db8df620",
     "connue_au_moment_du_choix": true
    }
   ],
   "signal_a_reperer": "Avant l'ouverture, un incident de sécurité (11h31 UTC) suivi d'une annonce de développement ralenti (12h31 UTC), sur un titre proche de son objectif de cours relevé la veille : un cumul qui annonce une ouverture sous pression.",
   "achat_et_vente": "Acheter à 10h00 NY (147,42) n'aurait rien rapporté : plus haut +0,05 %, creux à -3,68 % à 12h30, -1,81 % au bilan, sans toucher le stop. Pas d'achat à faire le jour même ; il faudrait d'abord voir le titre se stabiliser et l'impact du piratage clarifié.",
   "erreur_de_raisonnement": "Pas de thèse du desk : titre repéré par la garde, jamais étudié. Ne pas acheter la baisse sur des nouvelles négatives fraîches et encore floues était prudent ; il faut seulement écarter les news d'homonymes de ticker (Anteros Metals).",
   "suite": {
    "seances_suivies": 0,
    "clotures_pct": {
     "J+0": -1.81
    },
    "clotures_moins_marche_pct": {
     "J+0": -1.28
    },
    "plus_haut_pct": 0.05,
    "plus_bas_pct": -3.68,
    "vente_a_objectif_pct": {
     "+3%": -1.81,
     "+5%": -1.81,
     "+8%": -1.81,
     "+12%": -1.81
    },
    "verdict": "sans enjeu"
   }
  }
 ],
 "selection": {
  "reunions_notees": 39,
  "horizons": {
   "1": {
    "reunions": 35,
    "ancienne": -0.5,
    "nouvelle": 3.7,
    "nouvelle_gagne": 16
   },
   "5": {
    "reunions": 23,
    "ancienne": -2.06,
    "nouvelle": -2.13,
    "nouvelle_gagne": 12
   },
   "7": {
    "reunions": 16,
    "ancienne": -2.09,
    "nouvelle": -3.3,
    "nouvelle_gagne": 5
   }
  }
 },
 "dernier_cycle": {
  "id": "2026-12-31_2019",
  "timestamp": "2026-12-31T20:19:36.802402+00:00",
  "president": "claude",
  "risk_level": "equilibre",
  "style": "swing",
  "erreurs": [
   "analyse GPT : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/.",
   "risk manager : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/.",
   "vérificateur : RateLimitError — Error code: 429 - You have no credits remaining. Add credits to continue using the API at https://platform.openai.com/settings/organization/billing/."
  ],
  "steps": {
   "crypto": {
    "fiches": {
     "BTC/USD": {
      "nom": "Bitcoin",
      "prix": 49194.990000000005,
      "ecart_cotation_pct": 0.02,
      "variation_24h_pct": 1.74,
      "variation_7j_pct": 1.78,
      "depuis_le_plus_haut_24h_pct": -4.21,
      "en_portefeuille": true,
      "pourquoi_ici": [
       "tendance"
      ],
      "rang_tendance": 3,
      "titres_qui_la_citent": [
       "Bitcoin battles for $50K as US stocks fall in last 2026 trading session",
       "'NYE day massacre': Bond market melts down, hitting bitcoin, as Trump approves copper tariffs, mulls Iran strikes",
       "Bitcoin active addresses fall 11% in a week to lowest since 2019",
       "Bitcoin ETFs draw $53M in inflows on penultimate trading day of 2026"
      ],
      "avis_sonnet": {
       "note": 2,
       "type": "hausse",
       "resume": "Tendance n°3, +1,7% sur 24h et 7j. Entrées ETF de 53 M$ et liquidations de shorts, mais obligataire fragile et adresses actives au plus bas."
      }
     },
     "HYPE/USD": {
      "nom": "Hype",
      "prix": 70.63499999999999,
      "ecart_cotation_pct": 0.5,
      "variation_24h_pct": 8.93,
      "variation_7j_pct": 3.31,
      "depuis_le_plus_haut_24h_pct": -1.16,
      "pourquoi_ici": [
       "hausse"
      ],
      "avis_sonnet": {
       "note": 1,
       "type": "hausse",
       "resume": "+8,9% sur 24h, +3,3% sur 7j, près du plus haut du jour. Aucun titre de presse, cause inconnue."
      }
     },
     "XTZ/USD": {
      "nom": "Tezos",
      "prix": 0.1914765,
      "ecart_cotation_pct": 0.6,
      "variation_24h_pct": 4.31,
      "variation_7j_pct": -0.41,
      "depuis_le_plus_haut_24h_pct": -4.8,
      "pourquoi_ici": [
       "hausse"
      ],
      "avis_sonnet": {
       "note": 1,
       "type": "hausse",
       "resume": "+4,3% sur 24h mais 7j à plat (-0,4%). Aucun titre ne la cite, cause inconnue."
      }
     },
     "FIL/USD": {
      "nom": "Filecoin",
      "prix": 0.451507,
      "ecart_cotation_pct": 0.31,
      "variation_24h_pct": 3.27,
      "variation_7j_pct": 3.71,
      "depuis_le_plus_haut_24h_pct": -1.85,
      "pourquoi_ici": [
       "hausse"
      ],
      "avis_sonnet": {
       "note": 1,
       "type": "hausse",
       "resume": "+3,3% sur 24h et +3,7% sur 7j, hausse propre. Aucun titre ne la cite, cause inconnue."
      }
     }
    },
    "achetables": [
     "BTC/USD",
     "HYPE/USD",
     "XTZ/USD",
     "FIL/USD"
    ],
    "news": [
     {
      "titre": "Crypto’s New Year’s resolutions: What industry leaders want to see in 2027",
      "source": "Cointelegraph",
      "date": "2026-12-31T18:00:00+00:00"
     },
     {
      "titre": "Bitcoin battles for $50K as US stocks fall in last 2026 trading session",
      "source": "Cointelegraph",
      "date": "2026-12-31T17:32:01+00:00"
     },
     {
      "titre": "Ethereum researcher urges privacy protocol withdrawals, warns $500M at risk",
      "source": "Cointelegraph",
      "date": "2026-12-31T16:59:29+00:00"
     },
     {
      "titre": "'NYE day massacre': Bond market melts down, hitting bitcoin, as Trump approves copper tariffs, mulls Iran strikes",
      "source": "CoinDesk",
      "date": "2026-12-31T16:02:46+00:00"
     },
     {
      "titre": "Crypto for Advisors: Crypto is about to get boring, and that's a good thing",
      "source": "CoinDesk",
      "date": "2026-12-31T16:02:11+00:00"
     },
     {
      "titre": "Crypto's center of gravity moves to New York",
      "source": "CoinDesk",
      "date": "2026-12-31T15:00:00+00:00"
     },
     {
      "titre": "A serial hacker? Bittensor attacker’s wallets linked to 19 incidents",
      "source": "Cointelegraph",
      "date": "2026-12-31T12:40:29+00:00"
     },
     {
      "titre": "Latvia draws Polish firms seeking crypto licenses amid MiCA deadlock",
      "source": "Cointelegraph",
      "date": "2026-12-31T12:30:00+00:00"
     },
     {
      "titre": "Bitcoin active addresses fall 11% in a week to lowest since 2019",
      "source": "Cointelegraph",
      "date": "2026-12-31T10:25:50+00:00"
     },
     {
      "titre": "Bitcoin ETFs draw $53M in inflows on penultimate trading day of 2026",
      "source": "Cointelegraph",
      "date": "2026-12-31T08:38:29+00:00"
     },
     {
      "titre": "U.S. agencies, led by NSA, call for urgent post-quantum upgrade as older encryption faces faster phase-out",
      "source": "CoinDesk",
      "date": "2026-12-31T07:29:15+00:00"
     },
     {
      "titre": "Bitcoin dev stands by Waystone compromise despite NSA warning",
      "source": "Cointelegraph",
      "date": "2026-12-31T05:09:07+00:00"
     }
    ],
    "presélection": {
     "HYPE/USD": [
      "hausse"
     ],
     "XTZ/USD": [
      "hausse"
     ],
     "FIL/USD": [
      "hausse"
     ],
     "BTC/USD": [
      "tendance"
     ],
     "ARB/USD": [
      "tendance"
     ]
    },
    "tri_sonnet": {
     "HYPE/USD": {
      "note": 1,
      "type": "hausse",
      "resume": "+8,9% sur 24h, +3,3% sur 7j, près du plus haut du jour. Aucun titre de presse, cause inconnue."
     },
     "XTZ/USD": {
      "note": 1,
      "type": "hausse",
      "resume": "+4,3% sur 24h mais 7j à plat (-0,4%). Aucun titre ne la cite, cause inconnue."
     },
     "FIL/USD": {
      "note": 1,
      "type": "hausse",
      "resume": "+3,3% sur 24h et +3,7% sur 7j, hausse propre. Aucun titre ne la cite, cause inconnue."
     },
     "BTC/USD": {
      "note": 2,
      "type": "hausse",
      "resume": "Tendance n°3, +1,7% sur 24h et 7j. Entrées ETF de 53 M$ et liquidations de shorts, mais obligataire fragile et adresses actives au plus bas."
     },
     "ARB/USD": {
      "note": 0,
      "type": "rien",
      "resume": "Tendance n°12 sans titre, 24h à plat, -10,4% sur 7j et -6,9% sous le plus haut. Cause inconnue."
     }
    }
   },
   "recherche": {
    "resume": "S&P 500 en baisse de 0.90 % aujourd'hui. Plus forte hausse des titres suivis : OLN (+5.94 %). Plus forte baisse : CNK (-1.98 %). 12 actualité(s) collectée(s).",
    "snapshots": {
     "ERO": {
      "prix": 20.27,
      "variation_jour_pct": 5.35,
      "variation_depuis_ouverture_pct": -1.84,
      "volume": 64615,
      "plus_haut": 20.69,
      "plus_bas": 20.105
     },
     "ADM": {
      "prix": 62.915,
      "variation_jour_pct": 1.46,
      "variation_depuis_ouverture_pct": 1.02,
      "volume": 161753,
      "plus_haut": 62.965,
      "plus_bas": 62.12
     },
     "XEL": {
      "prix": 78.65,
      "variation_jour_pct": -0.24,
      "variation_depuis_ouverture_pct": -0.61,
      "volume": 319232,
      "plus_haut": 79.86,
      "plus_bas": 78.355
     },
     "CHRW": {
      "prix": 150.8,
      "variation_jour_pct": 3.68,
      "variation_depuis_ouverture_pct": 3.4,
      "volume": 84825,
      "plus_haut": 151.89,
      "plus_bas": 145.835
     },
     "CVLT": {
      "prix": 199.34,
      "variation_jour_pct": 0.64,
      "variation_depuis_ouverture_pct": -0.95,
      "volume": 49910,
      "plus_haut": 202.81,
      "plus_bas": 194.48
     },
     "ZIM": {
      "prix": 34.175,
      "variation_jour_pct": 1.44,
      "variation_depuis_ouverture_pct": 1.08,
      "volume": 61515,
      "plus_haut": 34.265,
      "plus_bas": 33.8
     },
     "BG": {
      "prix": 90.82,
      "variation_jour_pct": 3.32,
      "variation_depuis_ouverture_pct": 2.01,
      "volume": 35478,
      "plus_haut": 91.34,
      "plus_bas": 89.03
     },
     "PLAY": {
      "prix": 11.125,
      "variation_jour_pct": 4.17,
      "variation_depuis_ouverture_pct": 3.01,
      "volume": 99405,
      "plus_haut": 11.13,
      "plus_bas": 10.56
     },
     "ELVN": {
      "prix": 44.5,
      "variation_jour_pct": -1.05,
      "variation_depuis_ouverture_pct": -1.03,
      "volume": 31420,
      "plus_haut": 44.965,
      "plus_bas": 43.51
     },
     "SCCO": {
      "prix": 146.41,
      "variation_jour_pct": 4.91,
      "variation_depuis_ouverture_pct": -1.18,
      "volume": 138258,
      "plus_haut": 150.855,
      "plus_bas": 146.19
     },
     "PLTR": {
      "prix": 210.53,
      "variation_jour_pct": -1.1,
      "variation_depuis_ouverture_pct": -1.76,
      "volume": 234166,
      "plus_haut": 215.145,
      "plus_bas": 207.205
     },
     "RBRK": {
      "prix": 167.64,
      "variation_jour_pct": 1.84,
      "variation_depuis_ouverture_pct": 0.05,
      "volume": 167503,
      "plus_haut": 170.12,
      "plus_bas": 163.78
     },
     "WEN": {
      "prix": 10.11,
      "variation_jour_pct": 2.12,
      "variation_depuis_ouverture_pct": 2.48,
      "volume": 338299,
      "plus_haut": 10.135,
      "plus_bas": 9.79
     },
     "CNK": {
      "prix": 38.19,
      "variation_jour_pct": -1.98,
      "variation_depuis_ouverture_pct": -2.39,
      "volume": 29594,
      "plus_haut": 39.27,
      "plus_bas": 38.15
     },
     "PEN": {
      "prix": 325.28,
      "variation_jour_pct": 0.14,
      "variation_depuis_ouverture_pct": 0.1,
      "volume": 10803,
      "plus_haut": 325.32,
      "plus_bas": 324.29
     },
     "BWIN": {
      "prix": 32.455,
      "variation_jour_pct": 0.08,
      "variation_depuis_ouverture_pct": 0.08,
      "volume": 54451,
      "plus_haut": 32.475,
      "plus_bas": 32.43
     },
     "ABT": {
      "prix": 110.175,
      "variation_jour_pct": -1.11,
      "variation_depuis_ouverture_pct": -0.67,
      "volume": 210252,
      "plus_haut": 111.35,
      "plus_bas": 110.165
     },
     "ADI": {
      "prix": 349.6,
      "variation_jour_pct": -1.44,
      "variation_depuis_ouverture_pct": -1.37,
      "volume": 20965,
      "plus_haut": 354.85,
      "plus_bas": 347.13
     },
     "OLN": {
      "prix": 14.705,
      "variation_jour_pct": 5.94,
      "variation_depuis_ouverture_pct": 4.44,
      "volume": 355599,
      "plus_haut": 14.79,
      "plus_bas": 14.08
     },
     "EC": {
      "prix": 12.29,
      "variation_jour_pct": 0.99,
      "variation_depuis_ouverture_pct": -0.97,
      "volume": 55602,
      "plus_haut": 12.47,
      "plus_bas": 12.24
     },
     "RTX": {
      "prix": 207.25,
      "variation_jour_pct": -0.96,
      "variation_depuis_ouverture_pct": -0.39,
      "volume": 66630,
      "plus_haut": 208.54,
      "plus_bas": 206.1
     },
     "SGRY": {
      "prix": 27.785,
      "variation_jour_pct": 0.62,
      "variation_depuis_ouverture_pct": 0.65,
      "volume": 175283,
      "plus_haut": 27.86,
      "plus_bas": 27.535
     },
     "NTNX": {
      "prix": 52.83,
      "variation_jour_pct": 0.81,
      "variation_depuis_ouverture_pct": 0.78,
      "volume": 198407,
      "plus_haut": 53.01,
      "plus_bas": 52.05
     },
     "TECK": {
      "prix": 50.78,
      "variation_jour_pct": 5.06,
      "variation_depuis_ouverture_pct": -0.37,
      "volume": 196896,
      "plus_haut": 51.26,
      "plus_bas": 50.34
     }
    },
    "news": [
     {
      "symbol": "EC",
      "titre": "Ecopetrol Announces Continuation of Market Maker Program for 2027",
      "source": "fiscal.ai",
      "date": "2026-12-31T19:02:18Z",
      "url": "https://www.prnewswire.com/news-releases/ecopetrol-announces-the-continuation-of-its-market-maker-program-for-its-shares-listed-on-the-bolsa-de-colombia-during-2027-302977034.html"
     },
     {
      "symbol": "EC",
      "titre": "Ecopetrol to Receive COP 9.93 Trillion for Fuel Price Stabilization Fund Obligations",
      "source": "fiscal.ai",
      "date": "2026-12-30T23:02:08Z",
      "url": "https://www.prnewswire.com/news-releases/ecopetrol-group-and-the-national-government-make-progress-on-fepc-obligations-with-payments-for-the-first-three-quarters-of-2026-scheduled-for-2027-302976380.html"
     },
     {
      "symbol": "XEL",
      "titre": "Xcel Energy Signs 20-Year Electricity Supply Contract for Data Center",
      "source": "fiscal.ai",
      "date": "2026-12-31T13:02:19Z",
      "url": "https://www.marketscreener.com/news/xcel-energy-strikes-20-year-electricity-supply-contract-for-data-center-ce7959d9db8df12d"
     },
     {
      "symbol": "CVLT",
      "titre": "Bronstein, Gewirtz & Grossman, LLC Initiates an Investigation into Allegations Against CommVault Systems, Inc.",
      "source": "fiscal.ai",
      "date": "2026-12-31T14:31:59Z",
      "url": "https://stockhouse.com/news/press-releases/2026/12/31/bronstein-gewirtz-grossman-llc-initiates-an-investigation-into-allegatio11"
     },
     {
      "symbol": "ABT",
      "titre": "Abbott Laboratories Shares Rise Following CMS Reimbursement Update for Cologuard Plus",
      "source": "fiscal.ai",
      "date": "2026-12-31T01:01:38Z",
      "url": "https://www.finanzen.ch/nachrichten/aktien/aktien-new-york-schluss-schwacher-vorletzter-handelstag-2026-1036856899"
     },
     {
      "symbol": "ABT",
      "titre": "Evercore Maintains Buy Rating for Abbott Laboratories",
      "source": "fiscal.ai",
      "date": "2026-12-30T22:31:45Z",
      "url": "https://www.moomoo.com/hans/news/post/1008873301/evercore-maintains-abbott-laboratories-abtus-with-buy-rating-maintains-target"
     },
     {
      "symbol": "PLTR",
      "titre": "Palantir Technologies Stock Hits Record High Amid Strong Maven Contract Projections",
      "source": "fiscal.ai",
      "date": "2026-12-31T11:31:29Z",
      "url": "https://www.moomoo.com/news/post/1008931031/palantir-pltrus-shares-have-doubled-from-their-june-lows-to"
     },
     {
      "symbol": "RTX",
      "titre": "RTX's Raytheon Wins $548.5 Million US Navy Contract",
      "source": "fiscal.ai",
      "date": "2026-12-31T01:01:54Z",
      "url": "https://www.marketscreener.com/news/rtx-s-raytheon-wins-548-5-million-us-navy-contract-ce7959d9d98af62c"
     },
     {
      "symbol": "ADI",
      "titre": "Analog Devices Completes Acquisition of Stratacache's Eugene, Oregon Fabrication Facility",
      "source": "fiscal.ai",
      "date": "2026-12-31T01:02:11Z",
      "url": "https://www.fidelity.com/news/article/mergers-and-acquisitions/202612301835BIZWIRE_USPR_____20261230_BW544761"
     },
     {
      "symbol": "ELVN",
      "titre": "Enliven Therapeutics Announces First Patient Dosed in the ENABLE-2 Pivotal Phase 3 Trial of Relcobatinib",
      "source": "fiscal.ai",
      "date": "2026-12-30T23:01:55Z",
      "url": "https://www.prnewswire.com/news-releases/enliven-therapeutics-announces-first-patient-dosed-in-the-enable-2-pivotal-phase-3-trial-of-relcobatinib-elvn-001-in-patients-with-previously-treated-chronic-myeloid-leukemia-302976651.html"
     },
     {
      "symbol": "CHRW",
      "titre": "C.H. Robinson Provides Update on 2027 Insurance Renewal",
      "source": "fiscal.ai",
      "date": "2026-12-31T19:02:35Z",
      "url": "https://ayondo.com/en/market-news/newswire?isin=KYY535491043"
     },
     {
      "symbol": "CNK",
      "titre": "Cinemark Announces Record-Breaking Domestic Box Office Performance for 2026",
      "source": "fiscal.ai",
      "date": "2026-12-30T23:02:13Z",
      "url": "https://ir.cinemark.com/news-events/press-releases/detail/657/cinemark-celebrates-best-domestic-box-office-year-in"
     }
    ],
    "placements_refuges": {
     "GLD": {
      "prix": 327.53,
      "variation_jour_pct": 1.65,
      "variation_depuis_ouverture_pct": -0.14,
      "volume": 114022,
      "plus_haut": 329.06,
      "plus_bas": 326.49
     },
     "IEF": {
      "prix": 89.695,
      "variation_jour_pct": -0.95,
      "variation_depuis_ouverture_pct": -0.26,
      "volume": 262704,
      "plus_haut": 90,
      "plus_bas": 89.65
     },
     "SGOV": {
      "prix": 100.455,
      "variation_jour_pct": 0.05,
      "variation_depuis_ouverture_pct": 0.0,
      "volume": 280820,
      "plus_haut": 100.455,
      "plus_bas": 100.445
     },
     "SPY": {
      "prix": 723.41,
      "variation_jour_pct": -0.85,
      "variation_depuis_ouverture_pct": -0.67,
      "volume": 731892,
      "plus_haut": 729.16,
      "plus_bas": 718.72
     }
    }
   },
   "selection": {
    "fiches": {
     "EC": {
      "societe": "Ecopetrol S.A",
      "famille": "Énergie & Matériaux",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 36,
      "variation_5_seances_pct": -0.93,
      "variation_20_seances_pct": -12.12,
      "volume_relatif": 1.86,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.29,
      "mouvement_5_seances_en_atr": -0.13,
      "ecart_au_plus_haut_20_seances_pct": -13.42,
      "deja_beaucoup_monte": false,
      "news_importante": "Ecopetrol doit recevoir 9,93 billions de COP du fonds de stabilisation des prix des carburants."
     },
     "SCCO": {
      "societe": "Southern Copper Corporation",
      "famille": "Énergie & Matériaux",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 79,
      "variation_5_seances_pct": 1.89,
      "variation_20_seances_pct": -1.6,
      "volume_relatif": 3.88,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 1.56,
      "mouvement_5_seances_en_atr": 0.28,
      "ecart_au_plus_haut_20_seances_pct": -5.85,
      "deja_beaucoup_monte": true
     },
     "RBRK": {
      "societe": "Rubrik, Inc.",
      "famille": "Tech & Médias",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 63,
      "variation_5_seances_pct": 18.15,
      "variation_20_seances_pct": 65.48,
      "volume_relatif": 4.4,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.29,
      "mouvement_5_seances_en_atr": 1.44,
      "ecart_au_plus_haut_20_seances_pct": -0.16,
      "deja_beaucoup_monte": false
     },
     "XEL": {
      "societe": "Xcel Energy Inc. Common Stock",
      "famille": "Énergie & Matériaux",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 23,
      "variation_5_seances_pct": -0.99,
      "variation_20_seances_pct": -3.09,
      "volume_relatif": 1.36,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": -0.19,
      "mouvement_5_seances_en_atr": -0.3,
      "ecart_au_plus_haut_20_seances_pct": -5.24,
      "deja_beaucoup_monte": false,
      "news_importante": "Xcel Energy signe un contrat de fourniture d'électricité de 20 ans pour un centre de données."
     },
     "ZIM": {
      "societe": "ZIM Integrated Shipping Services Ltd.",
      "famille": "Industrie & Transport",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 77,
      "variation_5_seances_pct": 1.47,
      "variation_20_seances_pct": 11.88,
      "volume_relatif": 2.36,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.79,
      "mouvement_5_seances_en_atr": 0.39,
      "ecart_au_plus_haut_20_seances_pct": 0.34,
      "deja_beaucoup_monte": false
     },
     "CVLT": {
      "societe": "Commvault Systems, Inc. Common Stock",
      "famille": "Tech & Médias",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 59,
      "variation_5_seances_pct": 9.34,
      "variation_20_seances_pct": 21.87,
      "volume_relatif": 2.7,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.11,
      "mouvement_5_seances_en_atr": 1.14,
      "ecart_au_plus_haut_20_seances_pct": -1.07,
      "deja_beaucoup_monte": false
     },
     "ABT": {
      "societe": "Abbott Laboratories",
      "famille": "Santé",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 19,
      "variation_5_seances_pct": 3.28,
      "variation_20_seances_pct": 5.17,
      "volume_relatif": 1.19,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": -0.52,
      "mouvement_5_seances_en_atr": 0.69,
      "ecart_au_plus_haut_20_seances_pct": -2.71,
      "deja_beaucoup_monte": false,
      "news_importante": "Action en hausse après la mise à jour CMS sur le remboursement de Cologuard Plus."
     },
     "BG": {
      "societe": "Bunge Global SA",
      "famille": "Consommation",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 75,
      "variation_5_seances_pct": 3.96,
      "variation_20_seances_pct": -1.41,
      "volume_relatif": 1.51,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 1.52,
      "mouvement_5_seances_en_atr": 0.79,
      "ecart_au_plus_haut_20_seances_pct": -3.01,
      "deja_beaucoup_monte": true
     },
     "SGRY": {
      "societe": "Surgery Partners, Inc. Common Stock",
      "famille": "Santé",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 53,
      "variation_5_seances_pct": -0.41,
      "variation_20_seances_pct": 4.35,
      "volume_relatif": 2.54,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.33,
      "mouvement_5_seances_en_atr": -0.14,
      "ecart_au_plus_haut_20_seances_pct": -0.63,
      "deja_beaucoup_monte": false
     },
     "PLTR": {
      "societe": "Palantir Technologies Inc. Class A Common Stock",
      "famille": "Tech & Médias",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 7,
      "variation_5_seances_pct": 0.97,
      "variation_20_seances_pct": 16.22,
      "volume_relatif": 1.84,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": -0.43,
      "mouvement_5_seances_en_atr": 0.12,
      "ecart_au_plus_haut_20_seances_pct": -2.94,
      "deja_beaucoup_monte": false,
      "news_importante": "Record historique du titre, soutenu par de solides projections du contrat Maven."
     },
     "ERO": {
      "societe": "Ero Copper Corp.",
      "famille": "Énergie & Matériaux",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 75,
      "variation_5_seances_pct": 0.35,
      "variation_20_seances_pct": -8.17,
      "volume_relatif": 4.64,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 1.15,
      "mouvement_5_seances_en_atr": 0.04,
      "ecart_au_plus_haut_20_seances_pct": -13.19,
      "deja_beaucoup_monte": false
     },
     "WEN": {
      "societe": "Wendy's Company (The) Common Stock",
      "famille": "Consommation",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 55,
      "variation_5_seances_pct": 2.99,
      "variation_20_seances_pct": 8.71,
      "volume_relatif": 2.42,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.31,
      "mouvement_5_seances_en_atr": 0.44,
      "ecart_au_plus_haut_20_seances_pct": 0.5,
      "deja_beaucoup_monte": false
     },
     "RTX": {
      "societe": "RTX Corporation",
      "famille": "Industrie & Transport",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 3,
      "variation_5_seances_pct": -1.08,
      "variation_20_seances_pct": 3.45,
      "volume_relatif": 1.03,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": -0.58,
      "mouvement_5_seances_en_atr": -0.27,
      "ecart_au_plus_haut_20_seances_pct": -2.9,
      "deja_beaucoup_monte": false,
      "news_importante": "Raytheon remporte un contrat de 548,5 M$ avec la Marine américaine."
     },
     "ADM": {
      "societe": "Archer Daniels Midland Company",
      "famille": "Consommation",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 74,
      "variation_5_seances_pct": 2.54,
      "variation_20_seances_pct": -7.29,
      "volume_relatif": 1.45,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.78,
      "mouvement_5_seances_en_atr": 0.61,
      "ecart_au_plus_haut_20_seances_pct": -8.64,
      "deja_beaucoup_monte": false
     },
     "BWIN": {
      "societe": "The Baldwin Insurance Group, Inc. Class A Common Stock",
      "famille": "Finance",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 59,
      "variation_5_seances_pct": 0.43,
      "variation_20_seances_pct": 0.74,
      "volume_relatif": 1.99,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.08,
      "mouvement_5_seances_en_atr": 0.24,
      "ecart_au_plus_haut_20_seances_pct": -0.06,
      "deja_beaucoup_monte": false
     },
     "ADI": {
      "societe": "Analog Devices, Inc. Common Stock",
      "famille": "Tech & Médias",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 0,
      "variation_5_seances_pct": -3.92,
      "variation_20_seances_pct": -5.63,
      "volume_relatif": 0.6,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": -0.47,
      "mouvement_5_seances_en_atr": -0.48,
      "ecart_au_plus_haut_20_seances_pct": -5.71,
      "deja_beaucoup_monte": false,
      "news_importante": "Finalisation du rachat d'une usine de fabrication à Eugene (Oregon) auprès de Stratacache."
     },
     "OLN": {
      "societe": "Olin Corp.",
      "famille": "Énergie & Matériaux",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 66,
      "variation_5_seances_pct": 1.41,
      "variation_20_seances_pct": -13.3,
      "volume_relatif": 3.44,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 1.07,
      "mouvement_5_seances_en_atr": 0.12,
      "ecart_au_plus_haut_20_seances_pct": -16.15,
      "deja_beaucoup_monte": false
     },
     "PLAY": {
      "societe": "Dave & Buster's Entertainment, Inc. Common Stock",
      "famille": "Consommation",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 53,
      "variation_5_seances_pct": 25.83,
      "variation_20_seances_pct": 79.9,
      "volume_relatif": 1.9,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.38,
      "mouvement_5_seances_en_atr": 1.22,
      "ecart_au_plus_haut_20_seances_pct": 1.28,
      "deja_beaucoup_monte": false
     },
     "ELVN": {
      "societe": "Enliven Therapeutics, Inc. Common Stock",
      "famille": "Santé",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 0,
      "variation_5_seances_pct": -12.36,
      "variation_20_seances_pct": -11.09,
      "volume_relatif": 2.06,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": -0.28,
      "mouvement_5_seances_en_atr": -1.15,
      "ecart_au_plus_haut_20_seances_pct": -19.56,
      "deja_beaucoup_monte": false,
      "news_importante": "Premier patient dosé dans l'essai pivot de phase 3 ENABLE-2 du relcobatinib."
     },
     "TECK": {
      "societe": "Teck Resources Limited",
      "famille": "Énergie & Matériaux",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 65,
      "variation_5_seances_pct": 3.93,
      "variation_20_seances_pct": -10.07,
      "volume_relatif": 1.95,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 1.22,
      "mouvement_5_seances_en_atr": 0.46,
      "ecart_au_plus_haut_20_seances_pct": -12.84,
      "deja_beaucoup_monte": false
     },
     "CHRW": {
      "societe": "C.H. Robinson Worldwide, Inc. Common Stock",
      "famille": "Industrie & Transport",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 63,
      "variation_5_seances_pct": 2.12,
      "variation_20_seances_pct": 3.45,
      "volume_relatif": 1.89,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 1.13,
      "mouvement_5_seances_en_atr": 0.31,
      "ecart_au_plus_haut_20_seances_pct": 0.68,
      "deja_beaucoup_monte": false
     },
     "CNK": {
      "societe": "Cinemark Holdings, Inc.",
      "famille": "Tech & Médias",
      "pourquoi_ici": "news importante et récente",
      "priorite_examen": 0,
      "variation_5_seances_pct": -2.82,
      "variation_20_seances_pct": 2.29,
      "volume_relatif": 0.72,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": -0.62,
      "mouvement_5_seances_en_atr": -0.38,
      "ecart_au_plus_haut_20_seances_pct": -7.18,
      "deja_beaucoup_monte": false,
      "news_importante": "Cinemark annonce une performance record au box-office domestique en 2026."
     },
     "PEN": {
      "societe": "Penumbra, Inc.",
      "famille": "Santé",
      "pourquoi_ici": "mouvement et volume inhabituels pour ce titre",
      "priorite_examen": 62,
      "variation_5_seances_pct": -0.35,
      "variation_20_seances_pct": 0.87,
      "volume_relatif": 2.77,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.15,
      "mouvement_5_seances_en_atr": -0.2,
      "ecart_au_plus_haut_20_seances_pct": -0.67,
      "deja_beaucoup_monte": false
     },
     "NTNX": {
      "societe": "Nutanix, Inc. Class A Common Stock",
      "famille": "inconnue",
      "pourquoi_ici": "proche de son plus haut de 20 séances, avec du volume",
      "priorite_examen": 45,
      "variation_5_seances_pct": 4.75,
      "variation_20_seances_pct": 12.39,
      "volume_relatif": 1.64,
      "volume_mesure_sur": "la séance en cours",
      "mouvement_du_jour_en_atr": 0.27,
      "mouvement_5_seances_en_atr": 0.69,
      "ecart_au_plus_haut_20_seances_pct": 0.29,
      "deja_beaucoup_monte": false
     }
    },
    "actions_examinees": 1882,
    "finalistes": 222,
    "retenues": 24
   },
   "gestion_positions": {
    "par": "claude",
    "revue": [
     {
      "symbol": "BTC/USD",
      "avis": "vendre",
      "raison": "La condition de sortie fixée à l'entrée (« si 50 000 $ ne tient pas ») est remplie : cours à 49 211 $, à -4,2 % du plus haut de 24 h, sur fond de krach obligataire et d'adresses actives au plus bas depuis 2019. La position arrive à son échéance de 7 jours sans dynamique, et le desk ne se réunira pas"
     },
     {
      "symbol": "SGOV",
      "avis": "garder",
      "raison": "Refuge monétaire stable et seul vrai quasi-cash du portefeuille, utile dans un marché nerveux. C'est le premier à vendre si le desk finance une idée du jour, le cash libre au-dessus du plancher de 15 % étant faible."
     },
     {
      "symbol": "IEF",
      "avis": "garder",
      "raison": "Refuge gardé par défaut malgré une séance obligataire très mauvaise (-0,95 %) ; la ligne ne pèse que 14 % et reste loin de son stop. C'est le deuxième refuge à vendre après SGOV si le desk a besoin de cash, et à réexaminer si la débâcle obligataire se prolonge."
     },
     {
      "symbol": "GLD",
      "avis": "garder",
      "raison": "Refuge gardé par défaut : l'or monte de 1,65 % aujourd'hui et joue son rôle de couverture face au risque géopolitique (Iran) et au stress obligataire. Ligne sous le plafond de 10 %."
     },
     {
      "symbol": "SPY",
      "avis": "garder",
      "raison": "Refuge actions en gain de 2,8 %, gardé par défaut : un repli de 0,9 % en dernière séance de l'année ne justifie pas à lui seul de sortir de l'indice. Vendable après SGOV si une vraie idée demande du cash."
     }
    ],
    "ventes": [
     {
      "symbol": "BTC/USD",
      "avis": "vendre",
      "raison": "La condition de sortie fixée à l'entrée (« si 50 000 $ ne tient pas ») est remplie : cours à 49 211 $, à -4,2 % du plus haut de 24 h, sur fond de krach obligataire et d'adresses actives au plus bas depuis 2019. La position arrive à son échéance de 7 jours sans dynamique, et le desk ne se réunira pas"
     }
    ],
    "prolongations_demandees": []
   },
   "analyse_claude": {
    "these": "Dernière séance de l'année sous tension : SPY à -0,9 %, forte baisse des obligations (IEF -0,95 %), droits de douane sur le cuivre et frappes sur l'Iran à l'étude, avant trois jours sans Bourse. Aucun achat ne dépasse la confiance 5, donc je m'abstiens : les cuivres (SCCO, ERO, TECK) ont une cause identifiée mais toute leur hausse est dans le gap et ils refluent depuis l'ouverture, les hausses en séance (CHRW, OLN, WEN, BG) n'ont pas de cause connue, et les bonnes nouvelles (XEL, ABT, RTX, PLTR) sont accueillies par des cours en baisse. Je vends BTC et je garde les refuges ; le cash remonte vers 23 %, excédent assumé car SGOV, GLD et SPY sont à leurs plafonds et je ne veux pas rajouter d'IEF. À revoir lundi : TECK et ERO si le gap tient, RTX si le risque Iran se concrétise.",
    "propositions": [
     {
      "action": "vendre",
      "symbol": "BTC/USD",
      "poids_pct": 0.0,
      "raison": "La condition de sortie posée à l'entrée (« si 50 000 $ ne tient pas ») est remplie : 49 200 $, à -4,2 % du plus haut de 24 h, avec des adresses actives au plus bas et l'échéance de 7 jours atteinte. Je ne veux pas la porter trois jours sans surveillance avec le risque Iran et la tension obligataire.",
      "horizon_jours": 0,
      "confiance": 7,
      "categorie": "autre"
     },
     {
      "action": "garder",
      "symbol": "SGOV",
      "poids_pct": 24.6,
      "raison": "Quasi-cash au plafond de 25 %, première source de financement si une idée se confirme lundi.",
      "horizon_jours": 7,
      "confiance": 8,
      "categorie": "autre"
     },
     {
      "action": "garder",
      "symbol": "SPY",
      "poids_pct": 28.3,
      "raison": "Refuge actions en gain de 2,8 %, stop loin à 683,83 $. Un repli de 0,9 % en séance de fin d'année ne suffit pas à sortir de l'indice, que nos sélections n'arrivent d'ailleurs pas à battre.",
      "horizon_jours": 7,
      "confiance": 6,
      "categorie": "autre"
     },
     {
      "action": "garder",
      "symbol": "GLD",
      "poids_pct": 9.6,
      "raison": "L'or (+1,65 %) joue son rôle de couverture face au risque Iran et au stress obligataire pendant le long week-end.",
      "horizon_jours": 7,
      "confiance": 6,
      "categorie": "autre"
     },
     {
      "action": "garder",
      "symbol": "IEF",
      "poids_pct": 14.1,
      "raison": "Je ne vends pas dans une chute de 0,95 % en séance de fin d'année, le stop est loin à 84,48 $. À couper lundi si la baisse obligataire se prolonge : la ligne ne protège pas quand actions et obligations baissent ensemble.",
      "horizon_jours": 7,
      "confiance": 5,
      "categorie": "autre"
     }
    ],
    "previsions": {
     "EC": {
      "hausse_demain": 50,
      "hausse_7_seances": 51,
      "plus5_avant_stop": 48
     },
     "SCCO": {
      "hausse_demain": 47,
      "hausse_7_seances": 50,
      "plus5_avant_stop": 50
     },
     "RBRK": {
      "hausse_demain": 48,
      "hausse_7_seances": 47,
      "plus5_avant_stop": 52
     },
     "XEL": {
      "hausse_demain": 50,
      "hausse_7_seances": 53,
      "plus5_avant_stop": 18
     },
     "ZIM": {
      "hausse_demain": 52,
      "hausse_7_seances": 55,
      "plus5_avant_stop": 10
     },
     "CVLT": {
      "hausse_demain": 48,
      "hausse_7_seances": 48,
      "plus5_avant_stop": 50
     },
     "ABT": {
      "hausse_demain": 50,
      "hausse_7_seances": 52,
      "plus5_avant_stop": 25
     },
     "BG": {
      "hausse_demain": 48,
      "hausse_7_seances": 50,
      "plus5_avant_stop": 30
     },
     "SGRY": {
      "hausse_demain": 49,
      "hausse_7_seances": 50,
      "plus5_avant_stop": 15
     },
     "PLTR": {
      "hausse_demain": 50,
      "hausse_7_seances": 52,
      "plus5_avant_stop": 45
     },
     "ERO": {
      "hausse_demain": 47,
      "hausse_7_seances": 50,
      "plus5_avant_stop": 52
     },
     "WEN": {
      "hausse_demain": 50,
      "hausse_7_seances": 50,
      "plus5_avant_stop": 48
     },
     "RTX": {
      "hausse_demain": 52,
      "hausse_7_seances": 55,
      "plus5_avant_stop": 25
     },
     "ADM": {
      "hausse_demain": 50,
      "hausse_7_seances": 51,
      "plus5_avant_stop": 27
     },
     "BWIN": {
      "hausse_demain": 50,
      "hausse_7_seances": 52,
      "plus5_avant_stop": 4
     },
     "ADI": {
      "hausse_demain": 49,
      "hausse_7_seances": 51,
      "plus5_avant_stop": 42
     },
     "OLN": {
      "hausse_demain": 46,
      "hausse_7_seances": 48,
      "plus5_avant_stop": 52
     },
     "PLAY": {
      "hausse_demain": 47,
      "hausse_7_seances": 45,
      "plus5_avant_stop": 52
     },
     "ELVN": {
      "hausse_demain": 48,
      "hausse_7_seances": 48,
      "plus5_avant_stop": 47
     },
     "TECK": {
      "hausse_demain": 48,
      "hausse_7_seances": 51,
      "plus5_avant_stop": 52
     },
     "CHRW": {
      "hausse_demain": 49,
      "hausse_7_seances": 52,
      "plus5_avant_stop": 45
     },
     "CNK": {
      "hausse_demain": 48,
      "hausse_7_seances": 50,
      "plus5_avant_stop": 40
     },
     "PEN": {
      "hausse_demain": 51,
      "hausse_7_seances": 53,
      "plus5_avant_stop": 4
     },
     "NTNX": {
      "hausse_demain": 51,
      "hausse_7_seances": 53,
      "plus5_avant_stop": 45
     }
    }
   },
   "decision_commune": {
    "resume": "[Mode dégradé — une seule IA disponible, achats suspendus] Dernière séance de l'année sous tension : SPY à -0,9 %, forte baisse des obligations (IEF -0,95 %), droits de douane sur le cuivre et frappes sur l'Iran à l'étude, avant trois jours sans Bourse. Aucun achat ne dépasse la confiance 5, donc je m'abstiens : les cuivres (SCCO, ERO, TECK) ont une cause identifiée mais toute leur hausse est dans le gap et ils refluent depuis l'ouverture, les hausses en séance (CHRW, OLN, WEN, BG) n'ont pas de cause connue, et les bonnes nouvelles (XEL, ABT, RTX, PLTR) sont accueillies par des cours en baisse. Je vends BTC et je garde les refuges ; le cash remonte vers 23 %, excédent assumé car SGOV, GLD et SPY sont à leurs plafonds et je ne veux pas rajouter d'IEF. À revoir lundi : TECK et ERO si le gap tient, RTX si le risque Iran se concrétise.",
    "ordres": [
     {
      "action": "vendre",
      "symbol": "BTC/USD",
      "poids_pct": 0.0,
      "raison": "La condition de sortie posée à l'entrée (« si 50 000 $ ne tient pas ») est remplie : 49 200 $, à -4,2 % du plus haut de 24 h, avec des adresses actives au plus bas et l'échéance de 7 jours atteinte. Je ne veux pas la porter trois jours sans surveillance avec le risque Iran et la tension obligataire.",
      "horizon_jours": 0,
      "confiance": 7,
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
       "symbol": "BTC/USD",
       "poids_pct": 0.0,
       "raison": "La condition de sortie posée à l'entrée (« si 50 000 $ ne tient pas ») est remplie : 49 200 $, à -4,2 % du plus haut de 24 h, avec des adresses actives au plus bas et l'échéance de 7 jours atteinte. Je ne veux pas la porter trois jours sans surveillance avec le risque Iran et la tension obligataire.",
       "horizon_jours": 0,
       "confiance": 7,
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
   "claude": "claude-fable-5-2",
   "gpt": "gpt-6.3-astra"
  },
  "univers": [
   "EC",
   "SCCO",
   "RBRK",
   "XEL",
   "ZIM",
   "CVLT",
   "ABT",
   "BG",
   "SGRY",
   "PLTR",
   "ERO",
   "WEN",
   "RTX",
   "ADM",
   "BWIN",
   "ADI",
   "OLN",
   "PLAY",
   "ELVN",
   "TECK",
   "CHRW",
   "CNK",
   "PEN",
   "NTNX",
   "BTC/USD",
   "HYPE/USD",
   "XTZ/USD",
   "FIL/USD"
  ],
  "compte": {
   "cash": 2090.23,
   "equity": 10208.42
  },
  "mode_degrade": "Claude seul (l'autre IA est indisponible) — achats suspendus, ventes permises"
 }
};
