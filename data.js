window.TRADING_DATA = {
 "genere_le": "2026-12-16T11:39:33.763525+00:00",
 "mode": "live",
 "config": {
  "risk_level": "equilibre",
  "risk": {
   "label": "Équilibré",
   "max_position_pct": 25,
   "max_position_scanner_pct": 12,
   "max_positions": 6,
   "max_perte_jour_pct": 3,
   "stop_loss_pct": 7,
   "cash_minimum_pct": 15
  },
  "style": "swing",
  "style_info": {
   "label": "Swing court (1–5 jours, prolongeable)",
   "description": "Une position est tenue 5 jours de bourse. À l'échéance, les agents peuvent décider de la prolonger de 2 jours (gestionnaire propose, risk manager accorde), au maximum 2 fois — jamais plus de 9 jours au total.",
   "max_jours_position": 5,
   "prolongation_jours": 2,
   "prolongations_max": 2
  },
  "watchlist": [
   "AAPL",
   "MSFT",
   "NVDA",
   "TSLA",
   "AMZN",
   "GOOGL",
   "META",
   "AMD"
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
    "stop_loss_pct": 5,
    "cash_minimum_pct": 30
   },
   "equilibre": {
    "label": "Équilibré",
    "max_position_pct": 25,
    "max_position_scanner_pct": 12,
    "max_positions": 6,
    "max_perte_jour_pct": 3,
    "stop_loss_pct": 7,
    "cash_minimum_pct": 15
   },
   "agressif": {
    "label": "Agressif",
    "max_position_pct": 40,
    "max_position_scanner_pct": 20,
    "max_positions": 8,
    "max_perte_jour_pct": 5,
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
    "label": "Swing court (1–5 jours, prolongeable)",
    "description": "Une position est tenue 5 jours de bourse. À l'échéance, les agents peuvent décider de la prolonger de 2 jours (gestionnaire propose, risk manager accorde), au maximum 2 fois — jamais plus de 9 jours au total.",
    "max_jours_position": 5,
    "prolongation_jours": 2,
    "prolongations_max": 2
   }
  }
 },
 "equity": 10000.0,
 "cash": 10000.0,
 "positions": [],
 "equity_history": [],
 "cycles": [],
 "incidents": [],
 "lecons": [],
 "playbook": [],
 "dernier_bilan": null,
 "score": {
  "stats": {
   "claude": {
    "propositions_adoptees": 0,
    "trades_clos": 0,
    "trades_gagnes": 0,
    "pl_usd_attribue": 0.0,
    "vetos_poses": 0,
    "cycles_presides": 0,
    "taux_reussite_pct": null
   },
   "gpt": {
    "propositions_adoptees": 0,
    "trades_clos": 0,
    "trades_gagnes": 0,
    "pl_usd_attribue": 0.0,
    "vetos_poses": 0,
    "cycles_presides": 0,
    "taux_reussite_pct": null
   }
  },
  "trades_ouverts": [],
  "derniers_trades": []
 },
 "graphes_positions": {},
 "dernier_cycle": null
};
