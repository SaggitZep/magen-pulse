window.MAGEN_STATE = {
  "schema_version": 4,
  "mode": "live",
  "generated_at": "2027-01-02T09:38:17.751962Z",
  "next_refresh_minutes": 10,
  "assessment": {
    "immediate": {
      "label": "60 דקות",
      "score": 88,
      "low": 76,
      "high": 100,
      "confidence": 71,
      "status": "קריטי"
    },
    "short": {
      "label": "6 שעות",
      "score": 74,
      "low": 62,
      "high": 86,
      "confidence": 71,
      "status": "גבוה"
    },
    "extended": {
      "label": "24 שעות",
      "score": 45,
      "low": 33,
      "high": 57,
      "confidence": 71,
      "status": "משמעותי"
    }
  },
  "coverage": {
    "percent": 100,
    "available": 2,
    "expected": 2
  },
  "velocity": {
    "level": "זינוק חריג",
    "points_60m": 87
  },
  "changes": [
    {
      "time": "09:30",
      "text": "Iran fires missiles across Middle East after US - Israeli strikes",
      "impact": "השפעה מיידית מחושבת: +26.2",
      "direction": "up",
      "source": "pakobserver.net",
      "signal_id": "a639c2ca6cc7261b"
    },
    {
      "time": "09:15",
      "text": "Iran fires missiles after new joint US - Israeli attack",
      "impact": "השפעה מיידית מחושבת: +24.4",
      "direction": "up",
      "source": "qatar-tribune.com",
      "signal_id": "7a6e977dd2aff44d"
    },
    {
      "time": "11:00",
      "text": "US , Israel launch airstrikes against Iran as Trump reignites conflict – Ghanamma . com",
      "impact": "השפעה מיידית מחושבת: +20.5",
      "direction": "up",
      "source": "ghanamma.com",
      "signal_id": "02efa2048259efe1"
    },
    {
      "time": "11:00",
      "text": "US Israel Iran War Live Updates : Trump Claims Mojtaba Khamenei May Have Been Killed ; Tehran Launches Retaliatory Strikes Across Middle East",
      "impact": "השפעה מיידית מחושבת: +20.5",
      "direction": "up",
      "source": "newsx.com",
      "signal_id": "7ee949af3c134c22"
    }
  ],
  "signals": [
    {
      "id": "a639c2ca6cc7261b",
      "name": "Iran fires missiles across Middle East after US - Israeli strikes",
      "finding": "דיווח עדכני על שיגור מאיראן לעבר ישראל. אות זה מקבל משקל מיידי גבוה גם ממקור יחיד.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "confirmed_launch",
      "dependency_group": "a639c2ca6cc7261b",
      "strength": 0.98,
      "reliability": 0.56,
      "freshness": 0.543,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "pakobserver.net",
      "url": "https://pakobserver.net/iran-fires-missiles-across-middle-east-after-us-israeli-strikes/",
      "published_at": "2027-01-02T07:30:00Z",
      "active": true,
      "computed": {
        "immediate": 26.2,
        "short": 20.5,
        "extended": 8.7
      }
    },
    {
      "id": "7a6e977dd2aff44d",
      "name": "Iran fires missiles after new joint US - Israeli attack",
      "finding": "דיווח עדכני על שיגור מאיראן לעבר ישראל. אות זה מקבל משקל מיידי גבוה גם ממקור יחיד.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "confirmed_launch",
      "dependency_group": "7a6e977dd2aff44d",
      "strength": 0.98,
      "reliability": 0.56,
      "freshness": 0.505,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "qatar-tribune.com",
      "url": "https://www.qatar-tribune.com/article/272422/latest-news/iran-fires-missiles-after-new-joint-us-israeli-attack",
      "published_at": "2027-01-02T07:15:00Z",
      "active": true,
      "computed": {
        "immediate": 24.4,
        "short": 19.0,
        "extended": 8.1
      }
    },
    {
      "id": "02efa2048259efe1",
      "name": "US , Israel launch airstrikes against Iran as Trump reignites conflict – Ghanamma . com",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "02efa2048259efe1",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.833,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "ghanamma.com",
      "url": "https://www.ghanamma.com/2027/01/02/us-israel-launch-airstrikes-against-iran-as-trump-reignites-conflict-9/",
      "published_at": "2027-01-02T09:00:00Z",
      "active": true,
      "computed": {
        "immediate": 20.5,
        "short": 16.0,
        "extended": 6.8
      }
    },
    {
      "id": "7ee949af3c134c22",
      "name": "US Israel Iran War Live Updates : Trump Claims Mojtaba Khamenei May Have Been Killed ; Tehran Launches Retaliatory Strikes Across Middle East",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "7ee949af3c134c22",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.833,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "newsx.com",
      "url": "https://www.newsx.com/live-updates/us-israel-iran-war-live-updates-trump-khamenei-iran-retaliatory-strikes-301980/",
      "published_at": "2027-01-02T09:00:00Z",
      "active": true,
      "computed": {
        "immediate": 20.5,
        "short": 16.0,
        "extended": 6.8
      }
    },
    {
      "id": "05ffc1ad8bd0a2a1",
      "name": "U . S .- Israel attack Iran again ( January 2 , 2027 ):  What we know so far",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "05ffc1ad8bd0a2a1",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.833,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "thehindu.com",
      "url": "https://www.thehindu.com/news/international/us-israel-attack-iran-trump-khamenei-january-2-key-updates/article71882829.ece",
      "published_at": "2027-01-02T09:00:00Z",
      "active": true,
      "computed": {
        "immediate": 20.5,
        "short": 16.0,
        "extended": 6.8
      }
    },
    {
      "id": "0ca2270907e3426d",
      "name": "US , Israel launch major strikes on Iran military , nuclear sites",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "0ca2270907e3426d",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.833,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "thesun.ng",
      "url": "https://thesun.ng/us-israel-launch-major-strikes-on-irans-military-nuclear-sites/",
      "published_at": "2027-01-02T09:00:00Z",
      "active": true,
      "computed": {
        "immediate": 20.5,
        "short": 16.0,
        "extended": 6.8
      }
    },
    {
      "id": "82b99fd1386be598",
      "name": "U . S . And Israel Launch Strikes Against Iran | NewsRadio WHAM 1180",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "82b99fd1386be598",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.833,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "wham1180.iheart.com",
      "url": "https://wham1180.iheart.com/content/2027-01-02-us-and-israel-launch-strikes-against-iran/",
      "published_at": "2027-01-02T09:00:00Z",
      "active": true,
      "computed": {
        "immediate": 20.5,
        "short": 16.0,
        "extended": 6.8
      }
    },
    {
      "id": "c2fab22d6bf95289",
      "name": "U . S . And Israel Launch Strikes Against Iran",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "c2fab22d6bf95289",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.833,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "jetradio1400.iheart.com",
      "url": "https://jetradio1400.iheart.com/content/2027-01-02-us-and-israel-launch-strikes-against-iran/",
      "published_at": "2027-01-02T09:00:00Z",
      "active": true,
      "computed": {
        "immediate": 20.5,
        "short": 16.0,
        "extended": 6.8
      }
    },
    {
      "id": "b582f9cf4cdf5105",
      "name": "U . S . And Israel Launch Strikes Against Iran | NewsRadio 790 WAEB",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "b582f9cf4cdf5105",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.833,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "790waeb.iheart.com",
      "url": "https://790waeb.iheart.com/content/2027-01-02-us-and-israel-launch-strikes-against-iran/",
      "published_at": "2027-01-02T09:00:00Z",
      "active": true,
      "computed": {
        "immediate": 20.5,
        "short": 16.0,
        "extended": 6.8
      }
    },
    {
      "id": "d38467ae4d67169a",
      "name": "US Israel Iran War Live Updates | US Fifth Fleet infrastructure destroyed in Bahrain : IRGC | US , Israel Strikes on Iran",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "d38467ae4d67169a",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.776,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "thedailystar.net",
      "url": "https://www.thedailystar.net/news/world/news/us-israel-launches-fresh-strikes-iran-tehran-fires-missiles-across-mideast-4375586",
      "published_at": "2027-01-02T08:45:00Z",
      "active": true,
      "computed": {
        "immediate": 19.1,
        "short": 14.9,
        "extended": 6.3
      }
    },
    {
      "id": "73e8c09e6cdf0e35",
      "name": "U . S . And Israel Launch Strikes Against Iran | WJBO Newsradio 1150 AM & 98 . 7 FM",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "73e8c09e6cdf0e35",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.776,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "wjbo.iheart.com",
      "url": "https://wjbo.iheart.com/content/2027-01-02-us-and-israel-launch-strikes-against-iran/",
      "published_at": "2027-01-02T08:45:00Z",
      "active": true,
      "computed": {
        "immediate": 19.1,
        "short": 14.9,
        "extended": 6.3
      }
    },
    {
      "id": "9e8da60f5c09a70e",
      "name": "Israel Launches New Strikes on Iran Missile Systems ; Tehran Claims Drone Attack on UAE Air Base",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "9e8da60f5c09a70e",
      "strength": 0.58,
      "reliability": 0.56,
      "freshness": 0.583,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "arabtimesonline.com",
      "url": "https://www.arabtimesonline.com/news/israel-launches-new-strikes-on-irans-missile-systems-tehran-claims-drone-attack-on-uae-air-base/",
      "published_at": "2027-01-02T07:45:00Z",
      "active": true,
      "computed": {
        "immediate": 16.7,
        "short": 13.0,
        "extended": 5.5
      }
    },
    {
      "id": "4c6c75f6fa9977d0",
      "name": "US and Israel launch wave of new strikes on Iran , reigniting Middle East war",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "4c6c75f6fa9977d0",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.626,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "thejournal.ie:443",
      "url": "https://www.thejournal.ie:443/us-israel-launch-wave-of-new-strikes-on-iran-7272587-Jan2027/",
      "published_at": "2027-01-02T08:00:00Z",
      "active": true,
      "computed": {
        "immediate": 15.4,
        "short": 12.0,
        "extended": 5.1
      }
    },
    {
      "id": "17a094b8c6a4265d",
      "name": "U . S . And Israel Launch Strikes Against Iran | NewsTalk 600 KCOL",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "17a094b8c6a4265d",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.626,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "600kcol.iheart.com",
      "url": "https://600kcol.iheart.com/content/2027-01-02-us-and-israel-launch-strikes-against-iran/",
      "published_at": "2027-01-02T08:00:00Z",
      "active": true,
      "computed": {
        "immediate": 15.4,
        "short": 12.0,
        "extended": 5.1
      }
    },
    {
      "id": "257f7aceee276d32",
      "name": "U . S . And Israel Launch Strikes Against Iran | Twin Cities News Talk",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "257f7aceee276d32",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.626,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "twincitiesnewstalk.iheart.com",
      "url": "https://twincitiesnewstalk.iheart.com/content/2027-01-02-us-and-israel-launch-strikes-against-iran/",
      "published_at": "2027-01-02T08:00:00Z",
      "active": true,
      "computed": {
        "immediate": 15.4,
        "short": 12.0,
        "extended": 5.1
      }
    },
    {
      "id": "70dcec400352a668",
      "name": "U . S . And Israel Launch Strikes Against Iran | The Patriot KEIB AM 1150",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "70dcec400352a668",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.626,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "patriotla.iheart.com",
      "url": "https://patriotla.iheart.com/content/2027-01-02-us-and-israel-launch-strikes-against-iran/",
      "published_at": "2027-01-02T08:00:00Z",
      "active": true,
      "computed": {
        "immediate": 15.4,
        "short": 12.0,
        "extended": 5.1
      }
    },
    {
      "id": "dbba85b72640c6da",
      "name": "US and Israel missiles pummel Iran , which retaliates across region",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "dbba85b72640c6da",
      "strength": 0.58,
      "reliability": 0.56,
      "freshness": 0.505,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "timesofmalta.com",
      "url": "https://timesofmalta.com/article/us-israel-missiles-pummel-iran-retaliates-across-region.1139357",
      "published_at": "2027-01-02T07:15:00Z",
      "active": true,
      "computed": {
        "immediate": 14.4,
        "short": 11.3,
        "extended": 4.8
      }
    },
    {
      "id": "aa89f623343a465b",
      "name": "US , Israel launch new airstrikes against Iran after months - long lull in fighting",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "aa89f623343a465b",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.583,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "kxly.com",
      "url": "https://www.kxly.com/news/national-and-world-news/us-israel-launch-new-airstrikes-against-iran-after-months-long-lull-in-fighting/article_8dd2eb8b-93ed-5daf-bf07-ead2672e22ee.html",
      "published_at": "2027-01-02T07:45:00Z",
      "active": true,
      "computed": {
        "immediate": 14.4,
        "short": 11.2,
        "extended": 4.8
      }
    },
    {
      "id": "c2b4c624b18cd501",
      "name": "U . S . And Israel Launch Strikes Against Iran | KOA 850 AM & 94 . 1 FM",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "c2b4c624b18cd501",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.583,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "koacolorado.iheart.com",
      "url": "https://koacolorado.iheart.com/content/2027-01-02-us-and-israel-launch-strikes-against-iran/",
      "published_at": "2027-01-02T07:45:00Z",
      "active": true,
      "computed": {
        "immediate": 14.4,
        "short": 11.2,
        "extended": 4.8
      }
    },
    {
      "id": "2cc6c4815877ac85",
      "name": "US , Israel launch fresh strikes on Iran , target supreme leader",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "2cc6c4815877ac85",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.543,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "dailysabah.com",
      "url": "https://www.dailysabah.com/world/mid-east/us-israel-launch-fresh-strikes-on-iran-target-supreme-leader",
      "published_at": "2027-01-02T07:30:00Z",
      "active": true,
      "computed": {
        "immediate": 13.4,
        "short": 10.4,
        "extended": 4.4
      }
    },
    {
      "id": "93cf0f3e8e853f59",
      "name": "US , Israel launch fresh major offensive against Iran as Tehran vows retaliation",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "93cf0f3e8e853f59",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.543,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "pakobserver.net",
      "url": "https://pakobserver.net/us-israel-launch-fresh-major-offensive-against-iran-as-tehran-vows-retaliation/",
      "published_at": "2027-01-02T07:30:00Z",
      "active": true,
      "computed": {
        "immediate": 13.4,
        "short": 10.4,
        "extended": 4.4
      }
    },
    {
      "id": "e94280651dd5e7eb",
      "name": "U . S . And Israel Launch Strikes Against Iran | PowerTalk 1360 KFIV",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "e94280651dd5e7eb",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.543,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "powertalk1360.iheart.com",
      "url": "https://powertalk1360.iheart.com/content/2027-01-02-us-and-israel-launch-strikes-against-iran/",
      "published_at": "2027-01-02T07:30:00Z",
      "active": true,
      "computed": {
        "immediate": 13.4,
        "short": 10.4,
        "extended": 4.4
      }
    },
    {
      "id": "50da28ea0cb00344",
      "name": "U . S . And Israel Launch Strikes Against Iran | Newstalk 1400 , 104 . 5 , and 105 . 9 WJMX",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "50da28ea0cb00344",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.543,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "newstalk1400online.iheart.com",
      "url": "https://newstalk1400online.iheart.com/content/2027-01-02-us-and-israel-launch-strikes-against-iran/",
      "published_at": "2027-01-02T07:30:00Z",
      "active": true,
      "computed": {
        "immediate": 13.4,
        "short": 10.4,
        "extended": 4.4
      }
    },
    {
      "id": "1a4943b01bb8ae6a",
      "name": "Chinese expert warns of wider regional fallout as US - Israeli strikes escalate Iran conflict",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "1a4943b01bb8ae6a",
      "strength": 0.55,
      "reliability": 0.56,
      "freshness": 0.471,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "globaltimes.cn",
      "url": "https://www.globaltimes.cn/page/202701/1377323.shtml",
      "published_at": "2027-01-02T07:00:00Z",
      "active": true,
      "computed": {
        "immediate": 12.8,
        "short": 10.0,
        "extended": 4.2
      }
    },
    {
      "id": "d3137f0c0f3888e5",
      "name": "Iran targets at least 7 countries in retaliation for renewed US - Israeli strikes",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "d3137f0c0f3888e5",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.505,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "aa.com.tr",
      "url": "https://aa.com.tr/en/middle-east/iran-targets-at-least-7-countries-in-retaliation-for-renewed-us-israeli-strikes/4179189",
      "published_at": "2027-01-02T07:15:00Z",
      "active": true,
      "computed": {
        "immediate": 12.4,
        "short": 9.7,
        "extended": 4.1
      }
    },
    {
      "id": "a3f16bdd9f6e475d",
      "name": "WRAP - UP - US , Israel launch new wave of strikes on Iran as Trump vows prolonged military campaign",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "a3f16bdd9f6e475d",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.505,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "aa.com.tr",
      "url": "https://aa.com.tr/en/life/wrap-up-us-israel-launch-new-wave-of-strikes-on-iran-as-trump-vows-prolonged-military-campaign/4178944",
      "published_at": "2027-01-02T07:15:00Z",
      "active": true,
      "computed": {
        "immediate": 12.4,
        "short": 9.7,
        "extended": 4.1
      }
    },
    {
      "id": "ee7a052145645fa3",
      "name": "Iran paying price for standing up to evil forces : Mehbooba Mufti expresses solidarity with Iran amid US - Israeli strikes",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "ee7a052145645fa3",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.505,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "russiaherald.com",
      "url": "http://www.russiaherald.com/news/279538531/iran-paying-price-for-standing-up-to-evil-forces-mehbooba-mufti-expresses-solidarity-with-iran-amid-us-israeli-strikes",
      "published_at": "2027-01-02T07:15:00Z",
      "active": true,
      "computed": {
        "immediate": 12.4,
        "short": 9.7,
        "extended": 4.1
      }
    },
    {
      "id": "a1993e0454f9c72a",
      "name": "US , Israel Launch Major Offensive Against Iran",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "a1993e0454f9c72a",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.505,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "chimpreports.com",
      "url": "https://chimpreports.com/us-israel-launch-major-offensive-against-iran/",
      "published_at": "2027-01-02T07:15:00Z",
      "active": true,
      "computed": {
        "immediate": 12.4,
        "short": 9.7,
        "extended": 4.1
      }
    },
    {
      "id": "cb5e546c5d4478e5",
      "name": "US , Israeli strikes rekindle Iran war",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "cb5e546c5d4478e5",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.471,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "omanobserver.om",
      "url": "https://www.omanobserver.om/article/1201950/world/region/us-israeli-strikes-rekindle-iran-war",
      "published_at": "2027-01-02T07:00:00Z",
      "active": true,
      "computed": {
        "immediate": 11.6,
        "short": 9.1,
        "extended": 3.8
      }
    },
    {
      "id": "5bbb31c4b4c5cc03",
      "name": "Khamenei Bunker , Homes of Top Iranian Leaders Targeted in US - Israel Strikes",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "5bbb31c4b4c5cc03",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.471,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "asianage.com",
      "url": "https://www.asianage.com/west-asia/khameneis-bunker-homes-of-top-iranian-leaders-targeted-in-us-israel-strikes-2019322",
      "published_at": "2027-01-02T07:00:00Z",
      "active": true,
      "computed": {
        "immediate": 11.6,
        "short": 9.1,
        "extended": 3.8
      }
    },
    {
      "id": "7903ace84e511f68",
      "name": "Iran Strikes Israel : US and Israel launch fresh attacks on Iran",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "7903ace84e511f68",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.471,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "el-balad.com",
      "url": "https://www.el-balad.com/17082341",
      "published_at": "2027-01-02T07:00:00Z",
      "active": true,
      "computed": {
        "immediate": 11.6,
        "short": 9.1,
        "extended": 3.8
      }
    },
    {
      "id": "d1c0ae60ebdd2835",
      "name": "U . S . And Israel Launch Strikes Against Iran | Talk Radio 105 . 9",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "d1c0ae60ebdd2835",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.471,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "knrs.iheart.com",
      "url": "https://knrs.iheart.com/content/2027-01-02-us-and-israel-launch-strikes-against-iran/",
      "published_at": "2027-01-02T07:00:00Z",
      "active": true,
      "computed": {
        "immediate": 11.6,
        "short": 9.1,
        "extended": 3.8
      }
    },
    {
      "id": "41695ffa0d981a0b",
      "name": "Israel claims hundreds of targets hit in Iran , releases strike footage",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "41695ffa0d981a0b",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.438,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "moneycontrol.com",
      "url": "https://www.moneycontrol.com/world/israel-claims-hundreds-of-targets-hit-in-iran-releases-strike-footage-article-14115261.html",
      "published_at": "2027-01-02T06:45:00Z",
      "active": true,
      "computed": {
        "immediate": 10.8,
        "short": 8.4,
        "extended": 3.6
      }
    },
    {
      "id": "1723a598040e6507",
      "name": "Mojtaba Khamenei , IRGC chief bunker and homes of Ghalibaf , senior Iranian leaders targeted in US - Israel strikes : Report",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "1723a598040e6507",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.438,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "middleeaststar.com",
      "url": "http://www.middleeaststar.com/news/279538123/mojtaba-khamenei-irgc-chief-bunker-and-homes-of-ghalibaf-senior-iranian-leaders-targeted-in-us-israel-strikes-report",
      "published_at": "2027-01-02T06:45:00Z",
      "active": true,
      "computed": {
        "immediate": 10.8,
        "short": 8.4,
        "extended": 3.6
      }
    },
    {
      "id": "6cb229811f7ada0d",
      "name": "US , Israel launch heavy bombardment of Iran",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "6cb229811f7ada0d",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.438,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "thestar.com.my",
      "url": "https://www.thestar.com.my/news/world/2027/01/02/us-israel-launch-heavy-bombardment-of-iran",
      "published_at": "2027-01-02T06:45:00Z",
      "active": true,
      "computed": {
        "immediate": 10.8,
        "short": 8.4,
        "extended": 3.6
      }
    },
    {
      "id": "6fd83029d55281e7",
      "name": "Iran attacks US , Israeli bases across Middle East",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "6fd83029d55281e7",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.408,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "samaa.tv",
      "url": "https://www.samaa.tv/2087363244-iran-launches-retaliatory-attacks-on-us-israeli-bases-across-middle-east",
      "published_at": "2027-01-02T06:30:00Z",
      "active": true,
      "computed": {
        "immediate": 10.1,
        "short": 7.8,
        "extended": 3.3
      }
    },
    {
      "id": "e4420fe4a7f6aaea",
      "name": "Iran former chief nuclear negotiator killed in renewed U . S .- Israel strikes , regional tensions soar - Xinhua",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "e4420fe4a7f6aaea",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.408,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "english.news.cn",
      "url": "https://english.news.cn/northamerica/20270102/0424472343a54bc793e652899ea77bcc/c.html",
      "published_at": "2027-01-02T06:30:00Z",
      "active": true,
      "computed": {
        "immediate": 10.1,
        "short": 7.8,
        "extended": 3.3
      }
    },
    {
      "id": "e62e001d45c0cb7b",
      "name": "US , Israel launch new attack on Iran",
      "finding": "דיווח על כוונה, איום או פעולה ישירה הקשורים לישראל.",
      "category": "direct_intent",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "e62e001d45c0cb7b",
      "strength": 0.5,
      "reliability": 0.56,
      "freshness": 0.38,
      "max_effect": {
        "immediate": 88,
        "short": 78,
        "extended": 52
      },
      "relevance": {
        "immediate": 1.0,
        "short": 0.88,
        "extended": 0.56
      },
      "source": "enca.com",
      "url": "https://www.enca.com/news-top-stories/us-israel-launch-new-attack-iran",
      "published_at": "2027-01-02T06:15:00Z",
      "active": true,
      "computed": {
        "immediate": 9.4,
        "short": 7.3,
        "extended": 3.1
      }
    },
    {
      "id": "d0a7e9deb800e494",
      "name": "Iran anounces second phase of Operation Fajr , claims drone strikes on UAE Al Minhad air base",
      "finding": "דיווח על הסלמה אזורית שעשויה להשפיע על חלון הסיכון.",
      "category": "regional_escalation",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "d0a7e9deb800e494",
      "strength": 0.48,
      "reliability": 0.56,
      "freshness": 0.626,
      "max_effect": {
        "immediate": 20,
        "short": 34,
        "extended": 44
      },
      "relevance": {
        "immediate": 0.38,
        "short": 0.76,
        "extended": 1.0
      },
      "source": "moneycontrol.com",
      "url": "https://www.moneycontrol.com/world/iran-announces-second-phase-of-operation-fajr-claims-drone-strikes-on-uae-s-al-minhad-air-base-article-14115289.html",
      "published_at": "2027-01-02T08:00:00Z",
      "active": true,
      "computed": {
        "immediate": 1.3,
        "short": 4.3,
        "extended": 7.4
      }
    },
    {
      "id": "70e8572077ccbfc7",
      "name": "Iran strikes back as missiles target Gulf states",
      "finding": "דיווח על הסלמה אזורית שעשויה להשפיע על חלון הסיכון.",
      "category": "regional_escalation",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "70e8572077ccbfc7",
      "strength": 0.48,
      "reliability": 0.56,
      "freshness": 0.626,
      "max_effect": {
        "immediate": 20,
        "short": 34,
        "extended": 44
      },
      "relevance": {
        "immediate": 0.38,
        "short": 0.76,
        "extended": 1.0
      },
      "source": "mangalorean.com",
      "url": "https://www.mangalorean.com/iran-strikes-back-as-missiles-target-gulf-states/",
      "published_at": "2027-01-02T08:00:00Z",
      "active": true,
      "computed": {
        "immediate": 1.3,
        "short": 4.3,
        "extended": 7.4
      }
    },
    {
      "id": "5c19066e102f9af6",
      "name": "US - Israeli Strikes Hit 27 Iranian Provinces as Tehran Retaliates Across Gulf and Israel in New War",
      "finding": "דיווח על הסלמה אזורית שעשויה להשפיע על חלון הסיכון.",
      "category": "regional_escalation",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "5c19066e102f9af6",
      "strength": 0.4,
      "reliability": 0.56,
      "freshness": 0.626,
      "max_effect": {
        "immediate": 20,
        "short": 34,
        "extended": 44
      },
      "relevance": {
        "immediate": 0.38,
        "short": 0.76,
        "extended": 1.0
      },
      "source": "kyivpost.com",
      "url": "https://www.kyivpost.com/post/94351",
      "published_at": "2027-01-02T08:00:00Z",
      "active": true,
      "computed": {
        "immediate": 1.1,
        "short": 3.6,
        "extended": 6.2
      }
    },
    {
      "id": "ad3534d65d5bf952",
      "name": "As US strikes Iran , White House claims Tehran assassination plot against Trump , senior officials",
      "finding": "דיווח על הסלמה אזורית שעשויה להשפיע על חלון הסיכון.",
      "category": "regional_escalation",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "ad3534d65d5bf952",
      "strength": 0.4,
      "reliability": 0.56,
      "freshness": 0.626,
      "max_effect": {
        "immediate": 20,
        "short": 34,
        "extended": 44
      },
      "relevance": {
        "immediate": 0.38,
        "short": 0.76,
        "extended": 1.0
      },
      "source": "arabherald.com",
      "url": "http://www.arabherald.com/news/279538326/as-us-strikes-iran-white-house-claims-tehran-assassination-plot-against-trump-senior-officials",
      "published_at": "2027-01-02T08:00:00Z",
      "active": true,
      "computed": {
        "immediate": 1.1,
        "short": 3.6,
        "extended": 6.2
      }
    },
    {
      "id": "e0b442e310ab0f2f",
      "name": "Iran bans oil tankers from docking at Gulf of Oman , Persian Gulf ; warns of strike",
      "finding": "דיווח על הסלמה אזורית שעשויה להשפיע על חלון הסיכון.",
      "category": "regional_escalation",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "e0b442e310ab0f2f",
      "strength": 0.45,
      "reliability": 0.56,
      "freshness": 0.505,
      "max_effect": {
        "immediate": 20,
        "short": 34,
        "extended": 44
      },
      "relevance": {
        "immediate": 0.38,
        "short": 0.76,
        "extended": 1.0
      },
      "source": "moneycontrol.com",
      "url": "https://www.moneycontrol.com/world/iran-bans-oil-tankers-from-docking-at-gulf-of-oman-persian-gulf-warns-of-strike-article-14115274.html",
      "published_at": "2027-01-02T07:15:00Z",
      "active": true,
      "computed": {
        "immediate": 1.0,
        "short": 3.3,
        "extended": 5.6
      }
    },
    {
      "id": "3f7e401b6dc45ddf",
      "name": "Iran Launches Retaliatory Strikes on US Bases as Middle East War Widens",
      "finding": "דיווח על הסלמה אזורית שעשויה להשפיע על חלון הסיכון.",
      "category": "regional_escalation",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "3f7e401b6dc45ddf",
      "strength": 0.4,
      "reliability": 0.56,
      "freshness": 0.505,
      "max_effect": {
        "immediate": 20,
        "short": 34,
        "extended": 44
      },
      "relevance": {
        "immediate": 0.38,
        "short": 0.76,
        "extended": 1.0
      },
      "source": "chimpreports.com",
      "url": "https://chimpreports.com/iran-launches-retaliatory-strikes-on-us-bases-as-middle-east-war-widens/",
      "published_at": "2027-01-02T07:15:00Z",
      "active": true,
      "computed": {
        "immediate": 0.9,
        "short": 2.9,
        "extended": 5.0
      }
    },
    {
      "id": "16e21c7bd1cd90f7",
      "name": "US Confirms  Mother of All Bomb Strike on Iranian Island ; Senior Officials Reportedly Killed in Separate Attacks",
      "finding": "דיווח על הסלמה אזורית שעשויה להשפיע על חלון הסיכון.",
      "category": "regional_escalation",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "16e21c7bd1cd90f7",
      "strength": 0.4,
      "reliability": 0.56,
      "freshness": 0.543,
      "max_effect": {
        "immediate": 20,
        "short": 34,
        "extended": 44
      },
      "relevance": {
        "immediate": 0.38,
        "short": 0.76,
        "extended": 1.0
      },
      "source": "voanews.com",
      "url": "https://www.voanews.com/a/us-confirms-mother-of-all-bombs-strike-on-iranian-island-senior-officials-reportedly-killed-in-separate-attacks/8243046.html",
      "published_at": "2027-01-02T07:30:00Z",
      "active": true,
      "computed": {
        "immediate": 0.9,
        "short": 3.1,
        "extended": 5.4
      }
    },
    {
      "id": "a024d01ae9d76808",
      "name": "Mojtaba Khamenei likely dead : Trump after renewed strikes on Iran",
      "finding": "דיווח על הסלמה אזורית שעשויה להשפיע על חלון הסיכון.",
      "category": "regional_escalation",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "a024d01ae9d76808",
      "strength": 0.4,
      "reliability": 0.56,
      "freshness": 0.471,
      "max_effect": {
        "immediate": 20,
        "short": 34,
        "extended": 44
      },
      "relevance": {
        "immediate": 0.38,
        "short": 0.76,
        "extended": 1.0
      },
      "source": "ummid.com",
      "url": "https://www.ummid.com/news/2027/1/2/mojtaba-khamenei-likely-dead-trump-after-renewed-strikes-on-iran.html",
      "published_at": "2027-01-02T07:00:00Z",
      "active": true,
      "computed": {
        "immediate": 0.8,
        "short": 2.7,
        "extended": 4.6
      }
    },
    {
      "id": "f68cf597841b8228",
      "name": "U . S . Drops  Mother of All Bomb on Iran for First Time Pickaxe Mountain Nuclear Site Reportedly Struck",
      "finding": "דיווח על הסלמה אזורית שעשויה להשפיע על חלון הסיכון.",
      "category": "regional_escalation",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "f68cf597841b8228",
      "strength": 0.4,
      "reliability": 0.56,
      "freshness": 0.471,
      "max_effect": {
        "immediate": 20,
        "short": 34,
        "extended": 44
      },
      "relevance": {
        "immediate": 0.38,
        "short": 0.76,
        "extended": 1.0
      },
      "source": "breitbart.com",
      "url": "https://www.breitbart.com/politics/2027/01/01/u-s-drops-mother-ofall-bombs-iran-first-time-pickaxe-mountain/",
      "published_at": "2027-01-02T07:00:00Z",
      "active": true,
      "computed": {
        "immediate": 0.8,
        "short": 2.7,
        "extended": 4.6
      }
    },
    {
      "id": "c12200d56343f9d8",
      "name": "Iran military spokesperson says",
      "finding": "דיווח על הסלמה אזורית שעשויה להשפיע על חלון הסיכון.",
      "category": "regional_escalation",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "c12200d56343f9d8",
      "strength": 0.4,
      "reliability": 0.56,
      "freshness": 0.438,
      "max_effect": {
        "immediate": 20,
        "short": 34,
        "extended": 44
      },
      "relevance": {
        "immediate": 0.38,
        "short": 0.76,
        "extended": 1.0
      },
      "source": "middleeaststar.com",
      "url": "http://www.middleeaststar.com/news/279538089/iran-military-spokesperson-says-crushing-and-decisive-response-to-us-israeli-strikes-has-begun",
      "published_at": "2027-01-02T06:45:00Z",
      "active": true,
      "computed": {
        "immediate": 0.7,
        "short": 2.5,
        "extended": 4.3
      }
    },
    {
      "id": "746260bae77394c0",
      "name": "Live : 27 of Iran 31 provinces targeted in latest strikes",
      "finding": "דיווח על הסלמה אזורית שעשויה להשפיע על חלון הסיכון.",
      "category": "regional_escalation",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "746260bae77394c0",
      "strength": 0.4,
      "reliability": 0.56,
      "freshness": 0.408,
      "max_effect": {
        "immediate": 20,
        "short": 34,
        "extended": 44
      },
      "relevance": {
        "immediate": 0.38,
        "short": 0.76,
        "extended": 1.0
      },
      "source": "bdnews24.com",
      "url": "https://bdnews24.com/world/s6szd2w00n",
      "published_at": "2027-01-02T06:30:00Z",
      "active": true,
      "computed": {
        "immediate": 0.7,
        "short": 2.4,
        "extended": 4.0
      }
    },
    {
      "id": "a99124b60902b39d",
      "name": "Iran strikes back at Israeli , US bases ; Indian Embassies in Tehran , Israel advise nationals to remain indoors",
      "finding": "דיווח על הסלמה אזורית שעשויה להשפיע על חלון הסיכון.",
      "category": "regional_escalation",
      "direction": "up",
      "evidence_type": "report",
      "dependency_group": "a99124b60902b39d",
      "strength": 0.4,
      "reliability": 0.56,
      "freshness": 0.438,
      "max_effect": {
        "immediate": 20,
        "short": 34,
        "extended": 44
      },
      "relevance": {
        "immediate": 0.38,
        "short": 0.76,
        "extended": 1.0
      },
      "source": "news.webindia123.com",
      "url": "https://news.webindia123.com/news/Articles/World/20270102/4539554.html",
      "published_at": "2027-01-02T06:45:00Z",
      "active": true,
      "computed": {
        "immediate": 0.7,
        "short": 2.5,
        "extended": 4.3
      }
    }
  ],
  "history": [
    {
      "timestamp": "2026-08-15T06:17:17.301878Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-08-15T07:04:24.977838Z",
      "immediate": 2,
      "short": 6,
      "extended": 10
    },
    {
      "timestamp": "2026-08-15T07:44:49.388569Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-15T08:13:14.472760Z",
      "immediate": 3,
      "short": 8,
      "extended": 14
    },
    {
      "timestamp": "2026-08-15T08:48:34.972183Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-15T09:13:51.966330Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-15T09:46:40.693165Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-15T10:10:28.928009Z",
      "immediate": 4,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-08-15T10:42:15.936174Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-15T11:01:21.417037Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-15T11:30:47.577604Z",
      "immediate": 4,
      "short": 12,
      "extended": 21
    },
    {
      "timestamp": "2026-08-15T11:51:35.254062Z",
      "immediate": 4,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-08-15T12:28:58.680528Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-15T13:09:58.751677Z",
      "immediate": 3,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-15T13:45:20.471550Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-15T14:10:06.299924Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-15T14:41:39.648403Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-15T15:01:26.838112Z",
      "immediate": 24,
      "short": 26,
      "extended": 25
    },
    {
      "timestamp": "2026-08-15T15:32:31.247233Z",
      "immediate": 21,
      "short": 23,
      "extended": 22
    },
    {
      "timestamp": "2026-08-15T15:53:44.221514Z",
      "immediate": 19,
      "short": 21,
      "extended": 20
    },
    {
      "timestamp": "2026-08-15T16:24:22.795703Z",
      "immediate": 16,
      "short": 18,
      "extended": 18
    },
    {
      "timestamp": "2026-08-15T16:54:58.602951Z",
      "immediate": 14,
      "short": 16,
      "extended": 15
    },
    {
      "timestamp": "2026-08-15T17:29:49.108231Z",
      "immediate": 30,
      "short": 32,
      "extended": 29
    },
    {
      "timestamp": "2026-08-15T17:51:52.909810Z",
      "immediate": 27,
      "short": 30,
      "extended": 28
    },
    {
      "timestamp": "2026-08-15T18:24:48.799466Z",
      "immediate": 34,
      "short": 34,
      "extended": 34
    },
    {
      "timestamp": "2026-08-15T18:59:28.218880Z",
      "immediate": 34,
      "short": 33,
      "extended": 28
    },
    {
      "timestamp": "2026-08-15T19:29:27.239361Z",
      "immediate": 19,
      "short": 24,
      "extended": 25
    },
    {
      "timestamp": "2026-08-15T19:50:41.251245Z",
      "immediate": 18,
      "short": 22,
      "extended": 23
    },
    {
      "timestamp": "2026-08-15T20:13:55.386889Z",
      "immediate": 16,
      "short": 20,
      "extended": 22
    },
    {
      "timestamp": "2026-08-15T20:44:17.268662Z",
      "immediate": 15,
      "short": 22,
      "extended": 27
    },
    {
      "timestamp": "2026-08-15T21:09:35.470493Z",
      "immediate": 14,
      "short": 20,
      "extended": 24
    },
    {
      "timestamp": "2026-08-15T21:36:26.101682Z",
      "immediate": 12,
      "short": 18,
      "extended": 21
    },
    {
      "timestamp": "2026-08-15T21:57:44.749990Z",
      "immediate": 11,
      "short": 17,
      "extended": 22
    },
    {
      "timestamp": "2026-08-15T22:32:44.233717Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-15T22:55:14.563704Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-08-15T23:28:38.797764Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-15T23:50:45.272072Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-16T00:50:37.497561Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-16T02:18:19.830894Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-16T03:24:34.022977Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-16T04:10:45.403734Z",
      "immediate": 34,
      "short": 34,
      "extended": 33
    },
    {
      "timestamp": "2026-08-16T04:52:28.706303Z",
      "immediate": 30,
      "short": 31,
      "extended": 28
    },
    {
      "timestamp": "2026-08-16T05:25:48.336530Z",
      "immediate": 26,
      "short": 27,
      "extended": 24
    },
    {
      "timestamp": "2026-08-16T05:57:22.984528Z",
      "immediate": 22,
      "short": 24,
      "extended": 21
    },
    {
      "timestamp": "2026-08-16T06:54:32.434779Z",
      "immediate": 17,
      "short": 18,
      "extended": 17
    },
    {
      "timestamp": "2026-08-16T07:39:42.221376Z",
      "immediate": 16,
      "short": 23,
      "extended": 27
    },
    {
      "timestamp": "2026-08-16T08:02:08.466093Z",
      "immediate": 15,
      "short": 21,
      "extended": 25
    },
    {
      "timestamp": "2026-08-16T08:44:18.671921Z",
      "immediate": 12,
      "short": 17,
      "extended": 20
    },
    {
      "timestamp": "2026-08-16T09:14:54.052834Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-16T09:48:14.696957Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-16T10:10:31.685635Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-16T10:42:50.644496Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-16T11:02:26.721010Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-16T11:31:09.285286Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-16T11:53:28.463158Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-16T12:37:36.752277Z",
      "immediate": 4,
      "short": 14,
      "extended": 24
    },
    {
      "timestamp": "2026-08-16T13:19:42.981235Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-16T13:50:23.450906Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-16T14:15:30.146837Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-16T14:44:59.473872Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-08-16T15:09:36.779509Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-16T15:36:18.751585Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-16T15:57:54.852387Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-16T16:36:41.267593Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-16T17:01:29.130901Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-16T17:30:15.356226Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-08-16T17:52:05.463322Z",
      "immediate": 4,
      "short": 14,
      "extended": 24
    },
    {
      "timestamp": "2026-08-16T18:22:44.234212Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-16T18:56:31.673258Z",
      "immediate": 34,
      "short": 34,
      "extended": 26
    },
    {
      "timestamp": "2026-08-16T19:28:58.478067Z",
      "immediate": 32,
      "short": 30,
      "extended": 23
    },
    {
      "timestamp": "2026-08-16T19:49:10.379761Z",
      "immediate": 30,
      "short": 28,
      "extended": 21
    },
    {
      "timestamp": "2026-08-16T20:08:49.148743Z",
      "immediate": 28,
      "short": 27,
      "extended": 23
    },
    {
      "timestamp": "2026-08-16T20:38:43.834784Z",
      "immediate": 26,
      "short": 30,
      "extended": 29
    },
    {
      "timestamp": "2026-08-16T20:59:37.928058Z",
      "immediate": 24,
      "short": 28,
      "extended": 26
    },
    {
      "timestamp": "2026-08-16T21:30:24.823323Z",
      "immediate": 21,
      "short": 24,
      "extended": 23
    },
    {
      "timestamp": "2026-08-16T21:51:22.376744Z",
      "immediate": 12,
      "short": 17,
      "extended": 20
    },
    {
      "timestamp": "2026-08-16T22:15:25.853432Z",
      "immediate": 11,
      "short": 15,
      "extended": 18
    },
    {
      "timestamp": "2026-08-16T22:43:31.841848Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-16T23:01:26.533549Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-16T23:30:23.892692Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-16T23:52:22.098456Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-17T01:02:59.442242Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-08-17T02:33:52.353092Z",
      "immediate": 1,
      "short": 5,
      "extended": 8
    },
    {
      "timestamp": "2026-08-17T03:31:44.312719Z",
      "immediate": 20,
      "short": 27,
      "extended": 27
    },
    {
      "timestamp": "2026-08-17T04:23:42.426115Z",
      "immediate": 16,
      "short": 21,
      "extended": 22
    },
    {
      "timestamp": "2026-08-17T05:08:41.571955Z",
      "immediate": 6,
      "short": 17,
      "extended": 21
    },
    {
      "timestamp": "2026-08-17T05:51:42.305498Z",
      "immediate": 5,
      "short": 14,
      "extended": 18
    },
    {
      "timestamp": "2026-08-17T06:42:31.945767Z",
      "immediate": 4,
      "short": 11,
      "extended": 14
    },
    {
      "timestamp": "2026-08-17T07:40:40.033918Z",
      "immediate": 20,
      "short": 24,
      "extended": 25
    },
    {
      "timestamp": "2026-08-17T08:25:53.098974Z",
      "immediate": 16,
      "short": 19,
      "extended": 21
    },
    {
      "timestamp": "2026-08-17T09:21:44.130434Z",
      "immediate": 12,
      "short": 15,
      "extended": 16
    },
    {
      "timestamp": "2026-08-17T10:04:52.483400Z",
      "immediate": 11,
      "short": 16,
      "extended": 19
    },
    {
      "timestamp": "2026-08-17T10:48:53.125109Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-17T11:14:18.797492Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-08-17T11:46:44.981414Z",
      "immediate": 1,
      "short": 3,
      "extended": 5
    },
    {
      "timestamp": "2026-08-17T12:16:39.735760Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-08-17T13:12:51.602099Z",
      "immediate": 2,
      "short": 5,
      "extended": 9
    },
    {
      "timestamp": "2026-08-17T13:55:47.725480Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-17T14:37:52.135882Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-17T15:02:22.687892Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-17T15:36:15.141868Z",
      "immediate": 3,
      "short": 9,
      "extended": 16
    },
    {
      "timestamp": "2026-08-17T16:00:08.035167Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-17T16:39:44.575477Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-17T17:05:32.103742Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-17T17:45:49.107447Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-17T18:18:47.176895Z",
      "immediate": 5,
      "short": 17,
      "extended": 27
    },
    {
      "timestamp": "2026-08-17T19:04:48.151805Z",
      "immediate": 5,
      "short": 17,
      "extended": 28
    },
    {
      "timestamp": "2026-08-17T19:43:06.945135Z",
      "immediate": 4,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-08-17T20:03:48.112506Z",
      "immediate": 5,
      "short": 17,
      "extended": 27
    },
    {
      "timestamp": "2026-08-17T20:44:40.172211Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-17T21:14:35.560573Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-08-17T21:46:34.270542Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-08-17T22:11:44.956056Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-17T22:44:33.799369Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-17T23:11:17.745760Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-17T23:40:19.773877Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-08-17T23:59:54.135063Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-18T01:46:43.405106Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-18T02:45:31.951769Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-18T03:34:26.768229Z",
      "immediate": 3,
      "short": 9,
      "extended": 16
    },
    {
      "timestamp": "2026-08-18T04:20:54.923167Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-18T05:01:24.902817Z",
      "immediate": 2,
      "short": 6,
      "extended": 10
    },
    {
      "timestamp": "2026-08-18T05:39:49.406258Z",
      "immediate": 16,
      "short": 21,
      "extended": 23
    },
    {
      "timestamp": "2026-08-18T06:04:26.615789Z",
      "immediate": 14,
      "short": 18,
      "extended": 20
    },
    {
      "timestamp": "2026-08-18T07:05:01.188347Z",
      "immediate": 11,
      "short": 14,
      "extended": 16
    },
    {
      "timestamp": "2026-08-18T07:54:50.375757Z",
      "immediate": 9,
      "short": 11,
      "extended": 13
    },
    {
      "timestamp": "2026-08-18T08:49:24.945394Z",
      "immediate": 7,
      "short": 9,
      "extended": 10
    },
    {
      "timestamp": "2026-08-18T09:21:06.400983Z",
      "immediate": 1,
      "short": 4,
      "extended": 6
    },
    {
      "timestamp": "2026-08-18T09:56:40.224449Z",
      "immediate": 22,
      "short": 23,
      "extended": 20
    },
    {
      "timestamp": "2026-08-18T10:39:30.612910Z",
      "immediate": 18,
      "short": 19,
      "extended": 17
    },
    {
      "timestamp": "2026-08-18T11:03:50.946105Z",
      "immediate": 16,
      "short": 17,
      "extended": 16
    },
    {
      "timestamp": "2026-08-18T11:36:25.070333Z",
      "immediate": 15,
      "short": 18,
      "extended": 18
    },
    {
      "timestamp": "2026-08-18T12:02:05.489418Z",
      "immediate": 15,
      "short": 20,
      "extended": 24
    },
    {
      "timestamp": "2026-08-18T13:04:27.836565Z",
      "immediate": 4,
      "short": 14,
      "extended": 22
    },
    {
      "timestamp": "2026-08-18T13:57:31.170998Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-18T14:44:38.373979Z",
      "immediate": 3,
      "short": 9,
      "extended": 14
    },
    {
      "timestamp": "2026-08-18T15:19:38.014997Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-08-18T15:54:41.179284Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-08-18T16:42:30.748473Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-18T17:12:11.907912Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-18T17:46:59.126654Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-08-18T18:18:15.671934Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-18T19:04:18.662643Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-08-18T19:41:43.720039Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-18T20:00:38.367297Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-18T20:36:12.009287Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-18T21:00:58.761946Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-18T21:34:08.553052Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-18T21:58:55.762050Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-18T22:35:02.451480Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-18T23:01:24.062305Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-18T23:32:53.088487Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-18T23:55:19.915620Z",
      "immediate": 5,
      "short": 17,
      "extended": 28
    },
    {
      "timestamp": "2026-08-19T01:47:46.058360Z",
      "immediate": 3,
      "short": 11,
      "extended": 17
    },
    {
      "timestamp": "2026-08-19T02:47:46.338644Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-19T03:36:09.429358Z",
      "immediate": 2,
      "short": 6,
      "extended": 11
    },
    {
      "timestamp": "2026-08-19T04:22:28.275896Z",
      "immediate": 2,
      "short": 5,
      "extended": 9
    },
    {
      "timestamp": "2026-08-19T05:02:10.973121Z",
      "immediate": 5,
      "short": 17,
      "extended": 27
    },
    {
      "timestamp": "2026-08-19T05:43:10.234618Z",
      "immediate": 5,
      "short": 18,
      "extended": 29
    },
    {
      "timestamp": "2026-08-19T06:18:05.942692Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-19T07:12:39.298148Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-19T07:56:26.939990Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-19T08:49:44.139909Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-08-19T09:23:20.822099Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-19T09:58:41.780011Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-19T10:39:23.833827Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-19T11:03:16.583847Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-19T11:36:09.868332Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-19T12:01:28.040949Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-19T13:05:44.975435Z",
      "immediate": 2,
      "short": 8,
      "extended": 14
    },
    {
      "timestamp": "2026-08-19T13:57:45.438538Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-19T14:45:05.762277Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-19T15:19:10.050353Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-19T15:54:18.546602Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-19T16:41:20.449649Z",
      "immediate": 21,
      "short": 25,
      "extended": 26
    },
    {
      "timestamp": "2026-08-19T17:09:39.576734Z",
      "immediate": 18,
      "short": 22,
      "extended": 23
    },
    {
      "timestamp": "2026-08-19T17:42:18.945460Z",
      "immediate": 16,
      "short": 19,
      "extended": 20
    },
    {
      "timestamp": "2026-08-19T18:02:57.870821Z",
      "immediate": 14,
      "short": 17,
      "extended": 18
    },
    {
      "timestamp": "2026-08-19T18:51:16.071358Z",
      "immediate": 11,
      "short": 14,
      "extended": 14
    },
    {
      "timestamp": "2026-08-19T19:20:10.001471Z",
      "immediate": 13,
      "short": 21,
      "extended": 27
    },
    {
      "timestamp": "2026-08-19T19:47:46.283739Z",
      "immediate": 4,
      "short": 14,
      "extended": 22
    },
    {
      "timestamp": "2026-08-19T20:12:36.667198Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-19T20:48:46.669819Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-19T21:14:41.805894Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-19T21:46:31.767367Z",
      "immediate": 24,
      "short": 29,
      "extended": 32
    },
    {
      "timestamp": "2026-08-19T22:12:23.019683Z",
      "immediate": 21,
      "short": 26,
      "extended": 28
    },
    {
      "timestamp": "2026-08-19T22:44:44.526629Z",
      "immediate": 18,
      "short": 24,
      "extended": 26
    },
    {
      "timestamp": "2026-08-19T23:11:46.668467Z",
      "immediate": 17,
      "short": 22,
      "extended": 25
    },
    {
      "timestamp": "2026-08-19T23:41:13.116236Z",
      "immediate": 15,
      "short": 21,
      "extended": 25
    },
    {
      "timestamp": "2026-08-20T00:01:50.354953Z",
      "immediate": 14,
      "short": 19,
      "extended": 23
    },
    {
      "timestamp": "2026-08-20T01:48:19.110955Z",
      "immediate": 8,
      "short": 12,
      "extended": 14
    },
    {
      "timestamp": "2026-08-20T02:45:53.161456Z",
      "immediate": 4,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-08-20T03:36:51.301470Z",
      "immediate": 3,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-20T04:22:14.082789Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-08-20T05:04:07.322029Z",
      "immediate": 3,
      "short": 9,
      "extended": 16
    },
    {
      "timestamp": "2026-08-20T05:47:20.472139Z",
      "immediate": 5,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-08-20T06:21:56.660904Z",
      "immediate": 26,
      "short": 28,
      "extended": 27
    },
    {
      "timestamp": "2026-08-20T07:23:38.682401Z",
      "immediate": 19,
      "short": 22,
      "extended": 21
    },
    {
      "timestamp": "2026-08-20T08:04:57.457208Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-20T08:56:48.926454Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-20T09:45:06.663941Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-08-20T10:17:07.534504Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-20T10:54:03.386806Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-20T11:36:48.451241Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-20T12:03:23.720582Z",
      "immediate": 3,
      "short": 8,
      "extended": 14
    },
    {
      "timestamp": "2026-08-20T13:08:49.705063Z",
      "immediate": 2,
      "short": 6,
      "extended": 10
    },
    {
      "timestamp": "2026-08-20T14:00:47.558755Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-08-20T14:49:32.679368Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-20T15:23:56.515996Z",
      "immediate": 4,
      "short": 14,
      "extended": 24
    },
    {
      "timestamp": "2026-08-20T16:02:49.651983Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-20T16:48:10.380672Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-20T17:17:22.629521Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-20T17:53:10.952455Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-20T18:36:20.262985Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-20T19:19:08.676192Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-08-20T19:52:51.695397Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-20T20:25:48.481879Z",
      "immediate": 2,
      "short": 8,
      "extended": 14
    },
    {
      "timestamp": "2026-08-20T20:59:33.519264Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-08-20T21:37:04.306022Z",
      "immediate": 4,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-08-20T22:02:16.103614Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-20T22:40:44.810977Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-20T23:04:38.376339Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-20T23:41:22.399990Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-08-21T00:02:36.678072Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-21T01:54:34.679683Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-21T03:12:06.376879Z",
      "immediate": 3,
      "short": 8,
      "extended": 14
    },
    {
      "timestamp": "2026-08-21T04:04:48.205634Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-21T04:55:08.877512Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-21T05:41:17.651686Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-21T06:18:19.350081Z",
      "immediate": 4,
      "short": 14,
      "extended": 22
    },
    {
      "timestamp": "2026-08-21T07:13:56.282448Z",
      "immediate": 5,
      "short": 16,
      "extended": 25
    },
    {
      "timestamp": "2026-08-21T08:03:11.359944Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-21T08:54:36.523558Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-21T09:48:02.397491Z",
      "immediate": 3,
      "short": 9,
      "extended": 14
    },
    {
      "timestamp": "2026-08-21T10:17:51.265949Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-21T10:54:08.443525Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-08-21T11:35:12.012754Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-21T12:03:20.487287Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-21T13:07:47.878229Z",
      "immediate": 4,
      "short": 14,
      "extended": 22
    },
    {
      "timestamp": "2026-08-21T13:59:16.087400Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-21T14:47:35.042655Z",
      "immediate": 3,
      "short": 9,
      "extended": 14
    },
    {
      "timestamp": "2026-08-21T15:21:18.253051Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-08-21T15:57:34.722683Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-21T16:45:33.455835Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-21T17:17:56.012432Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-21T17:52:33.139232Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-21T18:32:44.585287Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-21T19:09:55.652255Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-21T19:38:45.835959Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-21T19:58:15.900495Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-21T20:35:11.522452Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-21T21:01:46.133338Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-21T21:35:45.821460Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-21T22:00:53.634736Z",
      "immediate": 2,
      "short": 8,
      "extended": 14
    },
    {
      "timestamp": "2026-08-21T22:36:13.391777Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-21T23:00:56.615128Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-21T23:34:27.706550Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-22T00:00:29.032983Z",
      "immediate": 3,
      "short": 11,
      "extended": 17
    },
    {
      "timestamp": "2026-08-22T01:46:39.297794Z",
      "immediate": 2,
      "short": 6,
      "extended": 11
    },
    {
      "timestamp": "2026-08-22T02:44:31.388320Z",
      "immediate": 3,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-22T03:31:53.295437Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-22T04:16:40.760734Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-22T04:56:08.057371Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-22T05:36:37.152095Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-22T06:01:55.581564Z",
      "immediate": 3,
      "short": 9,
      "extended": 14
    },
    {
      "timestamp": "2026-08-22T06:56:28.313274Z",
      "immediate": 2,
      "short": 7,
      "extended": 11
    },
    {
      "timestamp": "2026-08-22T07:39:25.590566Z",
      "immediate": 2,
      "short": 5,
      "extended": 9
    },
    {
      "timestamp": "2026-08-22T08:01:57.789992Z",
      "immediate": 1,
      "short": 5,
      "extended": 8
    },
    {
      "timestamp": "2026-08-22T08:43:17.201170Z",
      "immediate": 13,
      "short": 18,
      "extended": 21
    },
    {
      "timestamp": "2026-08-22T09:12:48.097842Z",
      "immediate": 12,
      "short": 16,
      "extended": 18
    },
    {
      "timestamp": "2026-08-22T09:46:14.376984Z",
      "immediate": 10,
      "short": 14,
      "extended": 16
    },
    {
      "timestamp": "2026-08-22T10:10:33.358111Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-22T10:43:21.575837Z",
      "immediate": 3,
      "short": 9,
      "extended": 14
    },
    {
      "timestamp": "2026-08-22T11:02:46.018780Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-22T11:32:22.036077Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-08-22T11:54:21.711118Z",
      "immediate": 2,
      "short": 6,
      "extended": 10
    },
    {
      "timestamp": "2026-08-22T12:55:55.144126Z",
      "immediate": 4,
      "short": 14,
      "extended": 24
    },
    {
      "timestamp": "2026-08-22T13:39:26.758394Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-22T13:59:42.253828Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-22T14:32:34.384108Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-22T14:55:33.789342Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-22T15:31:20.120932Z",
      "immediate": 3,
      "short": 9,
      "extended": 14
    },
    {
      "timestamp": "2026-08-22T15:53:41.618422Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-22T16:24:09.156279Z",
      "immediate": 2,
      "short": 7,
      "extended": 11
    },
    {
      "timestamp": "2026-08-22T16:54:50.127726Z",
      "immediate": 2,
      "short": 6,
      "extended": 10
    },
    {
      "timestamp": "2026-08-22T17:29:53.630680Z",
      "immediate": 21,
      "short": 24,
      "extended": 23
    },
    {
      "timestamp": "2026-08-22T17:53:22.514363Z",
      "immediate": 19,
      "short": 23,
      "extended": 23
    },
    {
      "timestamp": "2026-08-22T18:43:24.726801Z",
      "immediate": 15,
      "short": 18,
      "extended": 19
    },
    {
      "timestamp": "2026-08-22T19:10:06.059609Z",
      "immediate": 15,
      "short": 22,
      "extended": 26
    },
    {
      "timestamp": "2026-08-22T19:37:41.160557Z",
      "immediate": 14,
      "short": 22,
      "extended": 28
    },
    {
      "timestamp": "2026-08-22T19:57:04.355753Z",
      "immediate": 13,
      "short": 21,
      "extended": 26
    },
    {
      "timestamp": "2026-08-22T20:34:51.311292Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-22T21:00:30.820560Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-22T21:32:02.598855Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-22T21:53:52.415708Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-08-22T22:32:53.481288Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-08-22T22:55:21.781696Z",
      "immediate": 4,
      "short": 14,
      "extended": 24
    },
    {
      "timestamp": "2026-08-22T23:30:20.895256Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-22T23:52:32.212560Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-23T01:08:39.014092Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-23T02:38:06.524290Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-23T03:36:29.200885Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-23T04:23:26.791455Z",
      "immediate": 4,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-08-23T05:02:30.573963Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-23T05:39:58.924348Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-23T06:03:48.690868Z",
      "immediate": 3,
      "short": 11,
      "extended": 17
    },
    {
      "timestamp": "2026-08-23T06:57:58.199001Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-23T07:41:31.553323Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-23T08:03:58.554484Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-23T08:46:08.990046Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-08-23T09:16:04.772563Z",
      "immediate": 2,
      "short": 6,
      "extended": 11
    },
    {
      "timestamp": "2026-08-23T09:48:42.500380Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-23T10:11:27.622463Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-23T10:43:52.875885Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-23T11:10:10.451918Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-23T11:37:41.699174Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-23T11:58:03.977838Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-23T12:57:23.676909Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-23T13:39:29.339422Z",
      "immediate": 4,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-08-23T14:02:04.790273Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-23T14:35:29.053925Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-08-23T15:01:04.178125Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-23T15:33:11.053209Z",
      "immediate": 3,
      "short": 9,
      "extended": 14
    },
    {
      "timestamp": "2026-08-23T15:54:30.728342Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-08-23T16:37:04.533971Z",
      "immediate": 3,
      "short": 9,
      "extended": 16
    },
    {
      "timestamp": "2026-08-23T17:02:04.897426Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-23T17:31:44.303009Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-23T17:53:33.776468Z",
      "immediate": 2,
      "short": 8,
      "extended": 14
    },
    {
      "timestamp": "2026-08-23T18:28:40.608797Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-23T19:00:22.701106Z",
      "immediate": 3,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-23T19:30:48.260699Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-23T19:50:51.595419Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-23T20:15:23.151694Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-08-23T20:45:22.715021Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-23T21:10:25.099293Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-23T21:37:36.557759Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-23T21:58:41.055010Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-08-23T22:32:54.671858Z",
      "immediate": 2,
      "short": 6,
      "extended": 10
    },
    {
      "timestamp": "2026-08-23T22:55:32.962508Z",
      "immediate": 2,
      "short": 5,
      "extended": 9
    },
    {
      "timestamp": "2026-08-23T23:30:42.299917Z",
      "immediate": 3,
      "short": 8,
      "extended": 14
    },
    {
      "timestamp": "2026-08-23T23:52:46.753223Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-24T01:08:57.257979Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-24T02:38:29.811922Z",
      "immediate": 2,
      "short": 7,
      "extended": 11
    },
    {
      "timestamp": "2026-08-24T03:39:48.494604Z",
      "immediate": 1,
      "short": 5,
      "extended": 8
    },
    {
      "timestamp": "2026-08-24T04:30:23.573660Z",
      "immediate": 1,
      "short": 4,
      "extended": 7
    },
    {
      "timestamp": "2026-08-24T05:22:50.347972Z",
      "immediate": 18,
      "short": 25,
      "extended": 29
    },
    {
      "timestamp": "2026-08-24T06:03:44.380937Z",
      "immediate": 15,
      "short": 21,
      "extended": 24
    },
    {
      "timestamp": "2026-08-24T07:17:14.999402Z",
      "immediate": 11,
      "short": 15,
      "extended": 18
    },
    {
      "timestamp": "2026-08-24T08:09:12.015691Z",
      "immediate": 4,
      "short": 14,
      "extended": 24
    },
    {
      "timestamp": "2026-08-24T09:06:14.431815Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-24T10:04:50.872158Z",
      "immediate": 3,
      "short": 8,
      "extended": 14
    },
    {
      "timestamp": "2026-08-24T10:54:29.036577Z",
      "immediate": 2,
      "short": 7,
      "extended": 11
    },
    {
      "timestamp": "2026-08-24T11:37:32.946901Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-08-24T12:02:42.894335Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-24T13:10:30.433580Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-08-24T14:04:46.162444Z",
      "immediate": 2,
      "short": 7,
      "extended": 11
    },
    {
      "timestamp": "2026-08-24T15:01:29.944201Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-24T15:51:52.310268Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-24T16:32:08.672269Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-24T17:09:05.960913Z",
      "immediate": 5,
      "short": 18,
      "extended": 29
    },
    {
      "timestamp": "2026-08-24T17:47:39.297797Z",
      "immediate": 5,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-08-24T18:21:01.465473Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-24T19:09:32.732727Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-08-24T19:45:51.781908Z",
      "immediate": 3,
      "short": 9,
      "extended": 14
    },
    {
      "timestamp": "2026-08-24T20:16:01.824265Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-24T20:54:20.305685Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-24T21:38:44.758925Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-24T22:02:46.289535Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-08-24T22:40:06.384034Z",
      "immediate": 3,
      "short": 9,
      "extended": 16
    },
    {
      "timestamp": "2026-08-24T23:03:17.438757Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-08-24T23:31:53.966506Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-08-24T23:54:37.966787Z",
      "immediate": 4,
      "short": 14,
      "extended": 22
    },
    {
      "timestamp": "2026-08-25T01:46:43.698458Z",
      "immediate": 16,
      "short": 20,
      "extended": 22
    },
    {
      "timestamp": "2026-08-25T02:48:54.738022Z",
      "immediate": 29,
      "short": 31,
      "extended": 30
    },
    {
      "timestamp": "2026-08-25T03:38:24.151395Z",
      "immediate": 18,
      "short": 22,
      "extended": 24
    },
    {
      "timestamp": "2026-08-25T04:24:24.727329Z",
      "immediate": 14,
      "short": 18,
      "extended": 20
    },
    {
      "timestamp": "2026-08-25T05:08:29.682820Z",
      "immediate": 12,
      "short": 15,
      "extended": 16
    },
    {
      "timestamp": "2026-08-25T05:48:50.487311Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-25T06:22:47.524522Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-25T07:25:30.648423Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-25T08:20:45.447141Z",
      "immediate": 4,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-08-25T09:07:24.941881Z",
      "immediate": 4,
      "short": 12,
      "extended": 19
    },
    {
      "timestamp": "2026-08-25T09:52:25.221295Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-08-25T10:28:43.731922Z",
      "immediate": 2,
      "short": 8,
      "extended": 14
    },
    {
      "timestamp": "2026-08-25T11:02:47.384097Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-08-25T11:39:03.814451Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-08-25T12:04:20.907998Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-25T13:12:26.124618Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-25T14:08:03.313385Z",
      "immediate": 2,
      "short": 6,
      "extended": 10
    },
    {
      "timestamp": "2026-08-25T15:06:30.756244Z",
      "immediate": 1,
      "short": 5,
      "extended": 8
    },
    {
      "timestamp": "2026-08-25T16:01:18.459704Z",
      "immediate": 1,
      "short": 4,
      "extended": 6
    },
    {
      "timestamp": "2026-08-25T16:51:47.123821Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-25T17:26:43.874520Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-25T18:01:18.930274Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-25T18:53:52.950244Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-25T19:32:30.621269Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-25T19:59:55.259205Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-25T20:40:16.775931Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-25T21:05:23.230370Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-25T21:45:02.956818Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-25T22:13:31.447902Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-25T22:49:27.137669Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-25T23:15:45.548919Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-25T23:45:39.329841Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-26T00:31:17.582860Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-26T02:12:27.707751Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-26T03:28:44.828889Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-26T04:19:58.698487Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-26T05:02:50.162499Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-26T05:46:51.532292Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-08-26T06:25:07.214221Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-26T07:29:27.783070Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-08-26T08:21:46.930748Z",
      "immediate": 2,
      "short": 6,
      "extended": 10
    },
    {
      "timestamp": "2026-08-26T09:10:16.291431Z",
      "immediate": 1,
      "short": 5,
      "extended": 8
    },
    {
      "timestamp": "2026-08-26T09:59:33.721652Z",
      "immediate": 1,
      "short": 4,
      "extended": 7
    },
    {
      "timestamp": "2026-08-26T10:46:57.922141Z",
      "immediate": 1,
      "short": 2,
      "extended": 4
    },
    {
      "timestamp": "2026-08-26T11:17:44.598934Z",
      "immediate": 4,
      "short": 12,
      "extended": 21
    },
    {
      "timestamp": "2026-08-26T11:53:23.064185Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-08-26T12:49:11.312906Z",
      "immediate": 2,
      "short": 8,
      "extended": 14
    },
    {
      "timestamp": "2026-08-26T13:44:21.092194Z",
      "immediate": 2,
      "short": 6,
      "extended": 11
    },
    {
      "timestamp": "2026-08-26T14:30:36.466395Z",
      "immediate": 2,
      "short": 5,
      "extended": 9
    },
    {
      "timestamp": "2026-08-26T16:04:44.140510Z",
      "immediate": 0,
      "short": 1,
      "extended": 2
    },
    {
      "timestamp": "2026-08-26T17:00:32.976418Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-26T19:15:41.006790Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-26T22:22:30.940864Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-27T03:26:41.413913Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-27T14:35:03.086522Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-28T00:01:27.015664Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-28T11:17:16.439903Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-28T21:27:44.454795Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-29T03:20:35.882993Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-29T10:17:01.570458Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-29T15:09:41.357052Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-29T18:32:19.564098Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-29T21:11:19.177230Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-29T23:23:29.430763Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-30T01:27:22.622587Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-30T07:19:15.933084Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-30T13:02:45.147207Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-30T17:25:33.413106Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-30T20:00:52.269246Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-30T22:42:17.664241Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-31T00:54:38.813439Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-31T06:57:34.629977Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-31T15:02:11.345628Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-08-31T20:48:29.052774Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-01T00:10:29.472298Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-01T05:13:50.142291Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-01T10:13:00.373550Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-01T14:57:31.933420Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-01T18:24:07.481131Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-01T21:13:50.253620Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-01T23:23:17.698901Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-02T01:13:47.572099Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-02T05:55:12.067418Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-02T11:10:16.497231Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-02T15:07:59.917836Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-02T18:44:16.366286Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-02T21:22:23.403258Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-02T23:29:33.179343Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-03T01:25:17.362058Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-03T06:26:30.952840Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-03T11:40:26.001574Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-03T15:13:19.771782Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-03T18:43:56.684749Z",
      "immediate": 3,
      "short": 9,
      "extended": 14
    },
    {
      "timestamp": "2026-09-03T21:27:47.778679Z",
      "immediate": 1,
      "short": 4,
      "extended": 7
    },
    {
      "timestamp": "2026-09-03T23:30:24.630398Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-04T01:19:22.741060Z",
      "immediate": 25,
      "short": 29,
      "extended": 28
    },
    {
      "timestamp": "2026-09-04T06:07:50.850661Z",
      "immediate": 1,
      "short": 4,
      "extended": 6
    },
    {
      "timestamp": "2026-09-04T11:18:27.321064Z",
      "immediate": 31,
      "short": 32,
      "extended": 25
    },
    {
      "timestamp": "2026-09-04T15:01:55.906860Z",
      "immediate": 7,
      "short": 9,
      "extended": 8
    },
    {
      "timestamp": "2026-09-04T18:20:31.617903Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-04T20:54:31.177149Z",
      "immediate": 30,
      "short": 33,
      "extended": 31
    },
    {
      "timestamp": "2026-09-04T22:59:28.282086Z",
      "immediate": 17,
      "short": 19,
      "extended": 18
    },
    {
      "timestamp": "2026-09-05T00:51:39.540563Z",
      "immediate": 8,
      "short": 10,
      "extended": 10
    },
    {
      "timestamp": "2026-09-05T05:11:59.264045Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-05T09:08:34.792824Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-05T12:43:31.365571Z",
      "immediate": 23,
      "short": 27,
      "extended": 28
    },
    {
      "timestamp": "2026-09-05T15:41:08.664928Z",
      "immediate": 10,
      "short": 12,
      "extended": 13
    },
    {
      "timestamp": "2026-09-05T17:42:06.716565Z",
      "immediate": 24,
      "short": 29,
      "extended": 31
    },
    {
      "timestamp": "2026-09-05T19:34:43.250317Z",
      "immediate": 34,
      "short": 34,
      "extended": 33
    },
    {
      "timestamp": "2026-09-05T21:42:50.765613Z",
      "immediate": 15,
      "short": 22,
      "extended": 24
    },
    {
      "timestamp": "2026-09-05T23:23:31.378724Z",
      "immediate": 6,
      "short": 18,
      "extended": 29
    },
    {
      "timestamp": "2026-09-06T01:18:17.344048Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-09-06T06:06:17.171961Z",
      "immediate": 5,
      "short": 17,
      "extended": 28
    },
    {
      "timestamp": "2026-09-06T10:57:50.724864Z",
      "immediate": 1,
      "short": 4,
      "extended": 7
    },
    {
      "timestamp": "2026-09-06T14:07:27.111943Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-06T17:03:32.223669Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-06T19:08:01.561153Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-06T21:21:53.873364Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-06T22:58:05.080835Z",
      "immediate": 16,
      "short": 24,
      "extended": 29
    },
    {
      "timestamp": "2026-09-07T00:53:07.387729Z",
      "immediate": 5,
      "short": 17,
      "extended": 28
    },
    {
      "timestamp": "2026-09-07T05:43:59.317393Z",
      "immediate": 1,
      "short": 4,
      "extended": 8
    },
    {
      "timestamp": "2026-09-07T10:50:59.029252Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-07T16:14:32.329409Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-07T20:02:17.848825Z",
      "immediate": 5,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-09-07T22:47:59.186221Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-09-08T00:46:24.396305Z",
      "immediate": 5,
      "short": 17,
      "extended": 28
    },
    {
      "timestamp": "2026-09-08T05:24:34.504591Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-09-08T10:03:24.173922Z",
      "immediate": 1,
      "short": 3,
      "extended": 5
    },
    {
      "timestamp": "2026-09-08T14:30:29.956021Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-08T18:03:30.545098Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-09-08T21:10:42.292093Z",
      "immediate": 1,
      "short": 2,
      "extended": 3
    },
    {
      "timestamp": "2026-09-08T23:25:37.151752Z",
      "immediate": 16,
      "short": 25,
      "extended": 30
    },
    {
      "timestamp": "2026-09-09T01:28:30.221159Z",
      "immediate": 9,
      "short": 14,
      "extended": 18
    },
    {
      "timestamp": "2026-09-09T06:37:35.765779Z",
      "immediate": 5,
      "short": 16,
      "extended": 27
    },
    {
      "timestamp": "2026-09-09T11:53:41.496033Z",
      "immediate": 1,
      "short": 3,
      "extended": 5
    },
    {
      "timestamp": "2026-09-09T16:01:26.329965Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-09-09T19:15:21.731182Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-09-09T21:47:40.219469Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-09-09T23:35:49.607850Z",
      "immediate": 1,
      "short": 5,
      "extended": 8
    },
    {
      "timestamp": "2026-09-10T01:29:14.065365Z",
      "immediate": 6,
      "short": 18,
      "extended": 29
    },
    {
      "timestamp": "2026-09-10T06:36:37.800884Z",
      "immediate": 5,
      "short": 17,
      "extended": 27
    },
    {
      "timestamp": "2026-09-10T11:51:42.760828Z",
      "immediate": 1,
      "short": 4,
      "extended": 6
    },
    {
      "timestamp": "2026-09-10T15:42:57.724170Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-10T18:42:24.360919Z",
      "immediate": 6,
      "short": 18,
      "extended": 29
    },
    {
      "timestamp": "2026-09-10T21:14:30.799151Z",
      "immediate": 3,
      "short": 9,
      "extended": 15
    },
    {
      "timestamp": "2026-09-10T23:16:14.207813Z",
      "immediate": 2,
      "short": 5,
      "extended": 9
    },
    {
      "timestamp": "2026-09-11T01:14:21.163850Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-11T06:09:54.165398Z",
      "immediate": 13,
      "short": 20,
      "extended": 25
    },
    {
      "timestamp": "2026-09-11T11:25:42.342471Z",
      "immediate": 0,
      "short": 1,
      "extended": 2
    },
    {
      "timestamp": "2026-09-11T15:10:39.780402Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-11T18:36:47.027508Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-09-11T21:21:00.818122Z",
      "immediate": 2,
      "short": 6,
      "extended": 10
    },
    {
      "timestamp": "2026-09-11T23:25:39.129706Z",
      "immediate": 1,
      "short": 2,
      "extended": 4
    },
    {
      "timestamp": "2026-09-12T01:29:20.834005Z",
      "immediate": 1,
      "short": 5,
      "extended": 8
    },
    {
      "timestamp": "2026-09-12T06:26:21.525799Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-12T11:12:09.454608Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-09-12T14:12:18.134941Z",
      "immediate": 5,
      "short": 16,
      "extended": 26
    },
    {
      "timestamp": "2026-09-12T17:15:42.670006Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-09-12T19:29:26.956861Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-09-12T21:36:06.967278Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-09-12T23:24:23.699447Z",
      "immediate": 7,
      "short": 19,
      "extended": 23
    },
    {
      "timestamp": "2026-09-13T01:22:46.157677Z",
      "immediate": 4,
      "short": 11,
      "extended": 14
    },
    {
      "timestamp": "2026-09-13T06:32:25.261417Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-09-13T12:16:11.620115Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-13T16:30:09.016062Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-13T18:55:51.402941Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-13T21:24:06.873045Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-13T23:26:37.072191Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-14T01:33:13.225028Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-14T07:03:20.864359Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-14T13:58:31.494118Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-14T19:16:11.819653Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-14T22:36:09.755309Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-15T00:56:15.771103Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-15T06:05:50.313940Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-15T11:44:44.525679Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-15T15:46:45.574392Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-15T19:19:19.806398Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-15T22:21:59.857737Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-16T00:38:53.829568Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-16T05:18:56.152887Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-16T10:06:48.225432Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-16T14:59:20.963112Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-16T18:50:50.189743Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-16T21:49:25.200933Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-16T23:58:07.705317Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-17T04:43:57.362881Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-17T09:42:09.975963Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-17T14:29:08.469239Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-17T18:30:34.497638Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-17T21:41:52.035635Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-17T23:44:28.753265Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-18T01:45:31.634362Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-18T06:46:25.138628Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-18T11:55:57.611262Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-18T16:19:24.148701Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-18T19:05:26.818518Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-18T21:42:11.725338Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-18T23:37:32.701492Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-19T01:38:00.487499Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-19T06:39:52.484642Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-19T11:35:57.578668Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-19T14:49:22.454382Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-19T17:34:26.872448Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-19T19:36:58.703634Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-19T21:47:14.791458Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-19T23:42:23.378346Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-20T01:43:23.910994Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-20T07:05:52.648213Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-20T12:23:07.363756Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-20T16:22:36.569113Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-20T18:57:46.392225Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-20T21:28:22.184535Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-20T23:27:25.948595Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-09-21T01:33:03.944568Z",
      "immediate": 1,
      "short": 4,
      "extended": 6
    },
    {
      "timestamp": "2026-09-21T07:07:41.910324Z",
      "immediate": 5,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-09-21T14:10:05.800797Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-21T19:30:20.273161Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-21T22:48:10.042741Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-22T01:19:20.590210Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-22T06:25:02.648699Z",
      "immediate": 4,
      "short": 13,
      "extended": 22
    },
    {
      "timestamp": "2026-09-22T12:00:34.480031Z",
      "immediate": 1,
      "short": 4,
      "extended": 7
    },
    {
      "timestamp": "2026-09-22T16:51:14.873481Z",
      "immediate": 0,
      "short": 1,
      "extended": 2
    },
    {
      "timestamp": "2026-09-22T19:59:40.380602Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-22T22:54:08.395223Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-23T01:25:39.833045Z",
      "immediate": 4,
      "short": 15,
      "extended": 24
    },
    {
      "timestamp": "2026-09-23T06:36:08.776835Z",
      "immediate": 1,
      "short": 3,
      "extended": 4
    },
    {
      "timestamp": "2026-09-23T12:14:37.134535Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-23T17:18:04.914370Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-23T20:32:48.461507Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-23T23:07:09.259583Z",
      "immediate": 13,
      "short": 17,
      "extended": 19
    },
    {
      "timestamp": "2026-09-24T01:24:55.984930Z",
      "immediate": 7,
      "short": 9,
      "extended": 10
    },
    {
      "timestamp": "2026-09-24T06:41:59.862784Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-24T12:18:57.152013Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-24T17:23:06.430094Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-24T20:38:52.625257Z",
      "immediate": 19,
      "short": 23,
      "extended": 25
    },
    {
      "timestamp": "2026-09-24T23:29:49.116383Z",
      "immediate": 8,
      "short": 11,
      "extended": 12
    },
    {
      "timestamp": "2026-09-25T01:51:53.642878Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-25T07:02:54.373475Z",
      "immediate": 34,
      "short": 34,
      "extended": 34
    },
    {
      "timestamp": "2026-09-25T12:44:56.646675Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-09-25T17:36:41.524896Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-25T20:46:30.274162Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-25T23:40:15.607422Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-26T02:03:06.781706Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-26T07:35:31.559694Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-26T12:28:29.817785Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-26T16:43:11.406493Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-26T19:27:35.340879Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-26T22:10:28.083377Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-27T00:39:54.728831Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-27T05:51:19.267069Z",
      "immediate": 1,
      "short": 5,
      "extended": 8
    },
    {
      "timestamp": "2026-09-27T11:08:42.302489Z",
      "immediate": 18,
      "short": 28,
      "extended": 31
    },
    {
      "timestamp": "2026-09-27T15:40:32.180748Z",
      "immediate": 2,
      "short": 7,
      "extended": 9
    },
    {
      "timestamp": "2026-09-27T19:18:45.373733Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-27T22:24:00.325934Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-09-28T01:03:16.008999Z",
      "immediate": 2,
      "short": 7,
      "extended": 11
    },
    {
      "timestamp": "2026-09-28T06:46:20.369686Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-28T14:37:27.039667Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-28T20:50:19.107708Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-29T00:45:13.757267Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-29T06:19:57.444161Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-29T13:11:00.647186Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-29T18:40:02.056972Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-29T22:39:40.782894Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-30T01:37:27.048268Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-30T07:29:28.908158Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-30T14:12:08.160400Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-30T19:26:25.614410Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-09-30T23:11:03.672311Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-01T02:12:01.097719Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-01T09:02:05.950476Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-01T16:21:47.075992Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-01T21:11:31.097651Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-02T00:50:34.682692Z",
      "immediate": 24,
      "short": 28,
      "extended": 28
    },
    {
      "timestamp": "2026-10-02T06:29:51.377883Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-02T13:05:48.301841Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-10-02T18:25:13.208097Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-02T22:30:48.791819Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-03T01:23:37.790648Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-03T07:03:12.717046Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-03T12:28:53.813976Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-03T16:39:20.267206Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-03T19:28:15.285468Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-03T22:23:53.812127Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-04T01:57:48.733430Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-04T08:20:20.954510Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-04T14:12:54.054111Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-04T18:12:29.723076Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-04T21:36:17.619429Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-05T00:11:10.341799Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-05T05:47:05.291566Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-05T12:48:26.033478Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-06T01:38:07.660586Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-06T08:09:57.433727Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-06T15:14:10.588584Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-06T20:26:05.550211Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-07T00:03:40.424928Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-07T05:50:47.232723Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-07T12:23:44.646440Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-07T19:02:55.037151Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-07T23:34:04.702319Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-08T02:54:08.191593Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-08T10:24:51.832737Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-08T17:34:31.542251Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-08T22:29:17.993604Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-09T02:31:58.339638Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-09T09:36:08.872150Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-09T16:37:12.103982Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-09T21:19:08.964063Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-10T01:02:56.449745Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-10T07:00:24.637316Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-10T13:34:38.144929Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-10T18:02:33.182513Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-10T21:36:28.766582Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-11T00:30:19.930856Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-11T06:23:22.374176Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-11T13:16:47.375813Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-11T18:12:19.863957Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-11T22:03:47.768220Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-12T01:20:01.483809Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-12T07:37:08.674426Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-12T17:01:50.397432Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-12T23:36:17.274730Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-13T03:54:09.899887Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-13T11:40:44.914652Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-13T18:31:56.093485Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-13T23:06:24.581973Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-14T01:55:15.004472Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-14T07:28:47.982592Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-14T13:03:13.255325Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-14T17:58:26.882657Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-14T21:34:39.514268Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-15T00:08:07.967756Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-15T04:39:51.521437Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-15T09:27:49.007134Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-15T14:21:51.089547Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-10-15T18:29:02.994052Z",
      "immediate": 11,
      "short": 18,
      "extended": 22
    },
    {
      "timestamp": "2026-10-15T21:43:07.450544Z",
      "immediate": 34,
      "short": 34,
      "extended": 33
    },
    {
      "timestamp": "2026-10-15T23:55:03.859104Z",
      "immediate": 19,
      "short": 21,
      "extended": 19
    },
    {
      "timestamp": "2026-10-16T04:21:00.183192Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-16T09:09:41.442753Z",
      "immediate": 18,
      "short": 20,
      "extended": 20
    },
    {
      "timestamp": "2026-10-16T13:59:12.884974Z",
      "immediate": 1,
      "short": 2,
      "extended": 4
    },
    {
      "timestamp": "2026-10-16T17:57:39.407021Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-16T20:57:28.811212Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-16T23:28:44.587839Z",
      "immediate": 19,
      "short": 22,
      "extended": 23
    },
    {
      "timestamp": "2026-10-17T01:29:14.650928Z",
      "immediate": 13,
      "short": 19,
      "extended": 21
    },
    {
      "timestamp": "2026-10-17T06:06:05.088200Z",
      "immediate": 0,
      "short": 1,
      "extended": 2
    },
    {
      "timestamp": "2026-10-17T10:45:20.527501Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-17T13:59:10.747837Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-10-17T17:02:26.192964Z",
      "immediate": 1,
      "short": 4,
      "extended": 7
    },
    {
      "timestamp": "2026-10-17T19:18:25.268521Z",
      "immediate": 25,
      "short": 24,
      "extended": 19
    },
    {
      "timestamp": "2026-10-17T21:32:55.004350Z",
      "immediate": 15,
      "short": 19,
      "extended": 21
    },
    {
      "timestamp": "2026-10-17T23:23:11.317979Z",
      "immediate": 1,
      "short": 5,
      "extended": 8
    },
    {
      "timestamp": "2026-10-18T01:23:40.100490Z",
      "immediate": 1,
      "short": 3,
      "extended": 5
    },
    {
      "timestamp": "2026-10-18T06:23:48.011031Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-18T11:34:33.011600Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-18T14:51:13.011033Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-18T17:43:22.841045Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-18T19:42:08.408932Z",
      "immediate": 29,
      "short": 31,
      "extended": 29
    },
    {
      "timestamp": "2026-10-18T21:56:23.371186Z",
      "immediate": 11,
      "short": 14,
      "extended": 15
    },
    {
      "timestamp": "2026-10-19T00:08:16.886753Z",
      "immediate": 6,
      "short": 8,
      "extended": 8
    },
    {
      "timestamp": "2026-10-19T04:41:25.186572Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-10-19T10:20:10.356936Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-19T17:03:55.732973Z",
      "immediate": 34,
      "short": 34,
      "extended": 33
    },
    {
      "timestamp": "2026-10-19T21:29:49.403549Z",
      "immediate": 7,
      "short": 8,
      "extended": 8
    },
    {
      "timestamp": "2026-10-20T00:36:27.106913Z",
      "immediate": 3,
      "short": 10,
      "extended": 17
    },
    {
      "timestamp": "2026-10-20T05:21:47.327106Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-20T10:15:48.751203Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-20T15:13:20.275510Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-20T19:21:46.512795Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-20T22:29:21.486068Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-21T00:51:31.064125Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-21T05:39:07.161997Z",
      "immediate": 8,
      "short": 21,
      "extended": 27
    },
    {
      "timestamp": "2026-10-21T10:36:58.784120Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-10-21T15:38:51.781953Z",
      "immediate": 1,
      "short": 4,
      "extended": 6
    },
    {
      "timestamp": "2026-10-21T19:39:15.768189Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-21T22:46:56.518570Z",
      "immediate": 25,
      "short": 28,
      "extended": 26
    },
    {
      "timestamp": "2026-10-22T01:02:36.245914Z",
      "immediate": 8,
      "short": 11,
      "extended": 13
    },
    {
      "timestamp": "2026-10-22T06:04:45.354088Z",
      "immediate": 34,
      "short": 34,
      "extended": 32
    },
    {
      "timestamp": "2026-10-22T11:53:08.879514Z",
      "immediate": 19,
      "short": 20,
      "extended": 18
    },
    {
      "timestamp": "2026-10-22T16:44:05.755803Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-22T20:20:13.163146Z",
      "immediate": 34,
      "short": 34,
      "extended": 34
    },
    {
      "timestamp": "2026-10-22T23:29:22.561704Z",
      "immediate": 25,
      "short": 23,
      "extended": 17
    },
    {
      "timestamp": "2026-10-23T01:52:32.126329Z",
      "immediate": 9,
      "short": 8,
      "extended": 5
    },
    {
      "timestamp": "2026-10-23T06:55:54.705683Z",
      "immediate": 24,
      "short": 26,
      "extended": 25
    },
    {
      "timestamp": "2026-10-23T12:34:47.128493Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-23T17:28:16.351413Z",
      "immediate": 16,
      "short": 13,
      "extended": 5
    },
    {
      "timestamp": "2026-10-23T20:37:03.763783Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-23T23:32:31.034609Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-24T01:56:56.901922Z",
      "immediate": 4,
      "short": 13,
      "extended": 21
    },
    {
      "timestamp": "2026-10-24T07:11:51.448432Z",
      "immediate": 0,
      "short": 1,
      "extended": 2
    },
    {
      "timestamp": "2026-10-24T12:03:14.090424Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-24T15:51:50.290443Z",
      "immediate": 15,
      "short": 21,
      "extended": 25
    },
    {
      "timestamp": "2026-10-24T18:32:57.412056Z",
      "immediate": 20,
      "short": 24,
      "extended": 25
    },
    {
      "timestamp": "2026-10-24T21:10:08.689516Z",
      "immediate": 10,
      "short": 14,
      "extended": 15
    },
    {
      "timestamp": "2026-10-24T23:18:14.921253Z",
      "immediate": 1,
      "short": 4,
      "extended": 7
    },
    {
      "timestamp": "2026-10-25T01:20:09.569764Z",
      "immediate": 2,
      "short": 6,
      "extended": 10
    },
    {
      "timestamp": "2026-10-25T06:26:17.279293Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-10-25T11:57:03.795514Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-10-25T16:01:54.068573Z",
      "immediate": 1,
      "short": 5,
      "extended": 8
    },
    {
      "timestamp": "2026-10-25T18:58:12.587175Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-25T21:40:30.348961Z",
      "immediate": 2,
      "short": 8,
      "extended": 13
    },
    {
      "timestamp": "2026-10-25T23:35:50.113843Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-26T01:45:02.257115Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-26T07:09:12.877017Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-26T14:16:35.998063Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-26T20:01:56.665452Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-26T23:48:28.416606Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-27T02:35:19.100374Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-27T08:24:01.890722Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-27T14:52:20.739768Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-27T19:48:45.765223Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-27T23:17:16.975696Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-28T02:26:39.924437Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-28T08:56:28.150867Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-28T15:55:49.914565Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-28T20:57:50.276272Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-29T00:47:04.108478Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-29T06:35:01.321504Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-29T13:45:25.455686Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-29T19:19:13.853215Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-29T23:25:54.210328Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-30T02:52:38.496231Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-30T09:37:08.288441Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-30T16:15:09.782041Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-30T20:54:55.390473Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-31T00:41:31.922755Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-31T06:21:23.521841Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-31T12:54:57.063423Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-31T17:38:33.782409Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-31T20:41:26.671887Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-10-31T23:47:59.661935Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-01T02:47:45.213003Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-01T09:50:19.555351Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-01T16:31:56.024810Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-01T20:48:33.843525Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-01T23:59:07.031071Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-02T05:51:24.340007Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-02T14:29:49.853322Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-02T22:52:21.945554Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-03T03:49:45.325215Z",
      "immediate": 3,
      "short": 11,
      "extended": 19
    },
    {
      "timestamp": "2026-11-03T11:29:42.095552Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-03T18:38:37.366581Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-03T23:43:03.767022Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-04T03:22:07.385772Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-04T18:45:03.845884Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-04T23:59:31.420165Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-05T06:31:53.007779Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-05T14:56:24.660516Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-05T21:27:22.615095Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-06T01:46:21.279045Z",
      "immediate": 20,
      "short": 24,
      "extended": 25
    },
    {
      "timestamp": "2026-11-06T08:38:07.963506Z",
      "immediate": 16,
      "short": 20,
      "extended": 21
    },
    {
      "timestamp": "2026-11-06T16:19:16.294238Z",
      "immediate": 1,
      "short": 4,
      "extended": 6
    },
    {
      "timestamp": "2026-11-06T21:39:47.983436Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-07T01:15:41.495007Z",
      "immediate": 20,
      "short": 24,
      "extended": 25
    },
    {
      "timestamp": "2026-11-07T07:22:51.876954Z",
      "immediate": 34,
      "short": 34,
      "extended": 29
    },
    {
      "timestamp": "2026-11-07T14:16:51.002177Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-07T18:55:30.423353Z",
      "immediate": 19,
      "short": 22,
      "extended": 23
    },
    {
      "timestamp": "2026-11-07T22:39:13.993358Z",
      "immediate": 23,
      "short": 25,
      "extended": 24
    },
    {
      "timestamp": "2026-11-08T01:52:31.061492Z",
      "immediate": 9,
      "short": 10,
      "extended": 10
    },
    {
      "timestamp": "2026-11-08T08:33:24.304417Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-08T15:34:04.022303Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-08T19:58:49.124594Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-08T23:38:21.961591Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-09T02:59:45.669298Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-11-09T11:19:45.395542Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-09T21:32:14.794120Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-10T03:47:20.660157Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-10T11:54:30.208639Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-10T19:37:55.815520Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-11T00:15:27.666421Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-11T06:50:27.846654Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-11T14:50:47.478098Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-11T21:41:09.540562Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-12T02:33:01.412056Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-12T10:14:39.775912Z",
      "immediate": 11,
      "short": 12,
      "extended": 12
    },
    {
      "timestamp": "2026-11-12T18:27:45.192819Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-12T23:50:42.098207Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-13T04:20:25.196278Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-13T12:27:04.362720Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-13T19:58:37.077445Z",
      "immediate": 2,
      "short": 7,
      "extended": 12
    },
    {
      "timestamp": "2026-11-14T00:51:30.297742Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-14T07:17:05.207995Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-14T14:21:30.210315Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-14T19:21:37.741687Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-14T23:13:32.713617Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-15T02:47:08.485051Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-15T10:01:17.221771Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-15T16:59:46.373592Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-15T21:41:31.154248Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-16T01:26:30.244803Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-16T08:32:32.640094Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-16T18:53:11.984994Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-17T02:19:14.483727Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-17T10:53:39.567520Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-17T19:38:57.657677Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-18T01:52:40.294070Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-18T09:43:27.583611Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-18T18:26:35.973202Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-19T00:41:56.801793Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-19T07:59:43.557855Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-19T17:17:56.152682Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-19T23:39:54.618152Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-20T04:20:05.869462Z",
      "immediate": 34,
      "short": 34,
      "extended": 30
    },
    {
      "timestamp": "2026-11-20T13:21:40.496843Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-20T21:24:33.048218Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-21T02:45:43.414732Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-21T10:21:04.158455Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-21T17:42:39.298270Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-21T22:27:27.962003Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-22T02:36:19.363723Z",
      "immediate": 1,
      "short": 3,
      "extended": 5
    },
    {
      "timestamp": "2026-11-22T10:20:36.573525Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-22T17:57:01.854783Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-22T23:33:09.119092Z",
      "immediate": 15,
      "short": 16,
      "extended": 15
    },
    {
      "timestamp": "2026-11-23T03:59:27.705956Z",
      "immediate": 4,
      "short": 14,
      "extended": 24
    },
    {
      "timestamp": "2026-11-23T14:26:23.441909Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-24T01:52:13.753945Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-24T11:56:56.820426Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-24T22:18:30.075629Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-25T04:57:26.579505Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-25T15:28:28.566483Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-25T23:45:42.854716Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-26T05:39:26.566749Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-26T15:49:15.988468Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-27T00:08:38.678913Z",
      "immediate": 21,
      "short": 27,
      "extended": 31
    },
    {
      "timestamp": "2026-11-27T08:34:48.937920Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-27T18:28:08.815876Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-28T01:37:49.624199Z",
      "immediate": 3,
      "short": 10,
      "extended": 16
    },
    {
      "timestamp": "2026-11-28T09:28:29.650020Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-28T17:46:15.690820Z",
      "immediate": 34,
      "short": 34,
      "extended": 27
    },
    {
      "timestamp": "2026-11-28T23:01:24.794551Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-29T03:41:37.035627Z",
      "immediate": 4,
      "short": 12,
      "extended": 20
    },
    {
      "timestamp": "2026-11-29T12:40:56.171608Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-11-29T20:57:45.999729Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-30T02:37:44.443028Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-11-30T12:21:46.907353Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-01T02:51:14.178675Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-01T20:15:11.363778Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-02T16:16:06.300299Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-03T18:19:26.613278Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-04T09:46:32.136127Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-04T18:29:46.987214Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-05T01:18:07.742129Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-05T09:18:38.222197Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-05T18:14:57.786883Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-06T00:19:51.967635Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-06T07:56:06.141952Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-06T16:59:00.189193Z",
      "immediate": 2,
      "short": 5,
      "extended": 9
    },
    {
      "timestamp": "2026-12-06T23:14:45.604369Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-07T04:22:44.057854Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-07T15:57:47.443649Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-08T04:57:36.007465Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-08T16:33:27.795148Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-09T02:06:47.385717Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-09T14:52:45.306933Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-10T05:29:05.723067Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-10T21:15:32.933133Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-11T10:57:52.721756Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-12T04:06:24.128919Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-12T19:40:45.820736Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-13T08:12:23.979745Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-13T23:53:49.994746Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-14T12:47:45.185004Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-15T10:22:40.910165Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-16T04:49:53.609177Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-16T15:43:10.597777Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-16T22:48:15.630241Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-17T02:55:19.437005Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-17T09:37:42.737032Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-17T16:04:25.201086Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-17T20:34:17.680132Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-17T23:54:46.653763Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-18T05:04:12.130384Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-18T11:13:48.003118Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-18T16:51:58.264580Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-18T20:55:34.001836Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-19T00:19:37.448331Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-19T05:31:57.028131Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-19T10:58:24.038114Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-19T15:49:23.280806Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-19T19:24:07.835976Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-19T22:29:58.640730Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-20T01:24:25.564630Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-20T07:00:54.553019Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-20T13:12:49.865286Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-20T17:50:22.740984Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-20T20:55:23.755643Z",
      "immediate": 2,
      "short": 6,
      "extended": 9
    },
    {
      "timestamp": "2026-12-21T00:21:20.422684Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-21T06:00:07.758655Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-21T14:56:32.647959Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-21T22:30:14.823127Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-22T03:29:05.807653Z",
      "immediate": 3,
      "short": 11,
      "extended": 18
    },
    {
      "timestamp": "2026-12-22T10:42:11.183525Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-22T17:43:48.585275Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-22T22:31:43.032927Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-23T02:53:14.248125Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-23T09:36:21.667600Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-23T16:53:32.560331Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-23T21:50:29.484180Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-24T02:05:17.741909Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-24T08:52:42.786765Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-24T16:08:22.864213Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-24T21:18:42.485034Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-25T01:29:33.727881Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-25T08:02:12.170001Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-25T15:39:47.056888Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-25T20:54:28.831732Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-26T01:03:41.640660Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-26T07:12:55.479344Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-26T14:16:32.894035Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-26T18:58:46.190538Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-26T22:43:34.067919Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-27T01:58:24.697754Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-12-27T08:40:12.465350Z",
      "immediate": 2,
      "short": 7,
      "extended": 13
    },
    {
      "timestamp": "2026-12-27T15:41:45.683371Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-27T20:08:17.631085Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-27T23:54:54.413400Z",
      "immediate": 13,
      "short": 21,
      "extended": 26
    },
    {
      "timestamp": "2026-12-28T05:59:56.456788Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-28T16:20:30.692677Z",
      "immediate": 5,
      "short": 15,
      "extended": 25
    },
    {
      "timestamp": "2026-12-29T00:42:30.570331Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-29T07:43:41.589594Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-29T15:59:46.942377Z",
      "immediate": 4,
      "short": 14,
      "extended": 23
    },
    {
      "timestamp": "2026-12-29T22:09:33.600580Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-30T02:42:28.448600Z",
      "immediate": 57,
      "short": 51,
      "extended": 35
    },
    {
      "timestamp": "2026-12-30T09:56:39.606158Z",
      "immediate": 34,
      "short": 34,
      "extended": 30
    },
    {
      "timestamp": "2026-12-30T17:35:50.529089Z",
      "immediate": 34,
      "short": 34,
      "extended": 29
    },
    {
      "timestamp": "2026-12-30T22:58:24.076969Z",
      "immediate": 10,
      "short": 8,
      "extended": 4
    },
    {
      "timestamp": "2026-12-31T03:37:23.289390Z",
      "immediate": 34,
      "short": 34,
      "extended": 33
    },
    {
      "timestamp": "2026-12-31T11:37:35.404098Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2026-12-31T19:02:36.409471Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2027-01-01T00:22:58.714771Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2027-01-01T07:27:01.378798Z",
      "immediate": 0,
      "short": 0,
      "extended": 0
    },
    {
      "timestamp": "2027-01-01T15:59:27.375990Z",
      "immediate": 19,
      "short": 29,
      "extended": 34
    },
    {
      "timestamp": "2027-01-01T22:08:41.486726Z",
      "immediate": 30,
      "short": 32,
      "extended": 29
    },
    {
      "timestamp": "2027-01-02T02:42:28.023043Z",
      "immediate": 1,
      "short": 4,
      "extended": 7
    },
    {
      "timestamp": "2027-01-02T09:38:17.751962Z",
      "immediate": 88,
      "short": 74,
      "extended": 45
    }
  ],
  "health": {
    "pipeline": "ok",
    "message": "האיסוף הושלם והנתונים מוצגים.",
    "last_success": "2027-01-02T09:38:17.751962Z",
    "sources": {
      "gdelt": {
        "ok": true,
        "items": 150,
        "relevant": 55
      },
      "manual": {
        "ok": true,
        "items": 0
      }
    }
  },
  "methodology": {
    "formula": "כל אות מסונן לפי רלוונטיות, מקור ועדכניות; כפילויות ופרסומים תלויים מופחתים. ריבוי מקורות נדרש לציון גבוה, למעט דיווח מפורש על שיגור לעבר ישראל.",
    "calibrated": false,
    "launch_rule": "דיווח מפורש על שיגור מאיראן לעבר ישראל יכול להפעיל את כלל השיגור גם ממקור יחיד."
  }
};
