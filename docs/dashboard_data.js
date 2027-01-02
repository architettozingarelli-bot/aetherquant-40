window.BOT_DASHBOARD_DATA = {
  "bot_name": "AetherQuant-40",
  "version": "1.0.0",
  "mode": "paper",
  "exchange": "kraken",
  "last_run_at": "2027-01-02T08:57:52.471890+00:00",
  "last_optimized_at": "2027-01-02T08:57:52.471890+00:00",
  "cycle_count": 463,
  "summary": {
    "initial_capital_eur": 40.0,
    "total_ecosystem_eur": 35.38,
    "user_equity_eur": 35.38,
    "trading_cash_eur": 35.38,
    "invested_eur": 0.0,
    "bot_vault_eur": 0.0,
    "bot_share_pct": 10.0,
    "high_water_mark_pnl_eur": 0.0,
    "user_roi_pct": -11.55,
    "total_roi_pct": -11.55,
    "win_rate_pct": 9.1,
    "profit_factor": 0.04,
    "total_trades": 11,
    "current_drawdown_pct": 11.55,
    "current_tier": 1,
    "current_tier_name": "Seed Explorer",
    "last_regime_summary": "RANGE_ACCUMULATION",
    "last_selected_strategy": "Attesa Setup Ottimale (Cash EUR)"
  },
  "self_improvement": {
    "generation": 78,
    "grid_combinations_used": 12,
    "tiers": [
      {
        "tier": 1,
        "name": "Seed Explorer",
        "min_vault_eur": 0.0,
        "grid_combinations": 12,
        "max_symbols_scanned": 4,
        "description": "Scansione base sui top 4 asset EUR e griglia rapida walk-forward."
      },
      {
        "tier": 2,
        "name": "Adaptive Quant",
        "min_vault_eur": 1.5,
        "grid_combinations": 27,
        "max_symbols_scanned": 6,
        "description": "Sbloccato con 1.50€ nel Fondo Bot: espande universo a 6 asset e ricerca parametrica multi-regime."
      },
      {
        "tier": 3,
        "name": "Autonomous Alpha",
        "min_vault_eur": 5.0,
        "grid_combinations": 48,
        "max_symbols_scanned": 8,
        "description": "Sbloccato con 5.00€ nel Fondo Bot: mutazione evolutiva profonda, filtro multi-timeframe e compounding dinamico."
      }
    ],
    "recent_notes": [
      "BTC/EUR: miglior strategia evoluta = mean_reversion_bb (WF score -0.37)",
      "ETH/EUR: miglior strategia evoluta = donchian_breakout (WF score -0.12)",
      "SOL/EUR: miglior strategia evoluta = mean_reversion_bb (WF score +0.28)",
      "XRP/EUR: miglior strategia evoluta = trend_pullback (WF score -0.28)"
    ],
    "assets_genome": {
      "BTC/EUR": {
        "strategies": {
          "trend_pullback": {
            "params": {
              "fast_ema": 21,
              "slow_ema": 110,
              "rsi_low": 38.0,
              "rsi_high": 58.0,
              "stop_atr_mult": 2.2,
              "tp_atr_mult": 3.8,
              "trail_atr_mult": 2.0
            },
            "walk_forward_score": -0.9659,
            "metrics": {
              "in_sample_return_pct": 1.137,
              "out_of_sample_return_pct": -2.313,
              "profit_factor": 0.76,
              "sample_trades": 9
            }
          },
          "donchian_breakout": {
            "params": {
              "channel_period": 16,
              "vol_mult": 1.3,
              "rsi_max": 74.0,
              "stop_atr_mult": 1.8,
              "tp_atr_mult": 3.6,
              "trail_atr_mult": 2.2
            },
            "walk_forward_score": -0.9047,
            "metrics": {
              "in_sample_return_pct": -1.651,
              "out_of_sample_return_pct": -0.236,
              "profit_factor": 0.48,
              "sample_trades": 6
            }
          },
          "mean_reversion_bb": {
            "params": {
              "bb_period": 18,
              "bb_std": 2.25,
              "rsi_oversold": 35.0,
              "stop_atr_mult": 1.8,
              "tp_atr_mult": 2.6,
              "trail_atr_mult": 1.6
            },
            "walk_forward_score": -0.3716,
            "metrics": {
              "in_sample_return_pct": 0.021,
              "out_of_sample_return_pct": -0.791,
              "profit_factor": 0.81,
              "sample_trades": 3
            }
          }
        }
      },
      "ETH/EUR": {
        "strategies": {
          "trend_pullback": {
            "params": {
              "fast_ema": 28,
              "slow_ema": 89,
              "rsi_low": 38.0,
              "rsi_high": 58.0,
              "stop_atr_mult": 2.2,
              "tp_atr_mult": 3.2,
              "trail_atr_mult": 2.0
            },
            "walk_forward_score": -0.5374,
            "metrics": {
              "in_sample_return_pct": 0.776,
              "out_of_sample_return_pct": -0.453,
              "profit_factor": 0.83,
              "sample_trades": 10
            }
          },
          "donchian_breakout": {
            "params": {
              "channel_period": 16,
              "vol_mult": 1.3,
              "rsi_max": 74.0,
              "stop_atr_mult": 1.8,
              "tp_atr_mult": 3.6,
              "trail_atr_mult": 2.2
            },
            "walk_forward_score": -0.1171,
            "metrics": {
              "in_sample_return_pct": 1.623,
              "out_of_sample_return_pct": -0.354,
              "profit_factor": 1.25,
              "sample_trades": 6
            }
          },
          "mean_reversion_bb": {
            "params": {
              "bb_period": 20,
              "bb_std": 1.85,
              "rsi_oversold": 30.0,
              "stop_atr_mult": 1.8,
              "tp_atr_mult": 3.2,
              "trail_atr_mult": 1.6
            },
            "walk_forward_score": -0.378,
            "metrics": {
              "in_sample_return_pct": 0.0,
              "out_of_sample_return_pct": -0.491,
              "profit_factor": 0.71,
              "sample_trades": 2
            }
          }
        }
      },
      "SOL/EUR": {
        "strategies": {
          "trend_pullback": {
            "params": {
              "fast_ema": 28,
              "slow_ema": 110,
              "rsi_low": 38.0,
              "rsi_high": 58.0,
              "stop_atr_mult": 1.6,
              "tp_atr_mult": 3.2,
              "trail_atr_mult": 2.0
            },
            "walk_forward_score": -0.3613,
            "metrics": {
              "in_sample_return_pct": 0.845,
              "out_of_sample_return_pct": -0.184,
              "profit_factor": 1.09,
              "sample_trades": 13
            }
          },
          "donchian_breakout": {
            "params": {
              "channel_period": 36,
              "vol_mult": 1.3,
              "rsi_max": 74.0,
              "stop_atr_mult": 2.2,
              "tp_atr_mult": 5.2,
              "trail_atr_mult": 2.2
            },
            "walk_forward_score": -0.8714,
            "metrics": {
              "in_sample_return_pct": 0.057,
              "out_of_sample_return_pct": -1.775,
              "profit_factor": 0.45,
              "sample_trades": 6
            }
          },
          "mean_reversion_bb": {
            "params": {
              "bb_period": 20,
              "bb_std": 1.85,
              "rsi_oversold": 30.0,
              "stop_atr_mult": 1.8,
              "tp_atr_mult": 3.2,
              "trail_atr_mult": 1.6
            },
            "walk_forward_score": 0.2774,
            "metrics": {
              "in_sample_return_pct": 0.0,
              "out_of_sample_return_pct": 0.607,
              "profit_factor": 1.6,
              "sample_trades": 1
            }
          }
        }
      },
      "XRP/EUR": {
        "strategies": {
          "trend_pullback": {
            "params": {
              "fast_ema": 21,
              "slow_ema": 110,
              "rsi_low": 38.0,
              "rsi_high": 58.0,
              "stop_atr_mult": 2.2,
              "tp_atr_mult": 3.8,
              "trail_atr_mult": 2.0
            },
            "walk_forward_score": -0.2831,
            "metrics": {
              "in_sample_return_pct": 2.274,
              "out_of_sample_return_pct": -0.963,
              "profit_factor": 0.78,
              "sample_trades": 6
            }
          },
          "donchian_breakout": {
            "params": {
              "channel_period": 20,
              "vol_mult": 1.0,
              "rsi_max": 74.0,
              "stop_atr_mult": 1.8,
              "tp_atr_mult": 3.6,
              "trail_atr_mult": 2.2
            },
            "walk_forward_score": -0.7125,
            "metrics": {
              "in_sample_return_pct": 0.389,
              "out_of_sample_return_pct": -1.466,
              "profit_factor": 0.57,
              "sample_trades": 6
            }
          },
          "mean_reversion_bb": {
            "params": {
              "bb_period": 24,
              "bb_std": 2.25,
              "rsi_oversold": 30.0,
              "stop_atr_mult": 1.8,
              "tp_atr_mult": 2.6,
              "trail_atr_mult": 1.6
            },
            "walk_forward_score": -0.88,
            "metrics": {
              "in_sample_return_pct": 0.0,
              "out_of_sample_return_pct": -1.661,
              "profit_factor": 0.4,
              "sample_trades": 2
            }
          }
        }
      }
    }
  },
  "market_overview": {
    "BTC/EUR": {
      "price_eur": 44375.7,
      "regime": "RANGE_ACCUMULATION",
      "adx": 47.64,
      "rsi": 25.14,
      "atr_pct": 0.86,
      "slope_pct": -0.385,
      "confidence": 0.65,
      "rationale": "Mercato laterale/accumulazione (ADX=47.6, RSI=25.1): ideale per Mean-Reversion selettiva.",
      "selected_strategy": "mean_reversion_bb",
      "signal": "HOLD",
      "signal_rationale": "In attesa di setup ad aspettativa positiva (mean_reversion_bb)."
    },
    "ETH/EUR": {
      "price_eur": 1444.17,
      "regime": "RANGE_ACCUMULATION",
      "adx": 40.67,
      "rsi": 25.82,
      "atr_pct": 0.96,
      "slope_pct": -0.255,
      "confidence": 0.65,
      "rationale": "Mercato laterale/accumulazione (ADX=40.7, RSI=25.8): ideale per Mean-Reversion selettiva.",
      "selected_strategy": "mean_reversion_bb",
      "signal": "HOLD",
      "signal_rationale": "In attesa di setup ad aspettativa positiva (mean_reversion_bb)."
    },
    "SOL/EUR": {
      "price_eur": 54.32,
      "regime": "RANGE_ACCUMULATION",
      "adx": 34.67,
      "rsi": 28.94,
      "atr_pct": 1.01,
      "slope_pct": -0.35,
      "confidence": 0.65,
      "rationale": "Mercato laterale/accumulazione (ADX=34.7, RSI=28.9): ideale per Mean-Reversion selettiva.",
      "selected_strategy": "mean_reversion_bb",
      "signal": "HOLD",
      "signal_rationale": "In attesa di setup ad aspettativa positiva (mean_reversion_bb)."
    },
    "XRP/EUR": {
      "price_eur": 0.6788,
      "regime": "BEAR_DEFENSIVE",
      "adx": 33.09,
      "rsi": 26.73,
      "atr_pct": 0.77,
      "slope_pct": -0.517,
      "confidence": 0.68,
      "rationale": "Mercato ribassista (Prezzo < EMA150, slope=-0.52%): attiva difesa capitale.",
      "selected_strategy": "capital_shield_eur",
      "signal": "HOLD",
      "signal_rationale": "Modalità Scudo EUR attiva: mercato ribassista, capitale protetto."
    }
  },
  "open_positions": [],
  "recent_trades": [
    {
      "trade_id": "1b7a6fdae8",
      "symbol": "BTC/EUR",
      "strategy": "trend_pullback",
      "regime": "BULL_TREND",
      "entry_price": 46903.44,
      "exit_price": 44404.88645,
      "quantity": 0.00034827,
      "gross_pnl_eur": -0.8702,
      "fees_eur": 0.0508,
      "net_pnl_eur": -0.9211,
      "net_pnl_pct": -0.05638,
      "bot_share_eur": 0.0,
      "user_share_eur": -0.9211,
      "exit_reason": "STOP_LOSS_PROTECTION",
      "opened_at": "2026-12-31T22:35:10.341565+00:00",
      "closed_at": "2027-01-02T01:54:06.793469+00:00"
    },
    {
      "trade_id": "e2a8653a1d",
      "symbol": "SOL/EUR",
      "strategy": "trend_pullback",
      "regime": "BULL_TREND",
      "entry_price": 56.938455,
      "exit_price": 56.59169,
      "quantity": 0.28809352,
      "gross_pnl_eur": -0.0999,
      "fees_eur": 0.0523,
      "net_pnl_eur": -0.1522,
      "net_pnl_pct": -0.00928,
      "bot_share_eur": 0.0,
      "user_share_eur": -0.1522,
      "exit_reason": "TRAILING_PROFIT_LOCK",
      "opened_at": "2026-12-31T00:58:00.270172+00:00",
      "closed_at": "2026-12-31T16:13:50.488869+00:00"
    },
    {
      "trade_id": "78d237e709",
      "symbol": "XRP/EUR",
      "strategy": "trend_pullback",
      "regime": "BULL_TREND",
      "entry_price": 0.752946,
      "exit_price": 0.729515,
      "quantity": 22.12707644,
      "gross_pnl_eur": -0.5185,
      "fees_eur": 0.0525,
      "net_pnl_eur": -0.571,
      "net_pnl_pct": -0.03427,
      "bot_share_eur": 0.0,
      "user_share_eur": -0.571,
      "exit_reason": "STOP_LOSS_PROTECTION",
      "opened_at": "2026-12-26T16:11:11.293925+00:00",
      "closed_at": "2026-12-28T05:51:00.732892+00:00"
    },
    {
      "trade_id": "5c31e1eb44",
      "symbol": "ETH/EUR",
      "strategy": "donchian_breakout",
      "regime": "BULL_TREND",
      "entry_price": 1424.581935,
      "exit_price": 1445.69679,
      "quantity": 0.01163429,
      "gross_pnl_eur": 0.2457,
      "fees_eur": 0.0534,
      "net_pnl_eur": 0.1922,
      "net_pnl_pct": 0.0116,
      "bot_share_eur": 0.0,
      "user_share_eur": 0.1922,
      "exit_reason": "TRAILING_PROFIT_LOCK",
      "opened_at": "2026-12-22T21:21:14.385345+00:00",
      "closed_at": "2026-12-24T22:41:22.795030+00:00"
    },
    {
      "trade_id": "61695cdf1f",
      "symbol": "XRP/EUR",
      "strategy": "mean_reversion_bb",
      "regime": "RANGE_ACCUMULATION",
      "entry_price": 0.706193,
      "exit_price": 0.691064,
      "quantity": 23.73218355,
      "gross_pnl_eur": -0.359,
      "fees_eur": 0.053,
      "net_pnl_eur": -0.4121,
      "net_pnl_pct": -0.02459,
      "bot_share_eur": 0.0,
      "user_share_eur": -0.4121,
      "exit_reason": "STOP_LOSS_PROTECTION",
      "opened_at": "2026-12-21T17:46:32.877229+00:00",
      "closed_at": "2026-12-22T07:28:00.561600+00:00"
    },
    {
      "trade_id": "4029e527f2",
      "symbol": "SOL/EUR",
      "strategy": "trend_pullback",
      "regime": "BULL_TREND",
      "entry_price": 55.60779,
      "exit_price": 54.942515,
      "quantity": 0.30345568,
      "gross_pnl_eur": -0.2019,
      "fees_eur": 0.0537,
      "net_pnl_eur": -0.2556,
      "net_pnl_pct": -0.01514,
      "bot_share_eur": 0.0,
      "user_share_eur": -0.2556,
      "exit_reason": "TRAILING_PROFIT_LOCK",
      "opened_at": "2026-12-20T06:00:48.637781+00:00",
      "closed_at": "2026-12-21T01:03:35.833336+00:00"
    },
    {
      "trade_id": "46e67f611b",
      "symbol": "XRP/EUR",
      "strategy": "donchian_breakout",
      "regime": "RANGE_ACCUMULATION",
      "entry_price": 0.874227,
      "exit_price": 0.852024,
      "quantity": 19.55350504,
      "gross_pnl_eur": -0.4341,
      "fees_eur": 0.0541,
      "net_pnl_eur": -0.4882,
      "net_pnl_pct": -0.02856,
      "bot_share_eur": 0.0,
      "user_share_eur": -0.4882,
      "exit_reason": "STOP_LOSS_PROTECTION",
      "opened_at": "2026-12-01T03:56:45.028494+00:00",
      "closed_at": "2026-12-03T05:06:28.053366+00:00"
    },
    {
      "trade_id": "8c152e2da0",
      "symbol": "BTC/EUR",
      "strategy": "donchian_breakout",
      "regime": "RANGE_ACCUMULATION",
      "entry_price": 55442.1072,
      "exit_price": 54327.6226,
      "quantity": 0.00031159,
      "gross_pnl_eur": -0.3473,
      "fees_eur": 0.0547,
      "net_pnl_eur": -0.4019,
      "net_pnl_pct": -0.02327,
      "bot_share_eur": 0.0,
      "user_share_eur": -0.4019,
      "exit_reason": "STOP_LOSS_PROTECTION",
      "opened_at": "2026-11-29T19:52:59.599205+00:00",
      "closed_at": "2026-11-29T22:45:16.932149+00:00"
    },
    {
      "trade_id": "a33e1444aa",
      "symbol": "ETH/EUR",
      "strategy": "donchian_breakout",
      "regime": "RANGE_ACCUMULATION",
      "entry_price": 1567.593405,
      "exit_price": 1508.235505,
      "quantity": 0.01122727,
      "gross_pnl_eur": -0.6664,
      "fees_eur": 0.0553,
      "net_pnl_eur": -0.7217,
      "net_pnl_pct": -0.04101,
      "bot_share_eur": 0.0,
      "user_share_eur": -0.7217,
      "exit_reason": "STOP_LOSS_PROTECTION",
      "opened_at": "2026-11-27T03:58:12.929041+00:00",
      "closed_at": "2026-11-27T15:57:41.919556+00:00"
    },
    {
      "trade_id": "5c3110b9a2",
      "symbol": "SOL/EUR",
      "strategy": "trend_pullback",
      "regime": "RANGE_ACCUMULATION",
      "entry_price": 66.143055,
      "exit_price": 64.597685,
      "quantity": 0.26930114,
      "gross_pnl_eur": -0.4162,
      "fees_eur": 0.0563,
      "net_pnl_eur": -0.4725,
      "net_pnl_pct": -0.02653,
      "bot_share_eur": 0.0,
      "user_share_eur": -0.4725,
      "exit_reason": "STOP_LOSS_PROTECTION",
      "opened_at": "2026-11-24T01:01:46.502670+00:00",
      "closed_at": "2026-11-24T10:06:11.776769+00:00"
    },
    {
      "trade_id": "d511013107",
      "symbol": "ETH/EUR",
      "strategy": "trend_pullback",
      "regime": "RANGE_ACCUMULATION",
      "entry_price": 1655.457315,
      "exit_price": 1622.36841,
      "quantity": 0.01087313,
      "gross_pnl_eur": -0.3598,
      "fees_eur": 0.057,
      "net_pnl_eur": -0.4168,
      "net_pnl_pct": -0.02316,
      "bot_share_eur": 0.0,
      "user_share_eur": -0.4168,
      "exit_reason": "STOP_LOSS_PROTECTION",
      "opened_at": "2026-11-23T14:59:06.251361+00:00",
      "closed_at": "2026-11-23T17:56:34.358304+00:00"
    }
  ],
  "equity_curve": [
    {
      "timestamp": "2026-11-26T13:14:30.667007+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-26T14:57:27.653233+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-26T15:59:01.357891+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-26T17:04:03.893515+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-26T17:56:55.968177+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-26T18:55:47.348456+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-26T20:00:54.247492+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-26T20:54:43.114611+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-26T21:52:38.799622+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-26T22:55:19.084808+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-26T23:53:54.312429+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-27T01:12:15.458732+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-27T02:54:50.582903+00:00",
      "total_equity_eur": 39.1107,
      "user_equity_eur": 39.1107,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 39.1107,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-27T03:58:12.929041+00:00",
      "total_equity_eur": 39.0737,
      "user_equity_eur": 39.0737,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.4827,
      "invested_eur": 17.591,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-27T05:03:53.982085+00:00",
      "total_equity_eur": 39.1815,
      "user_equity_eur": 39.1815,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.4827,
      "invested_eur": 17.6988,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-27T06:04:54.912800+00:00",
      "total_equity_eur": 39.2722,
      "user_equity_eur": 39.2722,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.4827,
      "invested_eur": 17.7895,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-27T07:20:49.758933+00:00",
      "total_equity_eur": 39.2082,
      "user_equity_eur": 39.2082,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.4827,
      "invested_eur": 17.7255,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-27T09:00:20.236328+00:00",
      "total_equity_eur": 39.197,
      "user_equity_eur": 39.197,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.4827,
      "invested_eur": 17.7143,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-27T10:04:05.715850+00:00",
      "total_equity_eur": 39.1776,
      "user_equity_eur": 39.1776,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.4827,
      "invested_eur": 17.6949,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-27T10:57:04.990580+00:00",
      "total_equity_eur": 39.1776,
      "user_equity_eur": 39.1776,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.4827,
      "invested_eur": 17.6949,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-27T11:55:24.457024+00:00",
      "total_equity_eur": 39.1817,
      "user_equity_eur": 39.1817,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.4827,
      "invested_eur": 17.699,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-27T13:10:28.886735+00:00",
      "total_equity_eur": 39.1252,
      "user_equity_eur": 39.1252,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.4827,
      "invested_eur": 17.6425,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-11-27T14:52:43.528999+00:00",
      "total_equity_eur": 39.1461,
      "user_equity_eur": 39.1461,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.4827,
      "invested_eur": 17.6634,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-11-27T15:57:41.919556+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-27T17:03:45.648469+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-11-27T17:57:05.313420+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-11-27T18:55:03.199570+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-11-27T19:56:49.282801+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-11-27T20:53:38.708745+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-27T21:53:45.727830+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-11-27T22:54:55.514648+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-11-27T23:50:43.211010+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-28T01:06:36.955498+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-28T02:50:33.338938+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-28T03:54:08.121867+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-28T04:57:48.698871+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-11-28T05:55:44.737538+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-11-28T07:06:15.714537+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-11-28T08:49:19.114756+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-28T09:50:48.113366+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-28T10:50:30.875884+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-28T11:46:29.251266+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-28T12:55:24.412359+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-28T14:00:14.149459+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-28T14:46:56.529426+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-28T15:44:44.722750+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-28T16:46:17.135237+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-28T17:42:36.836327+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-28T18:45:37.183064+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-28T19:51:14.445354+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-28T20:45:55.691949+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-28T21:43:44.765121+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-28T22:41:44.945098+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-28T23:39:40.229441+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-29T01:00:36.347353+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T02:11:31.234316+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T03:55:41.007735+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T05:02:49.216449+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T05:58:52.771342+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T07:04:34.126776+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T08:19:35.545446+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T09:51:39.795608+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T10:51:56.448060+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T11:48:23.187378+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T12:55:51.096739+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T14:01:58.687438+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-29T14:49:22.483527+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-29T15:42:52.866607+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-29T16:45:28.262703+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-29T17:43:46.904536+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-29T18:48:27.016300+00:00",
      "total_equity_eur": 38.389,
      "user_equity_eur": 38.389,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 38.389,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T19:52:59.599205+00:00",
      "total_equity_eur": 38.3527,
      "user_equity_eur": 38.3527,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.0862,
      "invested_eur": 17.2666,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-29T20:48:43.130460+00:00",
      "total_equity_eur": 38.301,
      "user_equity_eur": 38.301,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.0862,
      "invested_eur": 17.2148,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-29T21:45:15.849938+00:00",
      "total_equity_eur": 38.2354,
      "user_equity_eur": 38.2354,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 21.0862,
      "invested_eur": 17.1492,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-29T22:45:16.932149+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-29T23:44:24.842679+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-30T01:08:22.805520+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T02:57:56.521017+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-11-30T04:07:07.800743+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T06:13:15.317943+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T08:43:29.160034+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T10:20:15.547938+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T11:59:10.273020+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T13:11:18.918787+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T15:02:35.262393+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T16:04:36.193798+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T17:07:27.481503+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T19:04:07.407010+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T20:06:19.813396+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T21:55:02.601870+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-11-30T23:08:11.837190+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-01T01:34:15.309274+00:00",
      "total_equity_eur": 37.9871,
      "user_equity_eur": 37.9871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.9871,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-01T03:56:45.028494+00:00",
      "total_equity_eur": 37.9512,
      "user_equity_eur": 37.9512,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 17.0857,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-01T06:12:34.140534+00:00",
      "total_equity_eur": 37.9435,
      "user_equity_eur": 37.9435,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 17.078,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-01T09:36:18.408380+00:00",
      "total_equity_eur": 37.9361,
      "user_equity_eur": 37.9361,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 17.0706,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-01T12:08:41.467385+00:00",
      "total_equity_eur": 37.9717,
      "user_equity_eur": 37.9717,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 17.1062,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-01T15:06:01.072585+00:00",
      "total_equity_eur": 38.0257,
      "user_equity_eur": 38.0257,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 17.1602,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-01T17:54:12.831168+00:00",
      "total_equity_eur": 37.9883,
      "user_equity_eur": 37.9883,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 17.1228,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-01T19:55:29.620752+00:00",
      "total_equity_eur": 38.0871,
      "user_equity_eur": 38.0871,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 17.2216,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-01T21:54:48.887557+00:00",
      "total_equity_eur": 38.1434,
      "user_equity_eur": 38.1434,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 17.2779,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-01T23:42:14.988447+00:00",
      "total_equity_eur": 37.9216,
      "user_equity_eur": 37.9216,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 17.0561,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-02T01:55:10.418782+00:00",
      "total_equity_eur": 37.9287,
      "user_equity_eur": 37.9287,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 17.0632,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-02T04:15:44.637906+00:00",
      "total_equity_eur": 37.9115,
      "user_equity_eur": 37.9115,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 17.046,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-02T07:13:20.042240+00:00",
      "total_equity_eur": 37.9023,
      "user_equity_eur": 37.9023,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 17.0368,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-02T10:29:48.614596+00:00",
      "total_equity_eur": 37.7672,
      "user_equity_eur": 37.7672,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 16.9017,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-02T13:04:24.008437+00:00",
      "total_equity_eur": 37.7812,
      "user_equity_eur": 37.7812,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 16.9157,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-02T15:20:01.377545+00:00",
      "total_equity_eur": 37.8008,
      "user_equity_eur": 37.8008,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 16.9353,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-02T17:52:10.923465+00:00",
      "total_equity_eur": 37.8024,
      "user_equity_eur": 37.8024,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 16.9369,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-02T19:54:30.652872+00:00",
      "total_equity_eur": 37.7136,
      "user_equity_eur": 37.7136,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 16.8481,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-02T21:55:58.670828+00:00",
      "total_equity_eur": 37.817,
      "user_equity_eur": 37.817,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 16.9515,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-02T23:53:02.123053+00:00",
      "total_equity_eur": 37.6854,
      "user_equity_eur": 37.6854,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 16.8199,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-03T02:12:29.756743+00:00",
      "total_equity_eur": 37.7032,
      "user_equity_eur": 37.7032,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.8655,
      "invested_eur": 16.8377,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-03T05:06:28.053366+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-03T08:24:26.561190+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-03T11:20:19.445876+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-03T14:06:05.108935+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-03T16:58:31.051464+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-03T18:56:19.502622+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-03T21:00:49.742903+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-03T22:41:35.977331+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T01:13:57.563310+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T03:39:55.513862+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T05:09:25.395814+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T07:15:32.144002+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T09:05:46.500194+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T10:57:37.900974+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T12:00:25.750612+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T13:18:05.037140+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T15:04:11.083422+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T16:04:54.923930+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T17:06:57.544999+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T19:02:20.237291+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T20:10:12.513348+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T21:50:23.760445+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T22:52:47.363837+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-04T23:53:41.638773+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T01:18:02.393915+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T02:56:28.514595+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T03:58:46.948878+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T04:59:21.186849+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T05:57:28.075859+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T07:05:47.364355+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T08:50:15.474327+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T09:53:18.364853+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T10:53:43.658188+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T11:51:18.265571+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T12:57:46.818009+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T14:05:37.100332+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T15:44:02.018578+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T16:47:48.977102+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T17:45:50.332523+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T18:49:47.731312+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T19:53:57.806740+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T20:47:45.605229+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T21:46:08.862663+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T22:44:01.211241+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-05T23:41:51.173042+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T01:01:56.530303+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T02:14:06.734769+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T03:55:45.091289+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T05:00:35.368767+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T05:56:49.410973+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T07:05:34.457148+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T08:49:23.976482+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T09:51:36.342615+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T10:51:35.644213+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T11:46:54.182718+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T12:55:26.042250+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T13:59:52.121908+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T14:48:33.831613+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T15:44:59.819572+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T16:45:55.666977+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T17:44:19.780379+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T18:48:25.017754+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T19:52:13.373282+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T20:47:43.797860+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T21:45:54.741493+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T22:45:15.679423+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-06T23:42:31.465228+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T01:04:25.073975+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T02:23:17.000173+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T04:07:37.243112+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T06:10:56.178992+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T08:43:12.882356+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T10:16:26.321017+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T11:57:03.183343+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T13:12:17.809850+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T15:01:13.657698+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T16:07:34.579711+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T18:00:31.855697+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T19:06:31.561083+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T20:53:39.684161+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T21:57:08.314139+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T22:59:37.340478+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-07T23:55:23.421576+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T01:06:45.668799+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T02:55:45.848892+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T03:59:55.331449+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T05:04:19.459129+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T06:03:57.387764+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T07:20:42.904346+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T09:02:18.624184+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T10:11:59.220806+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T12:00:08.569044+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T13:14:37.611035+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T15:00:11.536126+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T16:00:39.562680+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T17:08:16.104758+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T18:58:06.859103+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T20:03:55.170941+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T20:57:08.038818+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T21:55:31.713262+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T22:57:00.266635+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-08T23:57:24.071863+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-09T01:15:42.449579+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-09T03:07:22.888858+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-09T05:29:07.323855+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-09T07:44:02.292308+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-09T09:53:19.301598+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-09T11:40:42.117869+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-09T13:30:22.215516+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-09T15:37:22.204390+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-09T17:26:27.392376+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-09T18:57:40.669918+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-10T08:09:59.018796+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-11T02:30:08.167458+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-11T19:16:56.421783+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-12T10:29:09.432861+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-13T02:41:12.706112+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-13T17:20:40.332584+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-14T07:38:55.420405+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-15T04:52:34.968110+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-16T00:59:35.218801+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-16T12:13:01.949541+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-16T21:38:01.381807+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-17T02:09:59.559613+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-17T09:32:24.939608+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-17T16:24:54.785494+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-17T21:03:40.993683+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-18T00:25:27.212551+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-18T06:24:57.870324+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-18T13:44:25.139471+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-18T18:44:20.050482+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-18T22:41:22.408413+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-19T01:58:09.247704+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-19T07:41:30.855325+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-19T13:59:21.158438+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-19T18:11:52.882253+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-19T21:58:13.881655+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-20T00:40:30.198941+00:00",
      "total_equity_eur": 37.4989,
      "user_equity_eur": 37.4989,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.4989,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-20T06:00:48.637781+00:00",
      "total_equity_eur": 37.4635,
      "user_equity_eur": 37.4635,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.5974,
      "invested_eur": 16.8661,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-20T11:56:23.768607+00:00",
      "total_equity_eur": 37.5666,
      "user_equity_eur": 37.5666,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.5974,
      "invested_eur": 16.9692,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-20T17:07:28.854554+00:00",
      "total_equity_eur": 37.682,
      "user_equity_eur": 37.682,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.5974,
      "invested_eur": 17.0846,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-20T21:23:18.402362+00:00",
      "total_equity_eur": 37.6789,
      "user_equity_eur": 37.6789,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.5974,
      "invested_eur": 17.0815,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-21T01:03:35.833336+00:00",
      "total_equity_eur": 37.2433,
      "user_equity_eur": 37.2433,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.2433,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-21T07:07:47.875982+00:00",
      "total_equity_eur": 37.2433,
      "user_equity_eur": 37.2433,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.2433,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-21T17:46:32.877229+00:00",
      "total_equity_eur": 37.2081,
      "user_equity_eur": 37.2081,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.457,
      "invested_eur": 16.7511,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-22T00:20:02.508584+00:00",
      "total_equity_eur": 37.1799,
      "user_equity_eur": 37.1799,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.457,
      "invested_eur": 16.7229,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-22T07:28:00.561600+00:00",
      "total_equity_eur": 36.8312,
      "user_equity_eur": 36.8312,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 36.8312,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-22T15:43:41.541271+00:00",
      "total_equity_eur": 36.8312,
      "user_equity_eur": 36.8312,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 36.8312,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-22T21:21:14.385345+00:00",
      "total_equity_eur": 36.7964,
      "user_equity_eur": 36.7964,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.2307,
      "invested_eur": 16.5657,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-23T02:03:51.874929+00:00",
      "total_equity_eur": 36.8007,
      "user_equity_eur": 36.8007,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.2307,
      "invested_eur": 16.57,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-23T08:41:15.600376+00:00",
      "total_equity_eur": 36.8617,
      "user_equity_eur": 36.8617,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.2307,
      "invested_eur": 16.631,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-23T16:27:29.772261+00:00",
      "total_equity_eur": 36.5779,
      "user_equity_eur": 36.5779,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.2307,
      "invested_eur": 16.3472,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-23T21:52:35.842601+00:00",
      "total_equity_eur": 36.8134,
      "user_equity_eur": 36.8134,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.2307,
      "invested_eur": 16.5827,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-24T02:21:17.447846+00:00",
      "total_equity_eur": 36.8839,
      "user_equity_eur": 36.8839,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.2307,
      "invested_eur": 16.6532,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-24T10:02:01.624828+00:00",
      "total_equity_eur": 37.3556,
      "user_equity_eur": 37.3556,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.2307,
      "invested_eur": 17.1249,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-24T17:10:33.624437+00:00",
      "total_equity_eur": 37.4084,
      "user_equity_eur": 37.4084,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.2307,
      "invested_eur": 17.1777,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-24T22:41:22.795030+00:00",
      "total_equity_eur": 37.0234,
      "user_equity_eur": 37.0234,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.0234,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-25T02:57:43.211960+00:00",
      "total_equity_eur": 37.0234,
      "user_equity_eur": 37.0234,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.0234,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-25T10:08:33.968090+00:00",
      "total_equity_eur": 37.0234,
      "user_equity_eur": 37.0234,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.0234,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-25T17:35:12.808789+00:00",
      "total_equity_eur": 37.0234,
      "user_equity_eur": 37.0234,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.0234,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-25T22:41:21.987117+00:00",
      "total_equity_eur": 37.0234,
      "user_equity_eur": 37.0234,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.0234,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-26T02:51:34.103149+00:00",
      "total_equity_eur": 37.0234,
      "user_equity_eur": 37.0234,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.0234,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-26T09:39:58.168728+00:00",
      "total_equity_eur": 37.0234,
      "user_equity_eur": 37.0234,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 37.0234,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-26T16:11:11.293925+00:00",
      "total_equity_eur": 36.9884,
      "user_equity_eur": 36.9884,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.3362,
      "invested_eur": 16.6522,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-26T20:43:47.586914+00:00",
      "total_equity_eur": 37.0264,
      "user_equity_eur": 37.0264,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.3362,
      "invested_eur": 16.6902,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-27T00:31:17.413610+00:00",
      "total_equity_eur": 36.9647,
      "user_equity_eur": 36.9647,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.3362,
      "invested_eur": 16.6285,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-27T06:58:39.034253+00:00",
      "total_equity_eur": 36.9337,
      "user_equity_eur": 36.9337,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.3362,
      "invested_eur": 16.5975,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-27T14:22:04.504613+00:00",
      "total_equity_eur": 36.8691,
      "user_equity_eur": 36.8691,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.3362,
      "invested_eur": 16.5329,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-27T19:33:23.335423+00:00",
      "total_equity_eur": 36.9921,
      "user_equity_eur": 36.9921,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.3362,
      "invested_eur": 16.6559,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-27T23:38:53.594845+00:00",
      "total_equity_eur": 36.8195,
      "user_equity_eur": 36.8195,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.3362,
      "invested_eur": 16.4833,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-28T05:51:00.732892+00:00",
      "total_equity_eur": 36.4524,
      "user_equity_eur": 36.4524,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 36.4524,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-28T16:09:19.090444+00:00",
      "total_equity_eur": 36.4524,
      "user_equity_eur": 36.4524,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 36.4524,
      "invested_eur": 0,
      "regime_summary": "BEAR_DEFENSIVE"
    },
    {
      "timestamp": "2026-12-29T00:54:48.834289+00:00",
      "total_equity_eur": 36.4524,
      "user_equity_eur": 36.4524,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 36.4524,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-29T08:00:46.488958+00:00",
      "total_equity_eur": 36.4524,
      "user_equity_eur": 36.4524,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 36.4524,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-29T16:24:30.792257+00:00",
      "total_equity_eur": 36.4524,
      "user_equity_eur": 36.4524,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 36.4524,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-29T22:39:13.134703+00:00",
      "total_equity_eur": 36.4524,
      "user_equity_eur": 36.4524,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 36.4524,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-30T03:24:13.813468+00:00",
      "total_equity_eur": 36.4524,
      "user_equity_eur": 36.4524,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 36.4524,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2026-12-30T11:43:11.483376+00:00",
      "total_equity_eur": 36.4524,
      "user_equity_eur": 36.4524,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 36.4524,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-30T19:20:09.868913+00:00",
      "total_equity_eur": 36.4524,
      "user_equity_eur": 36.4524,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 36.4524,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-31T00:58:00.270172+00:00",
      "total_equity_eur": 36.418,
      "user_equity_eur": 36.418,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.0226,
      "invested_eur": 16.3954,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-31T07:50:08.908309+00:00",
      "total_equity_eur": 36.6254,
      "user_equity_eur": 36.6254,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 20.0226,
      "invested_eur": 16.6028,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-31T16:13:50.488869+00:00",
      "total_equity_eur": 36.3002,
      "user_equity_eur": 36.3002,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 36.3002,
      "invested_eur": 0,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2026-12-31T22:35:10.341565+00:00",
      "total_equity_eur": 36.2659,
      "user_equity_eur": 36.2659,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 19.939,
      "invested_eur": 16.3269,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2027-01-01T03:41:20.120019+00:00",
      "total_equity_eur": 36.2492,
      "user_equity_eur": 36.2492,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 19.939,
      "invested_eur": 16.3102,
      "regime_summary": "BULL_TREND"
    },
    {
      "timestamp": "2027-01-01T12:29:03.896133+00:00",
      "total_equity_eur": 36.2917,
      "user_equity_eur": 36.2917,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 19.939,
      "invested_eur": 16.3527,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2027-01-01T20:46:09.014047+00:00",
      "total_equity_eur": 36.1642,
      "user_equity_eur": 36.1642,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 19.939,
      "invested_eur": 16.2252,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2027-01-02T01:54:06.793469+00:00",
      "total_equity_eur": 35.3791,
      "user_equity_eur": 35.3791,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 35.3791,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    },
    {
      "timestamp": "2027-01-02T08:57:52.471890+00:00",
      "total_equity_eur": 35.3791,
      "user_equity_eur": 35.3791,
      "bot_vault_eur": 0.0,
      "trading_cash_eur": 35.3791,
      "invested_eur": 0,
      "regime_summary": "RANGE_ACCUMULATION"
    }
  ]
};
