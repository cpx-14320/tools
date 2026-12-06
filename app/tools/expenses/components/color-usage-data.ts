// 由 scripts/expenses-color-audit.mts 產生；請重新執行產生器更新來源行號。
export const colorUsageInfo = {
  "date": "2026-12-06",
  "scope": "16個記帳本頁面的可達宣告、共用元件、外殼及notebook.css／theme.ts；排除展示頁、註解、圖片像素及外部套件。",
  "method": "靜態引用分析：頁面直接、共用元件及CSS條件來源分開列出，包含彈窗、hover、停用、響應式及資料分支的可能使用；不是瀏覽器可見色或computed style驗證。主題注入僅列定義，不自動歸給所有頁面。",
  "caveats": "動態使用者自訂顏色、className傳入值與動態匯入可能無法完整追蹤；CSS依頁面可達class推估候選，尚未驗證完整選擇器、覆蓋與執行條件。RGB/RGBA與短色碼轉成HEX合併，半透明值保留獨立色碼；同色系分組不表示建議合併。"
};

export const colorFamilies = [
  "紫色系",
  "粉色系",
  "紅色系",
  "黃橙與棕色系",
  "綠色系",
  "藍與青色系",
  "白色、灰色與透明"
];

export const colorUsageAudit = [
  {
    "hex": "#2B1B468C",
    "family": "紫色系",
    "opacity": 55,
    "swatchClass": "bg-[#2B1B468C]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 60,
        "detail": "PetModal · absolute inset-0 bg-[#2B1B46]/55",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#4A3B7C",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#4A3B7C]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "categories",
      "budgets",
      "goals",
      "recurring",
      "data",
      "trash",
      "pet"
    ],
    "sources": [
      {
        "source": "components/expenses/date-filter-picker.tsx",
        "line": 117,
        "detail": "PeriodNav · whitespace-nowrap text-sm font-bold tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/date-filter-picker.tsx",
        "line": 121,
        "detail": "PeriodNav · whitespace-nowrap text-sm font-bold tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 102,
        "detail": "Modal · font-medium text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 79,
        "detail": "text.body · text-sm  text-[#4A3B7C]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 73,
        "detail": "YearGrid · text-[#4A3B7C] hover:bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 100,
        "detail": "MonthGrid · rounded-full px-3 py-1 text-base font-medium text-[#4A3B7C] hover:bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 115,
        "detail": "MonthGrid · text-[#4A3B7C] hover:bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 156,
        "detail": "CalendarHeader · rounded-full px-2 py-1 text-base font-medium text-[#4A3B7C] hover:bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 160,
        "detail": "CalendarHeader · rounded-full px-2 py-1 text-base font-medium text-[#4A3B7C] hover:bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 164,
        "detail": "CalendarHeader · text-base font-medium text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 200,
        "detail": "dayButtonClass · text-[#4A3B7C] hover:bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/amount-keypad.tsx",
        "line": 137,
        "detail": "AmountKeypad · truncate text-3xl font-bold tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/amount-keypad.tsx",
        "line": 56,
        "detail": "KeyButton · border border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 254,
        "detail": "TransactionModal · text-xs  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/option-grid.tsx",
        "line": 95,
        "detail": "OptionGrid · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 179,
        "detail": "OptionChip · border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 15,
        "detail": "fieldInputClass · w-full px-4 py-2.5 text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4] focus:border-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/select-field.tsx",
        "line": 58,
        "detail": "SelectField · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 301,
        "detail": "TransactionModal · text-sm font-bold tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 339,
        "detail": "TransactionModal · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 79,
        "detail": "AccountPickerModal · block text-sm  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 103,
        "detail": "AccountPickerModal · border-[#9A82C8] bg-[#F3EFFC]  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 235,
        "detail": "AiComposeModal · w-full resize-none rounded-2xl border border-[#ECE4FA] bg-white px-4 py-3 text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4] focus:border-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 78,
        "detail": "text.sectionHeading · text-sm font-bold [.ex-modal_&]:font-medium text-[#4A3B7C]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "transactions",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 81,
        "detail": "text.rowTitle · text-sm font-medium text-[#4A3B7C]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-draft-list.tsx",
        "line": 74,
        "detail": "AiDraftList · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-key-modal.tsx",
        "line": 95,
        "detail": "AiKeyModalBody · font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-key-modal.tsx",
        "line": 111,
        "detail": "AiKeyModalBody · font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 92,
        "detail": "text.summaryValue · text-base font-bold tabular-nums text-[#4A3B7C]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/list-progress-row.tsx",
        "line": 48,
        "detail": "ListProgressRow · shrink-0 tabular-nums font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 387,
        "detail": "DashboardView · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 445,
        "detail": "DashboardView · text-sm tabular-nums font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 553,
        "detail": "DashboardView · shrink-0 tabular-nums font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 77,
        "detail": "text.pageTitle · text-xl font-bold text-[#4A3B7C]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/date-filter-picker.tsx",
        "line": 237,
        "detail": "DateFilterPicker · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/date-range-picker-modal.tsx",
        "line": 132,
        "detail": "DateRangePickerModal · mx-auto grid size-9 place-items-center rounded-full text-sm  text-[#4A3B7C] transition-colors",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/compare-picker.tsx",
        "line": 70,
        "detail": "ComparePicker · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 503,
        "detail": "ReportsView · #4A3B7C",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 513,
        "detail": "ReportsView · #4A3B7C",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 524,
        "detail": "ReportsView · #4A3B7C",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 550,
        "detail": "ReportsView · flex items-center gap-1.5 text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 315,
        "detail": "AssetTrendChart · mb-0.5 w-full truncate text-center text-[10px]  tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 622,
        "detail": "ReportsView · #4A3B7C",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 633,
        "detail": "ReportsView · shrink-0 tabular-nums text-sm  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 74,
        "detail": "YearCompareTable · whitespace-nowrap px-3 py-2 text-right align-top text-xs tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 107,
        "detail": "YearCompareTable · whitespace-nowrap px-3 py-2 text-right text-xs font-bold tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 138,
        "detail": "YearCompareTable · sticky left-0 z-10 px-1 pb-0 pt-4 text-left align-top text-xs  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 664,
        "detail": "ReportsView · #4A3B7C",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 685,
        "detail": "ReportsView · flex items-center gap-1.5 text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 733,
        "detail": "ReportsView · flex items-center gap-1.5 text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 781,
        "detail": "ReportsView · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 782,
        "detail": "ReportsView · tabular-nums  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 236,
        "detail": "NetTrendChart · flex items-center gap-1.5 text-[11px] text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 240,
        "detail": "NetTrendChart · flex items-center gap-1.5 text-[11px] text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 94,
        "detail": "TrendBarChart · mb-0.5 w-full truncate text-center text-[10px]  tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 136,
        "detail": "TrendBarChart · flex items-center gap-1.5 text-[11px] text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 846,
        "detail": "ReportsView · shrink-0 text-sm font-bold tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 850,
        "detail": "ReportsView · shrink-0 tabular-nums text-sm  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 226,
        "detail": "AssetsView · text-sm font-normal text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 253,
        "detail": "AssetsView · text-sm font-normal text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 255,
        "detail": "AssetsView · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "components/expenses/account-modal.tsx",
        "line": 156,
        "detail": "AccountModal · text-sm  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "assets",
          "detail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-type-batch-modal.tsx",
        "line": 110,
        "detail": "AccountTypeBatchModal · text-sm  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "assets",
          "detail",
          "accountTypes"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 90,
        "detail": "text.statValue · text-lg font-bold tabular-nums text-[#4A3B7C]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "assets",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 354,
        "detail": "AssetsView · #4A3B7C",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 355,
        "detail": "AssetsView · #4A3B7C",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 421,
        "detail": "AssetsView · shrink-0 tabular-nums font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/[id]/account-detail-view.tsx",
        "line": 467,
        "detail": "AccountDetailView · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": [
          "detail"
        ]
      },
      {
        "source": "components/expenses/reconcile-modal.tsx",
        "line": 76,
        "detail": "ReconcileModal · tabular-nums font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/reconcile-modal.tsx",
        "line": 80,
        "detail": "ReconcileModal · tabular-nums font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/reconcile-modal.tsx",
        "line": 86,
        "detail": "ReconcileModal · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/reconcile-modal.tsx",
        "line": 102,
        "detail": "ReconcileModal · text-xs  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 141,
        "detail": "SelectionBar · truncate text-xs  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/[id]/account-detail-view.tsx",
        "line": 589,
        "detail": "AccountDetailView · tabular-nums font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": [
          "detail"
        ]
      },
      {
        "source": "components/expenses/transaction-breakdown.tsx",
        "line": 33,
        "detail": "TransactionBreakdown · min-w-0 truncate text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-breakdown.tsx",
        "line": 42,
        "detail": "TransactionBreakdown · shrink-0 font-bold tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 418,
        "detail": "TransactionsView · border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 503,
        "detail": "TransactionsView · w-full bg-transparent text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 627,
        "detail": "TransactionsView · shrink-0 tabular-nums font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 425,
        "detail": "CategoriesView · border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": [
          "categories"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 446,
        "detail": "CategoriesView · border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": [
          "categories"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/budgets/budgets-view.tsx",
        "line": 195,
        "detail": "BudgetsView · tabular-nums text-sm font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": [
          "budgets"
        ]
      },
      {
        "source": "components/expenses/budget-modal.tsx",
        "line": 60,
        "detail": "BudgetModal · font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/budget-batch-modal.tsx",
        "line": 81,
        "detail": "BudgetBatchModal · font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-type-modal.tsx",
        "line": 65,
        "detail": "AccountTypeModal · text-sm  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "accountTypes"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/goals/goals-view.tsx",
        "line": 240,
        "detail": "GoalsView · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "goals"
        ],
        "directPages": [
          "goals"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/goals/goals-view.tsx",
        "line": 241,
        "detail": "GoalsView · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "goals"
        ],
        "directPages": [
          "goals"
        ]
      },
      {
        "source": "components/expenses/recurring-rule-modal.tsx",
        "line": 263,
        "detail": "RecurringRuleModal · text-xs  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/recurring/recurring-view.tsx",
        "line": 408,
        "detail": "RecurringView · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": [
          "recurring"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 150,
        "detail": "DataView · font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 153,
        "detail": "DataView · font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 156,
        "detail": "DataView · font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 272,
        "detail": "ExportPanel · mt-1 text-sm text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 279,
        "detail": "ExportPanel · text-sm text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 284,
        "detail": "ExportPanel · text-sm text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 480,
        "detail": "ImportPanel · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 484,
        "detail": "ImportPanel · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 489,
        "detail": "ImportPanel · text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 503,
        "detail": "ImportPanel · py-2 text-sm text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/trash/trash-view.tsx",
        "line": 241,
        "detail": "TrashView · shrink-0 tabular-nums font-bold text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "trash"
        ],
        "directPages": [
          "trash"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 54,
        "detail": "StageNavButton · text-[11px]  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": [
          "pet"
        ]
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 10,
        "detail": "#4A3B7C",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 77,
        "detail": "text-xl font-bold text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 78,
        "detail": "text-sm font-bold [.ex-modal_&]:font-medium text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 79,
        "detail": "text-sm  text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 81,
        "detail": "text-sm font-medium text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 90,
        "detail": "text-lg font-bold tabular-nums text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 92,
        "detail": "text-base font-bold tabular-nums text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 2,
        "detail": ".ex-notebook-skin, .ex-paper-skin, .ex-paper-panel · color: var(--ex-ink)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 2,
        "detail": ".ex-notebook-skin, .ex-paper-skin, .ex-paper-panel · color: var(--ex-ink)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 28,
        "detail": ".ex-notebook-label · color: var(--ex-ink)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 28,
        "detail": ".ex-notebook-label · color: var(--ex-ink)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "settings",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 52,
        "detail": ".ex-notebook-row · color: var(--ex-ink)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 52,
        "detail": ".ex-notebook-row · color: var(--ex-ink)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 97,
        "detail": ".ex-notebook-item · color: var(--ex-ink)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 97,
        "detail": ".ex-notebook-item · color: var(--ex-ink)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 161,
        "detail": ".ex-paper-list__amount · color: var(--ex-ink)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 161,
        "detail": ".ex-paper-list__amount · color: var(--ex-ink)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 195,
        "detail": ".ex-pet-os__text · color: var(--ex-ink)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 195,
        "detail": ".ex-pet-os__text · color: var(--ex-ink)",
        "kind": "CSS條件來源",
        "pages": [
          "home"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#5B3B8C",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#5B3B8C]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 106,
        "detail": "PetModal · pb-0.5 text-base font-medium text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-help-modal.tsx",
        "line": 28,
        "detail": "StageCell · text-[11px] font-medium text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-help-modal.tsx",
        "line": 40,
        "detail": "HelpRow · block text-sm font-medium text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 121,
        "detail": "PetShopModal · truncate text-xs font-medium text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 134,
        "detail": "PetShopModal · min-w-8 rounded-full bg-[#F1E7FD] px-2 py-1 text-xs font-bold tabular-nums text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 44,
        "detail": "petTileLabelClass · line-clamp-1 w-full text-[11px] font-bold text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-buy-result-modal.tsx",
        "line": 48,
        "detail": "PetBuyResultModal · text-sm font-medium text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-signin-modal.tsx",
        "line": 20,
        "detail": "DayTile · text-[11px] font-medium text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-signin-modal.tsx",
        "line": 88,
        "detail": "PetSigninModal · block text-sm font-medium text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-redeem-modal.tsx",
        "line": 75,
        "detail": "PetRedeemModal · w-full rounded-2xl border-2 border-[#E3D4F5] bg-white/85 px-4 py-2.5 text-center text-sm font-bold tracking-wider text-[#5B3B8C] outline-none placeholder:font-normal placeholder:tracking-normal placehold",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#5B3B8CBF",
    "family": "紫色系",
    "opacity": 75,
    "swatchClass": "bg-[#5B3B8CBF]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-bag-modal.tsx",
        "line": 157,
        "detail": "PetBagModal · absolute right-1.5 top-1.5 rounded-full bg-[#5B3B8C]/75 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#665098",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#665098]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/expenses-mobile-nav.tsx",
        "line": 58,
        "detail": "ExpensesMobileNav · text-[#665098]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 153,
        "detail": "#665098",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 9,
        "detail": ".ex-settings__title · color: var(--ex-title)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 9,
        "detail": ".ex-settings__title · color: var(--ex-title)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 80,
        "detail": ".ex-notebook-page-title · color: var(--ex-title)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 80,
        "detail": ".ex-notebook-page-title · color: var(--ex-title)",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#6B4FA8",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#6B4FA8]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 164,
        "detail": "PetModalButton · text-[#6B4FA8]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#7E659C4D",
    "family": "紫色系",
    "opacity": 30,
    "swatchClass": "bg-[#7E659C4D]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 170,
        "detail": "0 3px 0 #DED1F1, 0 7px 14px -9px #7E659C4D",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 51,
        "detail": ".ex-notebook-list, .ex-paper-surface · box-shadow: var(--ex-list-shadow)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 51,
        "detail": ".ex-notebook-list, .ex-paper-surface · box-shadow: var(--ex-list-shadow)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 88,
        "detail": ".ex-notebook-toolbar[data-stuck=\"true\"] · box-shadow: 0 3px 0 var(--ex-line), 0 7px 12px -8px #7e659c4d",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 88,
        "detail": ".ex-notebook-toolbar[data-stuck=\"true\"] · box-shadow: 0 3px 0 var(--ex-line), 0 7px 12px -8px #7e659c4d",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#8063A333",
    "family": "紫色系",
    "opacity": 20,
    "swatchClass": "bg-[#8063A333]",
    "pages": [
      "home",
      "settings",
      "reports",
      "assets",
      "detail",
      "transactions",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 11,
        "detail": ".ex-settings__header::after · box-shadow: 0 2px 3px #8063a333",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 11,
        "detail": ".ex-settings__header::after · box-shadow: 0 2px 3px #8063a333",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 22,
        "detail": ".ex-notebook-sheet__indexes i · box-shadow: 1px 2px 2px #8063a333",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 22,
        "detail": ".ex-notebook-sheet__indexes i · box-shadow: 1px 2px 2px #8063a333",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#7A5CAE",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#7A5CAE]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-help-modal.tsx",
        "line": 41,
        "detail": "HelpRow · block text-[11px] leading-relaxed text-[#7A5CAE]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#89709D26",
    "family": "紫色系",
    "opacity": 15,
    "swatchClass": "bg-[#89709D26]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 15,
        "detail": ".ex-notebook-sheet::before · box-shadow: 0 0 0 3px #fff, 0 5px 6px #89709d26",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 15,
        "detail": ".ex-notebook-sheet::before · box-shadow: 0 0 0 3px #fff, 0 5px 6px #89709d26",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#82729E",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#82729E]",
    "pages": [
      "settings",
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "categories",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "draftDetail",
      "pet",
      "budgets"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 136,
        "detail": "#82729E",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 63,
        "detail": ".ex-notebook-status · color: var(--ex-muted)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 63,
        "detail": ".ex-notebook-status · color: var(--ex-muted)",
        "kind": "CSS條件來源",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 91,
        "detail": ".ex-notebook-tabs__option · color: var(--ex-muted)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 91,
        "detail": ".ex-notebook-tabs__option · color: var(--ex-muted)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 103,
        "detail": ".ex-notebook-item__meta > span · color: var(--ex-muted)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 103,
        "detail": ".ex-notebook-item__meta > span · color: var(--ex-muted)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "categories",
          "budgets",
          "accountTypes",
          "trash"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 122,
        "detail": ".ex-notebook-import-hints · color: var(--ex-muted)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 122,
        "detail": ".ex-notebook-import-hints · color: var(--ex-muted)",
        "kind": "CSS條件來源",
        "pages": [
          "data"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#8765AC1F",
    "family": "紫色系",
    "opacity": 12,
    "swatchClass": "bg-[#8765AC1F]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 72,
        "detail": ".ex-notebook-nav · box-shadow: 0 0 0 1px #c8b4e6, 0 -3px 14px #8765ac1f",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 72,
        "detail": ".ex-notebook-nav · box-shadow: 0 0 0 1px #c8b4e6, 0 -3px 14px #8765ac1f",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#8A6BBE",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#8A6BBE]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 47,
        "detail": "petTileNoteClass · text-[10px]  text-[#8A6BBE]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-buy-result-modal.tsx",
        "line": 52,
        "detail": "PetBuyResultModal · flex items-center gap-1 text-xs text-[#8A6BBE]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-signin-modal.tsx",
        "line": 22,
        "detail": "DayTile · text-[#8A6BBE]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-signin-modal.tsx",
        "line": 89,
        "detail": "PetSigninModal · block text-[11px] text-[#8A6BBE]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#8E7DAE",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#8E7DAE]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 164,
        "detail": "PetModalButton · text-[#8E7DAE]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#6F5ED4",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#6F5ED4]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet",
      "settings"
    ],
    "directPages": [
      "pet"
    ],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 108,
        "detail": "activeSolid · bg-[#6F5ED4] text-white",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/confirm-modal.tsx",
        "line": 100,
        "detail": "ConfirmModal · mt-0.5 size-4 shrink-0 accent-[#6F5ED4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 216,
        "detail": "SelectionDot · border-[#6F5ED4]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 269,
        "detail": "Switch · pointer-events-none block h-6 w-11 rounded-full bg-[#DDD5F3] transition-colors peer-checked:bg-[#6F5ED4] peer-focus-visible:ring-2 peer-focus-visible:ring-[#9A82C8] peer-focus-visible:ring-offset-2",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 471,
        "detail": "PetView · absolute -right-0.5 -top-0.5 min-w-[18px] rounded-full bg-[#6F5ED4] px-1 text-[10px] font-bold leading-[18px] text-white tabular-nums",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": [
          "pet"
        ]
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 108,
        "detail": "bg-[#6F5ED4] text-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#6F5FD6",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#6F5FD6]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "budgets",
      "goals",
      "recurring",
      "data",
      "draftDetail",
      "categories",
      "accountTypes",
      "trash",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 195,
        "detail": "modalAccent.text · text-[#6F5FD6]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 189,
        "detail": "modalTabs.active · bg-white text-[#6F5FD6] shadow-[0_2px_8px_-2px_rgba(111,95,214,0.4)]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 190,
        "detail": "modalTabs.inactive · text-[#9C94C4] hover:text-[#6F5FD6]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 196,
        "detail": "modalAccent.solid · border-[#6F5FD6] bg-[#6F5FD6] text-white",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 189,
        "detail": "bg-white text-[#6F5FD6] shadow-[0_2px_8px_-2px_rgba(111,95,214,0.4)]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 190,
        "detail": "text-[#9C94C4] hover:text-[#6F5FD6]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 195,
        "detail": "text-[#6F5FD6]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 196,
        "detail": "border-[#6F5FD6] bg-[#6F5FD6] text-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#6F5FD666",
    "family": "紫色系",
    "opacity": 40,
    "swatchClass": "bg-[#6F5FD666]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "categories",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 189,
        "detail": "modalTabs.active · bg-white text-[#6F5FD6] shadow-[0_2px_8px_-2px_rgba(111,95,214,0.4)]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 189,
        "detail": "bg-white text-[#6F5FD6] shadow-[0_2px_8px_-2px_rgba(111,95,214,0.4)]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#9C7FC0",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#9C7FC0]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 94,
        "detail": "PetModal · text-center text-xs text-[#9C7FC0]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 172,
        "detail": "PetShopModal · text-center text-xs text-[#9C7FC0]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-buy-result-modal.tsx",
        "line": 59,
        "detail": "PetBuyResultModal · text-center text-[11px] leading-relaxed text-[#9C7FC0]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-bag-modal.tsx",
        "line": 108,
        "detail": "PetBagModal · text-center text-xs text-[#9C7FC0]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-signin-modal.tsx",
        "line": 96,
        "detail": "PetSigninModal · text-center text-[11px] text-[#9C7FC0]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#9A82C8",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#9A82C8]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [
      "home",
      "detail",
      "transactions",
      "categories",
      "recurring",
      "data"
    ],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 72,
        "detail": "controlHover · not-disabled:hover:bg-[#F3EFFC] not-disabled:hover:text-[#9A82C8]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 9,
        "detail": "VARIANT_CLASS · text-sm font-bold text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 10,
        "detail": "VARIANT_CLASS · rounded-full text-sm  text-[#9C94C4] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 11,
        "detail": "VARIANT_CLASS · rounded-xl border border-dashed border-[#C7BFE6] text-sm  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 151,
        "detail": "CalendarHeader · grid size-8 shrink-0 place-items-center rounded-full text-[#9A82C8] hover:bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 171,
        "detail": "CalendarHeader · grid size-8 shrink-0 place-items-center rounded-full text-[#9A82C8] hover:bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/amount-keypad.tsx",
        "line": 139,
        "detail": "AmountKeypad · shrink-0 text-lg text-[#9C94C4] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/amount-keypad.tsx",
        "line": 56,
        "detail": "KeyButton · bg-[#F3EFFC] text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 132,
        "detail": "SegmentedControl · bg-[var(--ex-paper-solid,#FCFBFE)] text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 132,
        "detail": "SegmentedControl · bg-[#F3EFFC] text-[#9C94C4] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 133,
        "detail": "SegmentedControl · text-[#9C94C4] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/option-grid.tsx",
        "line": 78,
        "detail": "OptionGrid · bg-[#F3EFFC] text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/option-grid.tsx",
        "line": 79,
        "detail": "OptionGrid · line-clamp-1 w-full text-center text-[11px]  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/option-grid.tsx",
        "line": 95,
        "detail": "OptionGrid · font-bold text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 176,
        "detail": "OptionChip · border-dashed border-[#C7BFE6] text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 15,
        "detail": "fieldInputClass · w-full px-4 py-2.5 text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4] focus:border-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/select-field.tsx",
        "line": 53,
        "detail": "SelectField · border-[#9A82C8] bg-[#F9F7FE]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 333,
        "detail": "TransactionModal · border-[#9A82C8] bg-[#F9F7FE]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 354,
        "detail": "TransactionModal · rounded-xl border border-dashed border-[#C7BFE6] px-4 py-2 text-xs  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 391,
        "detail": "TransactionModal · self-start text-xs  text-[#9A82C8] hover:underline",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 74,
        "detail": "AccountPickerModal · border-[#9A82C8] bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 87,
        "detail": "AccountPickerModal · shrink-0 text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 103,
        "detail": "AccountPickerModal · border-[#9A82C8] bg-[#F3EFFC]  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/batch-draft-list.tsx",
        "line": 40,
        "detail": "BatchDraftList · rounded-xl border border-dashed border-[#C7BFE6] py-2.5 text-sm  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/category-field-pickers.tsx",
        "line": 104,
        "detail": "CategoryColorPicker · ring-2 ring-[#9A82C8] ring-offset-2",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/floating-add-button.tsx",
        "line": 57,
        "detail": "FloatingSecondaryButton · fixed right-5 z-20 grid size-11 place-items-center rounded-full border border-[#ECE4FA] bg-white text-[#9A82C8] shadow-[0_8px_20px_-6px_rgba(154,130,200,0.35)] transition-opacity hover:opacity-9",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 235,
        "detail": "AiComposeModal · w-full resize-none rounded-2xl border border-[#ECE4FA] bg-white px-4 py-3 text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4] focus:border-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 296,
        "detail": "AiComposeModal · self-start text-xs  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-key-modal.tsx",
        "line": 87,
        "detail": "AiKeyModalBody · shrink-0 text-xs  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-key-modal.tsx",
        "line": 101,
        "detail": "AiKeyModalBody · text-[#9A82C8] underline",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 383,
        "detail": "DashboardView · rounded-full bg-[#F3EFFC] px-2 py-0.5 text-[11px]  tabular-nums text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 431,
        "detail": "DashboardView · text-xs  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "components/expenses/line-icon-button.tsx",
        "line": 88,
        "detail": "LineIconButton · text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 201,
        "detail": "ChoiceChip · bg-[#F3EFFC] text-[#9C94C4] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/icon-button.tsx",
        "line": 13,
        "detail": "TONE_CLASS · text-[#9A82C8] hover:bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/icon-button.tsx",
        "line": 14,
        "detail": "TONE_CLASS · bg-[#F3EFFC] text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/icon-button.tsx",
        "line": 15,
        "detail": "TONE_CLASS · border border-[#ECE4FA] bg-white/80 text-[#9A82C8] shadow-sm backdrop-blur",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/icon-button.tsx",
        "line": 16,
        "detail": "TONE_CLASS · bg-white text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/icon-button.tsx",
        "line": 76,
        "detail": "IconLink · text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 161,
        "detail": "SelectionBar · rounded-full bg-[#9A82C8] px-3.5 py-1 text-xs font-bold text-white disabled:opacity-40",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 176,
        "detail": "SelectionBar · shrink-0 text-xs  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 192,
        "detail": "SelectionBar · rounded-full bg-[#F3EFFC] px-3 py-1 text-xs  text-[#9A82C8] disabled:opacity-40",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-breakdown.tsx",
        "line": 16,
        "detail": "BreakdownToggle · grid size-7 shrink-0 place-items-center rounded-full text-[#9C94C4] transition-colors hover:bg-[#F3EFFC] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/[id]/account-detail-view.tsx",
        "line": 628,
        "detail": "AccountDetailView · shrink-0 text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": [
          "detail"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/[id]/account-detail-view.tsx",
        "line": 635,
        "detail": "AccountDetailView · tabular-nums font-bold text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": [
          "detail"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 418,
        "detail": "TransactionsView · border-[#9A82C8] bg-[#F3EFFC]  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 522,
        "detail": "TransactionsView · shrink-0 text-xs  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 549,
        "detail": "TransactionsView · text-xs  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 269,
        "detail": "Switch · pointer-events-none block h-6 w-11 rounded-full bg-[#DDD5F3] transition-colors peer-checked:bg-[#6F5ED4] peer-focus-visible:ring-2 peer-focus-visible:ring-[#9A82C8] peer-focus-visible:ring-offset-2",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 425,
        "detail": "CategoriesView · border-[#9A82C8] bg-[#F3EFFC]  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": [
          "categories"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 446,
        "detail": "CategoriesView · border-[#9A82C8] bg-[#F3EFFC]  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": [
          "categories"
        ]
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 85,
        "detail": "BADGE_TONE_CLASS · bg-[#F3EFFC] text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "categories",
          "goals",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/sort-controls.tsx",
        "line": 55,
        "detail": "Arrow · text-[#9A82C8] hover:bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "categories",
          "accountTypes"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 666,
        "detail": "CategoriesView · text-xs  text-[#9A82C8] hover:underline",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": [
          "categories"
        ]
      },
      {
        "source": "components/expenses/budget-batch-modal.tsx",
        "line": 103,
        "detail": "BudgetBatchModal · shrink-0 rounded-full bg-[#F3EFFC] px-3.5 py-2 text-xs  text-[#9A82C8] disabled:opacity-40",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/recurring/recurring-view.tsx",
        "line": 366,
        "detail": "RecurringView · rounded-full bg-white px-3 py-1.5 text-xs text-[#9A82C8] disabled:opacity-50",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": [
          "recurring"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 572,
        "detail": "ImportPanel · text-xs  text-[#9A82C8] hover:underline",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "components/expenses/icon-button.tsx",
        "line": 46,
        "detail": "IconButton · text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 18,
        "detail": "#9A82C8",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 72,
        "detail": "not-disabled:hover:bg-[#F3EFFC] not-disabled:hover:text-[#9A82C8]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 55,
        "detail": ".ex-notebook-row:is(a, button):focus-visible, .ex-notebook-row:has(input:focus-visible) · outline: 2px solid var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 55,
        "detail": ".ex-notebook-row:is(a, button):focus-visible, .ex-notebook-row:has(input:focus-visible) · outline: 2px solid var(--ex-brand)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 60,
        "detail": ".ex-notebook-count · color: var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 60,
        "detail": ".ex-notebook-count · color: var(--ex-brand)",
        "kind": "CSS條件來源",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 71,
        "detail": ".ex-mobile-nav a:focus-visible · outline: 2px solid var(--ex-brand, #9A82C8)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 71,
        "detail": ".ex-mobile-nav a:focus-visible · outline: 2px solid var(--ex-brand, #9A82C8)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 81,
        "detail": ".ex-notebook-back · color: var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 81,
        "detail": ".ex-notebook-back · color: var(--ex-brand)",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 83,
        "detail": ".ex-notebook-back:focus-visible · outline: 2px solid var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 83,
        "detail": ".ex-notebook-back:focus-visible · outline: 2px solid var(--ex-brand)",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 92,
        "detail": ".ex-notebook-tabs__option:not([aria-pressed=\"true\"]):hover · color: var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 92,
        "detail": ".ex-notebook-tabs__option:not([aria-pressed=\"true\"]):hover · color: var(--ex-brand)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 94,
        "detail": ".ex-notebook-tabs__option:focus-visible · outline: 2px solid var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 94,
        "detail": ".ex-notebook-tabs__option:focus-visible · outline: 2px solid var(--ex-brand)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 99,
        "detail": ".ex-notebook-item:is(button, a):focus-visible · outline: 2px solid var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 99,
        "detail": ".ex-notebook-item:is(button, a):focus-visible · outline: 2px solid var(--ex-brand)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 123,
        "detail": ".ex-notebook-import-hints li::marker · color: var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 123,
        "detail": ".ex-notebook-import-hints li::marker · color: var(--ex-brand)",
        "kind": "CSS條件來源",
        "pages": [
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 142,
        "detail": ".ex-paper-list__main:focus-visible · outline: 2px solid var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 142,
        "detail": ".ex-paper-list__main:focus-visible · outline: 2px solid var(--ex-brand)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#9A82C833",
    "family": "紫色系",
    "opacity": 20,
    "swatchClass": "bg-[#9A82C833]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "categories",
      "budgets",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 51,
        "detail": "cardShadow · shadow-[0_6px_20px_-8px_rgba(154,130,200,0.2)]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 51,
        "detail": "shadow-[0_6px_20px_-8px_rgba(154,130,200,0.2)]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#9A82C859",
    "family": "紫色系",
    "opacity": 35,
    "swatchClass": "bg-[#9A82C859]",
    "pages": [
      "home",
      "assets",
      "transactions"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/floating-add-button.tsx",
        "line": 57,
        "detail": "FloatingSecondaryButton · fixed right-5 z-20 grid size-11 place-items-center rounded-full border border-[#ECE4FA] bg-white text-[#9A82C8] shadow-[0_8px_20px_-6px_rgba(154,130,200,0.35)] transition-opacity hover:opacity-9",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "transactions"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#9A82C899",
    "family": "紫色系",
    "opacity": 60,
    "swatchClass": "bg-[#9A82C899]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/button.tsx",
        "line": 8,
        "detail": "VARIANT_CLASS · rounded-full text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(154,130,200,0.6)]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 39,
        "detail": "shadow.cta · 0 8px 20px -6px rgba(154,130,200,0.6)",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "assets",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 39,
        "detail": "0 8px 20px -6px rgba(154,130,200,0.6)",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#9B7BD6",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#9B7BD6]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 39,
        "detail": "petTileClass · border-[#9B7BD6] bg-[#F1E7FD]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 260,
        "detail": "ShopTile · absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-[#9B7BD6] text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-bag-modal.tsx",
        "line": 151,
        "detail": "PetBagModal · absolute right-1.5 top-1.5 rounded-full bg-[#9B7BD6] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-redeem-modal.tsx",
        "line": 75,
        "detail": "PetRedeemModal · w-full rounded-2xl border-2 border-[#E3D4F5] bg-white/85 px-4 py-2.5 text-center text-sm font-bold tracking-wider text-[#5B3B8C] outline-none placeholder:font-normal placeholder:tracking-normal placehold",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#A58CC54D",
    "family": "紫色系",
    "opacity": 30,
    "swatchClass": "bg-[#A58CC54D]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 157,
        "detail": "drop-shadow(0 3px 1px #a58cc54d)",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 7,
        "detail": ".ex-page-title-outline · filter: var(--ex-title-outline-shadow, drop-shadow(0 3px 1px #a58cc54d))",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 7,
        "detail": ".ex-page-title-outline · filter: var(--ex-title-outline-shadow, drop-shadow(0 3px 1px #a58cc54d))",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#9C94C4",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#9C94C4]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "goals",
      "recurring",
      "data"
    ],
    "sources": [
      {
        "source": "components/expenses/date-filter-picker.tsx",
        "line": 103,
        "detail": "PeriodNav · grid size-6 shrink-0 place-items-center rounded-full text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 107,
        "detail": "Modal · grid size-8 place-items-center rounded-full text-[#9C94C4] hover:bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 10,
        "detail": "VARIANT_CLASS · rounded-full text-sm  text-[#9C94C4] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 84,
        "detail": "text.muted · text-xs text-[#9C94C4]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 185,
        "detail": "CalendarGrid · text-center text-xs font-medium text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/amount-keypad.tsx",
        "line": 123,
        "detail": "AmountKeypad · mb-1 truncate text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/amount-keypad.tsx",
        "line": 139,
        "detail": "AmountKeypad · shrink-0 text-lg text-[#9C94C4] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 190,
        "detail": "modalTabs.inactive · text-[#9C94C4] hover:text-[#6F5FD6]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 132,
        "detail": "SegmentedControl · bg-[#F3EFFC] text-[#9C94C4] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 133,
        "detail": "SegmentedControl · text-[#9C94C4] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 250,
        "detail": "TransactionModal · text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 83,
        "detail": "text.label · text-xs [.ex-modal_&]:font-medium text-[#9C94C4]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 15,
        "detail": "fieldInputClass · w-full px-4 py-2.5 text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4] focus:border-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/select-field.tsx",
        "line": 58,
        "detail": "SelectField · text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/select-field.tsx",
        "line": 60,
        "detail": "SelectField · size-4 shrink-0 text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 339,
        "detail": "TransactionModal · text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 364,
        "detail": "TransactionModal · text-xs  text-[#9C94C4] hover:text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 81,
        "detail": "AccountPickerModal · block text-xs tabular-nums text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 103,
        "detail": "AccountPickerModal · border-[#ECE4FA] bg-white text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 112,
        "detail": "AccountPickerModal · mt-1 px-1 text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 121,
        "detail": "AccountPickerModal · mt-1 px-1 text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/batch-draft-list.tsx",
        "line": 29,
        "detail": "BatchDraftList · text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 198,
        "detail": "AiComposeModal · text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 235,
        "detail": "AiComposeModal · w-full resize-none rounded-2xl border border-[#ECE4FA] bg-white px-4 py-3 text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4] focus:border-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 89,
        "detail": "text.faint · text-xs text-[#9C94C4]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-draft-list.tsx",
        "line": 78,
        "detail": "AiDraftList · shrink-0 text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 86,
        "detail": "text.kpiLabel · text-sm text-[#9C94C4]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/hidden-amounts.tsx",
        "line": 72,
        "detail": "HiddenAmountsToggle · -my-1 grid size-8 shrink-0 place-items-center rounded-full text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 315,
        "detail": "DashboardView · text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "components/expenses/list-row.tsx",
        "line": 21,
        "detail": "EmptyListCard · p-4 py-6 text-center text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "goals",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/expand-toggle.tsx",
        "line": 29,
        "detail": "ExpandToggle · text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 351,
        "detail": "DashboardView · text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 372,
        "detail": "DashboardView · ml-1 text-sm font-normal text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 471,
        "detail": "DashboardView · text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 510,
        "detail": "DashboardView · text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 88,
        "detail": "text.dateLabel · text-xs  text-[#9C94C4]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/expenses-mobile-nav.tsx",
        "line": 58,
        "detail": "ExpensesMobileNav · text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 68,
        "detail": "OTHER_COLOR · #9C94C4",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 291,
        "detail": "ReportsView · bg-[#F3EFFC] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 393,
        "detail": "ReportsView · bg-[#F3EFFC] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "components/expenses/line-icon-button.tsx",
        "line": 88,
        "detail": "LineIconButton · text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 233,
        "detail": "PillButton · text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 11,
        "detail": "colors.muted · #9C94C4",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 201,
        "detail": "ChoiceChip · bg-[#F3EFFC] text-[#9C94C4] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 343,
        "detail": "AssetTrendChart · block truncate text-[10px] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 80,
        "detail": "YearCompareTable · text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 103,
        "detail": "YearCompareTable · sticky left-0 z-10 px-1 py-2 text-left text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 116,
        "detail": "YearCompareTable · sticky left-0 z-10 px-1 py-2 text-left align-top text-xs font-normal text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 224,
        "detail": "NetTrendChart · block truncate text-[10px] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 123,
        "detail": "TrendBarChart · block truncate text-[10px] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-modal.tsx",
        "line": 171,
        "detail": "AccountModal · mb-2 block text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "assets",
          "detail"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 342,
        "detail": "AssetsView · text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 387,
        "detail": "AssetsView · border-[#ECE4FA] bg-white text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/[id]/account-detail-view.tsx",
        "line": 485,
        "detail": "AccountDetailView · mt-3 w-full rounded-xl border border-[#ECE4FA] py-2 text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": [
          "detail"
        ]
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 142,
        "detail": "SelectionBar · shrink-0 text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 153,
        "detail": "SelectionBar · text-xs  text-[#9C94C4] disabled:opacity-40",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 179,
        "detail": "SelectionBar · truncate text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-breakdown.tsx",
        "line": 16,
        "detail": "BreakdownToggle · grid size-7 shrink-0 place-items-center rounded-full text-[#9C94C4] transition-colors hover:bg-[#F3EFFC] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-breakdown.tsx",
        "line": 41,
        "detail": "TransactionBreakdown · text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 492,
        "detail": "TransactionsView · shrink-0 text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 503,
        "detail": "TransactionsView · w-full bg-transparent text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/goals/goals-view.tsx",
        "line": 225,
        "detail": "GoalsView · ml-1 text-sm font-normal text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "goals"
        ],
        "directPages": [
          "goals"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/goals/goals-view.tsx",
        "line": 238,
        "detail": "GoalsView · mt-2 rounded-xl bg-[#F9F7FE] px-3 py-2 text-left text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "goals"
        ],
        "directPages": [
          "goals"
        ]
      },
      {
        "source": "components/expenses/recurring-rule-modal.tsx",
        "line": 259,
        "detail": "RecurringRuleModal · text-xs  text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/recurring/recurring-view.tsx",
        "line": 358,
        "detail": "RecurringView · rounded-full bg-white px-3 py-1.5 text-xs text-[#9C94C4] disabled:opacity-50",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": [
          "recurring"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/recurring/recurring-view.tsx",
        "line": 508,
        "detail": "RecurringView · ml-1 text-sm font-normal text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": [
          "recurring"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/recurring/recurring-view.tsx",
        "line": 512,
        "detail": "RecurringView · ml-1 text-sm font-normal text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": [
          "recurring"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 485,
        "detail": "ImportPanel · font-bold text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 11,
        "detail": "#9C94C4",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 12,
        "detail": "#9C94C4",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 83,
        "detail": "text-xs [.ex-modal_&]:font-medium text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 84,
        "detail": "text-xs text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 86,
        "detail": "text-sm text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 88,
        "detail": "text-xs  text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 89,
        "detail": "text-xs text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 190,
        "detail": "text-[#9C94C4] hover:text-[#6F5FD6]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 58,
        "detail": ".ex-notebook-row__description · color: #9C94C4",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 58,
        "detail": ".ex-notebook-row__description · color: #9C94C4",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "recurring",
          "trash",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 59,
        "detail": ".ex-notebook-row__chevron · color: #9C94C4",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 59,
        "detail": ".ex-notebook-row__chevron · color: #9C94C4",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 151,
        "detail": ":is(.ex-paper-sublist--connected, .ex-paper-sublist--detail) .ex-paper-list__meta · color: var(--ex-faint, #9C94C4)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 151,
        "detail": ":is(.ex-paper-sublist--connected, .ex-paper-sublist--detail) .ex-paper-list__meta · color: var(--ex-faint, #9C94C4)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "categories",
          "budgets",
          "accountTypes",
          "trash"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#AB8BD9",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#AB8BD9]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 20,
        "detail": ".ex-notebook-sheet__rings · background: radial-gradient(ellipse 8px 5px at 9px 7px, #f7f0ff 0 45%, #ab8bd9 48% 72%, white 75% 96%, transparent 100%) 0 0 / 18px 55px repeat-y",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 20,
        "detail": ".ex-notebook-sheet__rings · background: radial-gradient(ellipse 8px 5px at 9px 7px, #f7f0ff 0 45%, #ab8bd9 48% 72%, white 75% 96%, transparent 100%) 0 0 / 18px 55px repeat-y",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#8A7CEE",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#8A7CEE]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 19,
        "detail": "colors.brandLight · #8A7CEE",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 19,
        "detail": "#8A7CEE",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#B585F0",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#B585F0]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 196,
        "detail": "categoryColorHex · #B585F0",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#B29BDC",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#B29BDC]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 15,
        "detail": ".ex-notebook-sheet::before · border: 2px solid #b29bdc",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 15,
        "detail": ".ex-notebook-sheet::before · border: 2px solid #b29bdc",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 93,
        "detail": ".ex-notebook-tabs__option[aria-pressed=\"true\"] · box-shadow: 0 0 0 1px #b29bdc, inset 0 0 0 1px #ffffff8a",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 93,
        "detail": ".ex-notebook-tabs__option[aria-pressed=\"true\"] · box-shadow: 0 0 0 1px #b29bdc, inset 0 0 0 1px #ffffff8a",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#B9A8CF",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#B9A8CF]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 156,
        "detail": "PetModalButton · #B9A8CF",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#B9A3D6",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#B9A3D6]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-signin-modal.tsx",
        "line": 22,
        "detail": "DayTile · text-[#B9A3D6]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#C193E8",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#C193E8]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 189,
        "detail": "categoryColorHex · #C193E8",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#B9A6D6",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#B9A6D6]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-redeem-modal.tsx",
        "line": 75,
        "detail": "PetRedeemModal · w-full rounded-2xl border-2 border-[#E3D4F5] bg-white/85 px-4 py-2.5 text-center text-sm font-bold tracking-wider text-[#5B3B8C] outline-none placeholder:font-normal placeholder:tracking-normal placehold",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#BCA5DA",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#BCA5DA]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 3,
        "detail": ".ex-notebook-skin main, .ex-paper-skin main · scrollbar-color: #bca5da #efe6fa",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 3,
        "detail": ".ex-notebook-skin main, .ex-paper-skin main · scrollbar-color: #bca5da #efe6fa",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#B38CFF",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#B38CFF]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 20,
        "detail": "colors.primaryEnd · #B38CFF",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 20,
        "detail": "#B38CFF",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#C9A8E8",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#C9A8E8]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-help-modal.tsx",
        "line": 37,
        "detail": "HelpRow · flex items-center gap-3 rounded-2xl border-2 border-[#C9A8E8] bg-white/70 px-3 py-2.5",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#C3AEE4",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#C3AEE4]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 156,
        "detail": "PetModalButton · #C3AEE4",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#C7AEE8",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#C7AEE8]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-help-modal.tsx",
        "line": 63,
        "detail": "PetHelpModal · pb-4 text-lg text-[#C7AEE8]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-help-modal.tsx",
        "line": 65,
        "detail": "PetHelpModal · pb-4 text-lg text-[#C7AEE8]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#C8B4E6",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#C8B4E6]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 72,
        "detail": ".ex-notebook-nav · box-shadow: 0 0 0 1px #c8b4e6, 0 -3px 14px #8765ac1f",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 72,
        "detail": ".ex-notebook-nav · box-shadow: 0 0 0 1px #c8b4e6, 0 -3px 14px #8765ac1f",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#C6B0EF",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#C6B0EF]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 22,
        "detail": ".ex-notebook-sheet__indexes i · background: #c6b0ef",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 22,
        "detail": ".ex-notebook-sheet__indexes i · background: #c6b0ef",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#A9A5FF",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#A9A5FF]",
    "pages": [
      "home",
      "reports",
      "assets",
      "goals",
      "recurring"
    ],
    "directPages": [
      "home",
      "assets"
    ],
    "sources": [
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 493,
        "detail": "DashboardView · bg-[#A9A5FF]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "lib/expenses/categories.ts",
        "line": 180,
        "detail": "categoryColorHex.a · #A9A5FF",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "lib/expenses/categories.ts",
        "line": 180,
        "detail": "categoryColorHex · #A9A5FF",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 347,
        "detail": "AssetsView · bg-[#A9A5FF]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "components/expenses/progress-bar.tsx",
        "line": 9,
        "detail": "ProgressBar · bg-[#A9A5FF]",
        "kind": "頁面或元件",
        "pages": [
          "goals",
          "recurring"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#C7BFE6",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#C7BFE6]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail"
    ],
    "directPages": [
      "reports",
      "transactions"
    ],
    "sources": [
      {
        "source": "components/expenses/button.tsx",
        "line": 11,
        "detail": "VARIANT_CLASS · rounded-xl border border-dashed border-[#C7BFE6] text-sm  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 176,
        "detail": "OptionChip · border-dashed border-[#C7BFE6] text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 354,
        "detail": "TransactionModal · rounded-xl border border-dashed border-[#C7BFE6] px-4 py-2 text-xs  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/batch-draft-list.tsx",
        "line": 40,
        "detail": "BatchDraftList · rounded-xl border border-dashed border-[#C7BFE6] py-2.5 text-sm  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/floating-add-button.tsx",
        "line": 57,
        "detail": "FloatingSecondaryButton · fixed right-5 z-20 grid size-11 place-items-center rounded-full border border-[#ECE4FA] bg-white text-[#9A82C8] shadow-[0_8px_20px_-6px_rgba(154,130,200,0.35)] transition-opacity hover:opacity-9",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/list-row.tsx",
        "line": 46,
        "detail": "ListItem · shrink-0 text-[#C7BFE6]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/line-icon-button.tsx",
        "line": 87,
        "detail": "LineIconButton · transition-colors disabled:text-[#C7BFE6]",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 763,
        "detail": "ReportsView · text-[10px] text-[#C7BFE6] transition-transform",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 216,
        "detail": "SelectionDot · border-[#C7BFE6] bg-white",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 437,
        "detail": "TransactionsView · shrink-0 text-[#C7BFE6]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      }
    ]
  },
  {
    "hex": "#D5C2EB",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#D5C2EB]",
    "pages": [
      "reports",
      "assets",
      "detail",
      "transactions",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 81,
        "detail": ".ex-notebook-back · box-shadow: 0 0 0 1px var(--ex-line), 0 3px 0 #d5c2eb",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 81,
        "detail": ".ex-notebook-back · box-shadow: 0 0 0 1px var(--ex-line), 0 3px 0 #d5c2eb",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#D5C7ED",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#D5C7ED]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 66,
        "detail": "controlSurface · rounded-full border border-[var(--ex-line,#D5C7ED)] bg-white",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 66,
        "detail": "rounded-full border border-[var(--ex-line,#D5C7ED)] bg-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 139,
        "detail": "#D5C7ED",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 37,
        "detail": ".ex-notebook-label--plain, .ex-settings .ex-notebook-section__heading .ex-notebook-label:not(.ex-notebook-label--bookmark) · border: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 37,
        "detail": ".ex-notebook-label--plain, .ex-settings .ex-notebook-section__heading .ex-notebook-label:not(.ex-notebook-label--bookmark) · border: 1px solid var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "settings",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 37,
        "detail": ".ex-notebook-label--plain, .ex-settings .ex-notebook-section__heading .ex-notebook-label:not(.ex-notebook-label--bookmark) · box-shadow: 2px 2px 0 var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 37,
        "detail": ".ex-notebook-label--plain, .ex-settings .ex-notebook-section__heading .ex-notebook-label:not(.ex-notebook-label--bookmark) · box-shadow: 2px 2px 0 var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "settings",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 42,
        "detail": ".ex-notebook-label--bookmark · filter: drop-shadow(2px 2px 0 var(--ex-line))",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 42,
        "detail": ".ex-notebook-label--bookmark · filter: drop-shadow(2px 2px 0 var(--ex-line))",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "settings",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 44,
        "detail": ".ex-notebook-label--bookmark::before · background: var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 44,
        "detail": ".ex-notebook-label--bookmark::before · background: var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "settings",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 51,
        "detail": ".ex-notebook-list, .ex-paper-surface · border: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 51,
        "detail": ".ex-notebook-list, .ex-paper-surface · border: 1px solid var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 53,
        "detail": ".ex-notebook-list > .ex-notebook-row + .ex-notebook-row · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 53,
        "detail": ".ex-notebook-list > .ex-notebook-row + .ex-notebook-row · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 69,
        "detail": ".ex-mobile-nav · border-top: var(--ex-nav-line-width, 3px) solid var(--ex-line, #ECE4FA)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 69,
        "detail": ".ex-mobile-nav · border-top: var(--ex-nav-line-width, 3px) solid var(--ex-line, #ECE4FA)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 81,
        "detail": ".ex-notebook-back · box-shadow: 0 0 0 1px var(--ex-line), 0 3px 0 #d5c2eb",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 81,
        "detail": ".ex-notebook-back · box-shadow: 0 0 0 1px var(--ex-line), 0 3px 0 #d5c2eb",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 88,
        "detail": ".ex-notebook-toolbar[data-stuck=\"true\"] · box-shadow: 0 3px 0 var(--ex-line), 0 7px 12px -8px #7e659c4d",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 88,
        "detail": ".ex-notebook-toolbar[data-stuck=\"true\"] · box-shadow: 0 3px 0 var(--ex-line), 0 7px 12px -8px #7e659c4d",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 89,
        "detail": ".ex-notebook-tabs · border: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 89,
        "detail": ".ex-notebook-tabs · border: 1px solid var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 104,
        "detail": ".ex-notebook-subitems · border: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 105,
        "detail": ".ex-notebook-subitems > div + div · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 111,
        "detail": ".ex-notebook-card · border: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 111,
        "detail": ".ex-notebook-card · border: 1px solid var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "recurring",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 119,
        "detail": ".ex-notebook-data-summary · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 119,
        "detail": ".ex-notebook-data-summary · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 119,
        "detail": ".ex-notebook-data-summary · border-bottom: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 119,
        "detail": ".ex-notebook-data-summary · border-bottom: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 130,
        "detail": ".ex-paper-list--embedded · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 130,
        "detail": ".ex-paper-list--embedded · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "goals",
          "recurring",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 134,
        "detail": ".ex-paper-list > * + * · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 134,
        "detail": ".ex-paper-list > * + * · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "goals",
          "recurring",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 143,
        "detail": ".ex-paper-section · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 143,
        "detail": ".ex-paper-section · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 144,
        "detail": ".ex-paper-sublist · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 144,
        "detail": ".ex-paper-sublist · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "categories",
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 145,
        "detail": ".ex-paper-sublist > * + * · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 145,
        "detail": ".ex-paper-sublist > * + * · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "categories",
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 147,
        "detail": ".ex-paper-sublist--connected · border-left: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 147,
        "detail": ".ex-paper-sublist--connected · border-left: 1px solid var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 152,
        "detail": ".ex-paper-breakdown · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 152,
        "detail": ".ex-paper-breakdown · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 192,
        "detail": ".ex-pet-os__body · border: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 192,
        "detail": ".ex-pet-os__body · border: 1px solid var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 193,
        "detail": ".ex-pet-os__body::after · border-top: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 193,
        "detail": ".ex-pet-os__body::after · border-top: 1px solid var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 193,
        "detail": ".ex-pet-os__body::after · border-right: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 193,
        "detail": ".ex-pet-os__body::after · border-right: 1px solid var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#D8CCEB",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#D8CCEB]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 152,
        "detail": "PetModalButton · linear-gradient(180deg, #E8DEF4, #D8CCEB)",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#D8C9EF",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#D8C9EF]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 15,
        "detail": ".ex-notebook-sheet::before · background: #d8c9ef",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 15,
        "detail": ".ex-notebook-sheet::before · background: #d8c9ef",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#DED1F1",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#DED1F1]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 170,
        "detail": "0 3px 0 #DED1F1, 0 7px 14px -9px #7E659C4D",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 51,
        "detail": ".ex-notebook-list, .ex-paper-surface · box-shadow: var(--ex-list-shadow)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 51,
        "detail": ".ex-notebook-list, .ex-paper-surface · box-shadow: var(--ex-list-shadow)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 89,
        "detail": ".ex-notebook-tabs · box-shadow: 0 2px 0 #ded1f1",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 89,
        "detail": ".ex-notebook-tabs · box-shadow: 0 2px 0 #ded1f1",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 104,
        "detail": ".ex-notebook-subitems · box-shadow: 0 3px 0 #ded1f1",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 111,
        "detail": ".ex-notebook-card · box-shadow: 0 3px 0 #ded1f1",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 111,
        "detail": ".ex-notebook-card · box-shadow: 0 3px 0 #ded1f1",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "recurring",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 192,
        "detail": ".ex-pet-os__body · box-shadow: 2px 3px 0 #DED1F1",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 192,
        "detail": ".ex-pet-os__body · box-shadow: 2px 3px 0 #DED1F1",
        "kind": "CSS條件來源",
        "pages": [
          "home"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#DCD5F0",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#DCD5F0]",
    "pages": [
      "categories",
      "accountTypes"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/sort-controls.tsx",
        "line": 55,
        "detail": "Arrow · text-[#DCD5F0]",
        "kind": "頁面或元件",
        "pages": [
          "categories",
          "accountTypes"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#DDD5F3",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#DDD5F3]",
    "pages": [
      "settings"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/button.tsx",
        "line": 269,
        "detail": "Switch · pointer-events-none block h-6 w-11 rounded-full bg-[#DDD5F3] transition-colors peer-checked:bg-[#6F5ED4] peer-focus-visible:ring-2 peer-focus-visible:ring-[#9A82C8] peer-focus-visible:ring-offset-2",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#DDD6F3",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#DDD6F3]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/date-filter-picker.tsx",
        "line": 103,
        "detail": "PeriodNav · disabled:pointer-events-none disabled:text-[#DDD6F3]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 123,
        "detail": "YearCompareTable · text-[#DDD6F3]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 142,
        "detail": "YearCompareTable · text-[#DDD6F3]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#E3D4F5",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#E3D4F5]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 113,
        "detail": "PetShopModal · flex flex-col gap-2 rounded-2xl border-2 border-[#E3D4F5] bg-white/85 p-2",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 116,
        "detail": "PetShopModal · size-9 shrink-0 rounded-lg border border-[#E3D4F5]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 39,
        "detail": "petTileClass · border-[#E3D4F5] bg-white/85",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 50,
        "detail": "petThumbClass · aspect-square w-full rounded-xl border border-[#E3D4F5]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-buy-result-modal.tsx",
        "line": 44,
        "detail": "PetBuyResultModal · size-16 shrink-0 rounded-xl border-2 border-[#E3D4F5]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-bag-modal.tsx",
        "line": 91,
        "detail": "PetBagModal · grid aspect-[16/9] w-full place-items-center rounded-2xl border-2 border-[#E3D4F5] p-2",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-redeem-modal.tsx",
        "line": 75,
        "detail": "PetRedeemModal · w-full rounded-2xl border-2 border-[#E3D4F5] bg-white/85 px-4 py-2.5 text-center text-sm font-bold tracking-wider text-[#5B3B8C] outline-none placeholder:font-normal placeholder:tracking-normal placehold",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#E8DEF4",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#E8DEF4]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 152,
        "detail": "PetModalButton · linear-gradient(180deg, #E8DEF4, #D8CCEB)",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#E9DDFA",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#E9DDFA]",
    "pages": [
      "settings"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 60,
        "detail": ".ex-notebook-count · background: #e9ddfa",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 60,
        "detail": ".ex-notebook-count · background: #e9ddfa",
        "kind": "CSS條件來源",
        "pages": [
          "settings"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#ECE4FA",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#ECE4FA]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [
      "assets",
      "detail",
      "transactions",
      "categories"
    ],
    "sources": [
      {
        "source": "components/expenses/modal.tsx",
        "line": 101,
        "detail": "Modal · flex shrink-0 items-center justify-between border-b border-[#ECE4FA] px-5 py-4",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 128,
        "detail": "Modal · shrink-0 border-t border-[#ECE4FA] px-5 py-3",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 130,
        "detail": "Modal · flex shrink-0 items-center justify-between gap-2 border-t border-[#ECE4FA] px-5 py-4",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/amount-keypad.tsx",
        "line": 56,
        "detail": "KeyButton · border border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 179,
        "detail": "OptionChip · border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 59,
        "detail": "panel · rounded-[var(--ex-list-radius,1rem)] border border-[var(--ex-line,#ECE4FA)] bg-white",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 304,
        "detail": "TransactionModal · flex flex-col gap-2 rounded-2xl border border-[#ECE4FA] p-3",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 74,
        "detail": "AccountPickerModal · border-[#ECE4FA] bg-white",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 103,
        "detail": "AccountPickerModal · border-[#ECE4FA] bg-white text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/batch-draft-list.tsx",
        "line": 27,
        "detail": "BatchDraftList · flex flex-col gap-2.5 rounded-2xl border border-[#ECE4FA] p-3",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/floating-add-button.tsx",
        "line": 57,
        "detail": "FloatingSecondaryButton · fixed right-5 z-20 grid size-11 place-items-center rounded-full border border-[#ECE4FA] bg-white text-[#9A82C8] shadow-[0_8px_20px_-6px_rgba(154,130,200,0.35)] transition-opacity hover:opacity-9",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 235,
        "detail": "AiComposeModal · w-full resize-none rounded-2xl border border-[#ECE4FA] bg-white px-4 py-3 text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4] focus:border-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 240,
        "detail": "AiComposeModal · flex flex-col gap-1.5 rounded-2xl border border-[#ECE4FA] bg-[#FBF9FE] px-4 py-3",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 270,
        "detail": "AiComposeModal · flex flex-col gap-1.5 rounded-2xl border border-[#ECE4FA] bg-[#FBF9FE] px-4 py-3",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/list-row.tsx",
        "line": 10,
        "detail": "ListCard · flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA] bg-white",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "goals",
          "recurring",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 13,
        "detail": "colors.border · #ECE4FA",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "recurring",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/date-filter-picker.tsx",
        "line": 226,
        "detail": "DateFilterPicker · flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA]",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/compare-picker.tsx",
        "line": 55,
        "detail": "ComparePicker · flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 387,
        "detail": "AssetsView · border-[#ECE4FA] bg-white text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "components/expenses/icon-button.tsx",
        "line": 15,
        "detail": "TONE_CLASS · border border-[#ECE4FA] bg-white/80 text-[#9A82C8] shadow-sm backdrop-blur",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/[id]/account-detail-view.tsx",
        "line": 485,
        "detail": "AccountDetailView · mt-3 w-full rounded-xl border border-[#ECE4FA] py-2 text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": [
          "detail"
        ]
      },
      {
        "source": "components/expenses/reconcile-modal.tsx",
        "line": 82,
        "detail": "ReconcileModal · mt-3 border-t border-[#ECE4FA] pt-3 text-sm",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-breakdown.tsx",
        "line": 40,
        "detail": "TransactionBreakdown · border-[#ECE4FA]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 418,
        "detail": "TransactionsView · border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 425,
        "detail": "CategoriesView · border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": [
          "categories"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 446,
        "detail": "CategoriesView · border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": [
          "categories"
        ]
      },
      {
        "source": "components/expenses/budget-batch-modal.tsx",
        "line": 110,
        "detail": "BudgetBatchModal · flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA] bg-white",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 13,
        "detail": "#ECE4FA",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 59,
        "detail": "rounded-[var(--ex-list-radius,1rem)] border border-[var(--ex-line,#ECE4FA)] bg-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#EFE4FB",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#EFE4FB]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 155,
        "detail": "PetModalButton · linear-gradient(180deg, #FFFFFF, #EFE4FB)",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#EFE5FB",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#EFE5FB]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 126,
        "detail": "#EFE5FB",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 2,
        "detail": ".ex-notebook-skin, .ex-paper-skin, .ex-paper-panel · background-color: var(--ex-cover)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 2,
        "detail": ".ex-notebook-skin, .ex-paper-skin, .ex-paper-panel · background-color: var(--ex-cover)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#EFE6FA",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#EFE6FA]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 3,
        "detail": ".ex-notebook-skin main, .ex-paper-skin main · scrollbar-color: #bca5da #efe6fa",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 3,
        "detail": ".ex-notebook-skin main, .ex-paper-skin main · scrollbar-color: #bca5da #efe6fa",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#EDE6FB",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#EDE6FB]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/icon-img.tsx",
        "line": 48,
        "detail": "IconImg · absolute inset-0 animate-pulse rounded-lg bg-[#EDE6FB]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#EDE6FBF2",
    "family": "紫色系",
    "opacity": 95,
    "swatchClass": "bg-[#EDE6FBF2]",
    "pages": [
      "reports",
      "detail",
      "transactions",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "trash",
      "drafts"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/sticky-toolbar.tsx",
        "line": 79,
        "detail": "StickyToolbar · -mx-4 -my-4 px-4 py-3 data-[stuck=true]:bg-[#EDE6FB]/95 data-[stuck=true]:backdrop-blur-sm",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#EFE9FB",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#EFE9FB]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/expenses-mobile-shell.tsx",
        "line": 31,
        "detail": "ExpensesMobileShell · flex min-h-dvh justify-center bg-[#EFE9FB] px-0 py-0 sm:px-4 sm:py-6",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F1E7FD",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#F1E7FD]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 134,
        "detail": "PetShopModal · min-w-8 rounded-full bg-[#F1E7FD] px-2 py-1 text-xs font-bold tabular-nums text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 39,
        "detail": "petTileClass · border-[#9B7BD6] bg-[#F1E7FD]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#EFEAFC",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#EFEAFC]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "budgets",
      "goals",
      "recurring",
      "data",
      "draftDetail"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/calendar.tsx",
        "line": 73,
        "detail": "YearGrid · text-[#4A3B7C] hover:bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 100,
        "detail": "MonthGrid · rounded-full px-3 py-1 text-base font-medium text-[#4A3B7C] hover:bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 115,
        "detail": "MonthGrid · bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 115,
        "detail": "MonthGrid · text-[#4A3B7C] hover:bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 156,
        "detail": "CalendarHeader · rounded-full px-2 py-1 text-base font-medium text-[#4A3B7C] hover:bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 160,
        "detail": "CalendarHeader · rounded-full px-2 py-1 text-base font-medium text-[#4A3B7C] hover:bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 200,
        "detail": "dayButtonClass · bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 200,
        "detail": "dayButtonClass · text-[#4A3B7C] hover:bg-[#EFEAFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 17,
        "detail": "#EFEAFC",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F2EEFA",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#F2EEFA]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "categories",
      "budgets",
      "goals",
      "recurring",
      "trash",
      "drafts",
      "draftDetail",
      "data"
    ],
    "directPages": [
      "data"
    ],
    "sources": [
      {
        "source": "components/expenses/list-row.tsx",
        "line": 10,
        "detail": "ListCard · flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA] bg-white",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "goals",
          "recurring",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/date-filter-picker.tsx",
        "line": 226,
        "detail": "DateFilterPicker · flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA]",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/compare-picker.tsx",
        "line": 55,
        "detail": "ComparePicker · flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 100,
        "detail": "YearCompareTable · border-b border-[#F2EEFA]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 115,
        "detail": "YearCompareTable · border-b border-[#F2EEFA]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-breakdown.tsx",
        "line": 29,
        "detail": "TransactionBreakdown · border-t border-[#F2EEFA] bg-[#F9F7FE] px-3 py-2.5",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/budget-batch-modal.tsx",
        "line": 110,
        "detail": "BudgetBatchModal · flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA] bg-white",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 501,
        "detail": "ImportPanel · mt-2 flex flex-col divide-y divide-[#F2EEFA]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 14,
        "detail": "#F2EEFA",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F3EFFC",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#F3EFFC]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [
      "home",
      "reports",
      "assets",
      "transactions",
      "categories"
    ],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 72,
        "detail": "controlHover · not-disabled:hover:bg-[#F3EFFC] not-disabled:hover:text-[#9A82C8]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 107,
        "detail": "Modal · grid size-8 place-items-center rounded-full text-[#9C94C4] hover:bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 151,
        "detail": "CalendarHeader · grid size-8 shrink-0 place-items-center rounded-full text-[#9A82C8] hover:bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 171,
        "detail": "CalendarHeader · grid size-8 shrink-0 place-items-center rounded-full text-[#9A82C8] hover:bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/amount-keypad.tsx",
        "line": 56,
        "detail": "KeyButton · bg-[#F3EFFC] text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 188,
        "detail": "modalTabs.surface · rounded-full bg-[#F3EFFC] p-1",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 132,
        "detail": "SegmentedControl · bg-[#F3EFFC] text-[#9C94C4] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/icon-avatar.tsx",
        "line": 42,
        "detail": "IconAvatar · bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/option-grid.tsx",
        "line": 78,
        "detail": "OptionGrid · bg-[#F3EFFC] text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/option-grid.tsx",
        "line": 94,
        "detail": "OptionGrid · bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 74,
        "detail": "AccountPickerModal · border-[#9A82C8] bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 103,
        "detail": "AccountPickerModal · border-[#9A82C8] bg-[#F3EFFC]  text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/list-progress-row.tsx",
        "line": 51,
        "detail": "ListProgressRow · h-2 flex-1 overflow-hidden rounded-full bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 383,
        "detail": "DashboardView · rounded-full bg-[#F3EFFC] px-2 py-0.5 text-[11px]  tabular-nums text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 291,
        "detail": "ReportsView · bg-[#F3EFFC] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 393,
        "detail": "ReportsView · bg-[#F3EFFC] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "components/expenses/date-range-picker-modal.tsx",
        "line": 126,
        "detail": "DateRangePickerModal · absolute bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/donut-chart.tsx",
        "line": 25,
        "detail": "DonutChart · #F3EFFC",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 201,
        "detail": "ChoiceChip · bg-[#F3EFFC] text-[#9C94C4] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 307,
        "detail": "AssetTrendChart · bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 189,
        "detail": "NetTrendChart · bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 90,
        "detail": "TrendBarChart · bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 98,
        "detail": "TrendBarChart · flex w-full flex-col-reverse gap-px overflow-hidden rounded-t-md bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 345,
        "detail": "AssetsView · mt-2 h-2 overflow-hidden rounded-full bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "components/expenses/icon-button.tsx",
        "line": 13,
        "detail": "TONE_CLASS · text-[#9A82C8] hover:bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/icon-button.tsx",
        "line": 14,
        "detail": "TONE_CLASS · bg-[#F3EFFC] text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 192,
        "detail": "SelectionBar · rounded-full bg-[#F3EFFC] px-3 py-1 text-xs  text-[#9A82C8] disabled:opacity-40",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-breakdown.tsx",
        "line": 16,
        "detail": "BreakdownToggle · grid size-7 shrink-0 place-items-center rounded-full text-[#9C94C4] transition-colors hover:bg-[#F3EFFC] hover:text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 418,
        "detail": "TransactionsView · border-[#9A82C8] bg-[#F3EFFC]  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 425,
        "detail": "CategoriesView · border-[#9A82C8] bg-[#F3EFFC]  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": [
          "categories"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 446,
        "detail": "CategoriesView · border-[#9A82C8] bg-[#F3EFFC]  text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": [
          "categories"
        ]
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 85,
        "detail": "BADGE_TONE_CLASS · bg-[#F3EFFC] text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "categories",
          "goals",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/sort-controls.tsx",
        "line": 55,
        "detail": "Arrow · text-[#9A82C8] hover:bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "categories",
          "accountTypes"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/budget-batch-modal.tsx",
        "line": 103,
        "detail": "BudgetBatchModal · shrink-0 rounded-full bg-[#F3EFFC] px-3.5 py-2 text-xs  text-[#9A82C8] disabled:opacity-40",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/progress-bar.tsx",
        "line": 12,
        "detail": "ProgressBar · h-2 overflow-hidden rounded-full bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "goals",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 16,
        "detail": "#F3EFFC",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 72,
        "detail": "not-disabled:hover:bg-[#F3EFFC] not-disabled:hover:text-[#9A82C8]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 188,
        "detail": "rounded-full bg-[#F3EFFC] p-1",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 54,
        "detail": ".ex-notebook-row:is(a, button):not(:disabled):hover, .ex-notebook-row:has(input:not(:disabled)):hover · background: var(--ex-hover)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 54,
        "detail": ".ex-notebook-row:is(a, button):not(:disabled):hover, .ex-notebook-row:has(input:not(:disabled)):hover · background: var(--ex-hover)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 81,
        "detail": ".ex-notebook-back · background: var(--ex-hover)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 81,
        "detail": ".ex-notebook-back · background: var(--ex-hover)",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 92,
        "detail": ".ex-notebook-tabs__option:not([aria-pressed=\"true\"]):hover · background: var(--ex-hover)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 92,
        "detail": ".ex-notebook-tabs__option:not([aria-pressed=\"true\"]):hover · background: var(--ex-hover)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 98,
        "detail": ".ex-notebook-item:is(button, a):not(:disabled):hover · background: var(--ex-hover)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 98,
        "detail": ".ex-notebook-item:is(button, a):not(:disabled):hover · background: var(--ex-hover)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 108,
        "detail": ".ex-notebook-category__add · background: var(--ex-hover)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 108,
        "detail": ".ex-notebook-category__add · background: var(--ex-hover)",
        "kind": "CSS條件來源",
        "pages": [
          "categories"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 141,
        "detail": ".ex-paper-list__row--actions:has(button:not(:disabled)):hover · background: var(--ex-hover)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 141,
        "detail": ".ex-paper-list__row--actions:has(button:not(:disabled)):hover · background: var(--ex-hover)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#8A1E508C",
    "family": "粉色系",
    "opacity": 55,
    "swatchClass": "bg-[#8A1E508C]",
    "pages": [
      "pet"
    ],
    "directPages": [
      "pet"
    ],
    "sources": [
      {
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 356,
        "detail": "PetView · 0 1px 2px rgba(138,30,80,0.55)",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": [
          "pet"
        ]
      }
    ]
  },
  {
    "hex": "#B23A6F",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#B23A6F]",
    "pages": [
      "pet"
    ],
    "directPages": [
      "pet"
    ],
    "sources": [
      {
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 363,
        "detail": "PetView · absolute inset-0 grid place-items-center text-[9px] font-bold tabular-nums text-[#B23A6F]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": [
          "pet"
        ]
      }
    ]
  },
  {
    "hex": "#BB4C7B",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#BB4C7B]",
    "pages": [
      "settings"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 62,
        "detail": ".ex-notebook-count--notice · color: #bb4c7b",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 62,
        "detail": ".ex-notebook-count--notice · color: #bb4c7b",
        "kind": "CSS條件來源",
        "pages": [
          "settings"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#C9437C",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#C9437C]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 156,
        "detail": "PetModalButton · #C9437C",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#D1517E",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#D1517E]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "draftDetail",
      "settings",
      "pet",
      "trash",
      "drafts"
    ],
    "directPages": [
      "home",
      "reports",
      "assets",
      "detail",
      "data"
    ],
    "sources": [
      {
        "source": "components/expenses/modal.tsx",
        "line": 224,
        "detail": "ModalFooter · text-[#D1517E] hover:text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 261,
        "detail": "ModalFooter · #D1517E",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 33,
        "detail": "RequiredMark · ml-0.5 text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/amount-keypad.tsx",
        "line": 70,
        "detail": "AMOUNT_COLOR · #D1517E",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 314,
        "detail": "TransactionModal · shrink-0 text-xs  text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 364,
        "detail": "TransactionModal · text-xs  text-[#9C94C4] hover:text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/batch-draft-list.tsx",
        "line": 31,
        "detail": "BatchDraftList · text-xs  text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/category-batch-modal.tsx",
        "line": 148,
        "detail": "CategoryBatchModal · text-xs text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "categories",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 283,
        "detail": "AiComposeModal · text-[#D1517E] hover:text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 325,
        "detail": "AiComposeModal · rounded-2xl bg-[#FDEEF0] px-4 py-3 text-xs leading-relaxed text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-key-modal.tsx",
        "line": 42,
        "detail": "AiKeyModalBody · text-xs  text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/confirm-modal.tsx",
        "line": 86,
        "detail": "ConfirmModal · #D1517E",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 380,
        "detail": "DashboardView · rounded-full bg-[#FDEEF0] px-2 py-0.5 text-[11px] font-bold text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 387,
        "detail": "DashboardView · text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 406,
        "detail": "DashboardView · text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 407,
        "detail": "DashboardView · bg-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "components/expenses/kpi-card.tsx",
        "line": 15,
        "detail": "KPI_NEGATIVE · #D1517E",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "assets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 23,
        "detail": "colors.negative · #D1517E",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 876,
        "detail": "ReportsView · shrink-0 tabular-nums text-sm  text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 255,
        "detail": "AssetsView · text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "components/expenses/account-modal.tsx",
        "line": 200,
        "detail": "AccountModal · text-xs text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "assets",
          "detail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-type-batch-modal.tsx",
        "line": 130,
        "detail": "AccountTypeBatchModal · text-xs text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "assets",
          "detail",
          "accountTypes"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 347,
        "detail": "AssetsView · bg-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 387,
        "detail": "AssetsView · border-[#D1517E] bg-[#FDEEF0] text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/[id]/account-detail-view.tsx",
        "line": 467,
        "detail": "AccountDetailView · text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": [
          "detail"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/[id]/account-detail-view.tsx",
        "line": 480,
        "detail": "AccountDetailView · tabular-nums text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": [
          "detail"
        ]
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 56,
        "detail": "dangerText · text-[#D1517E]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-breakdown.tsx",
        "line": 34,
        "detail": "TransactionBreakdown · text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/category-modal.tsx",
        "line": 109,
        "detail": "CategoryModal · text-xs text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 84,
        "detail": "BADGE_TONE_CLASS · bg-[#FDEEF0] text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "categories",
          "goals",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-type-modal.tsx",
        "line": 70,
        "detail": "AccountTypeModal · text-xs text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "accountTypes"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/recurring-rule-modal.tsx",
        "line": 297,
        "detail": "RecurringRuleModal · rounded-2xl bg-[#FDEEF0] px-4 py-3 text-xs leading-relaxed text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 490,
        "detail": "ImportPanel · font-bold text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 500,
        "detail": "ImportPanel · text-sm font-bold text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 586,
        "detail": "ImportPanel · text-sm text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "components/expenses/pet-redeem-modal.tsx",
        "line": 78,
        "detail": "PetRedeemModal · text-center text-xs  text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 23,
        "detail": "#D1517E",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 56,
        "detail": "text-[#D1517E]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 65,
        "detail": ".ex-notebook-section--danger .ex-notebook-row__title · color: var(--ex-danger)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 65,
        "detail": ".ex-notebook-section--danger .ex-notebook-row__title · color: var(--ex-danger)",
        "kind": "CSS條件來源",
        "pages": [
          "settings",
          "accountTypes",
          "data"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#ED5C9B",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#ED5C9B]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 154,
        "detail": "PetModalButton · linear-gradient(180deg, #FF9ECB, #ED5C9B)",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#EC7BB5",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#EC7BB5]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 197,
        "detail": "categoryColorHex · #EC7BB5",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F38CAF",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#F38CAF]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 182,
        "detail": "categoryColorHex.c · #F38CAF",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "lib/expenses/categories.ts",
        "line": 182,
        "detail": "categoryColorHex · #F38CAF",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#EE97E2",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#EE97E2]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 190,
        "detail": "categoryColorHex · #EE97E2",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FF9ECB",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#FF9ECB]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 154,
        "detail": "PetModalButton · linear-gradient(180deg, #FF9ECB, #ED5C9B)",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#EFB9DC",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#EFB9DC]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 24,
        "detail": ".ex-notebook-sheet__indexes i:nth-child(3) · background: #efb9dc",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 24,
        "detail": ".ex-notebook-sheet__indexes i:nth-child(3) · background: #efb9dc",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F8D4E8",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#F8D4E8]",
    "pages": [
      "home",
      "settings"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 11,
        "detail": ".ex-settings__header::after · background-color: #f8d4e8",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 11,
        "detail": ".ex-settings__header::after · background-color: #f8d4e8",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "settings"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F3E7F3",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#F3E7F3]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 35,
        "detail": "gradient.page · linear-gradient(180deg, #F9F4FA 0%, #F3E7F3 45%, #F3EEFF 100%)",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 35,
        "detail": "linear-gradient(180deg, #F9F4FA 0%, #F3E7F3 45%, #F3EEFF 100%)",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FCE2EF",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#FCE2EF]",
    "pages": [
      "settings"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 62,
        "detail": ".ex-notebook-count--notice · background: #fce2ef",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 62,
        "detail": ".ex-notebook-count--notice · background: #fce2ef",
        "kind": "CSS條件來源",
        "pages": [
          "settings"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FFE3EB",
    "family": "粉色系",
    "opacity": 100,
    "swatchClass": "bg-[#FFE3EB]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/icon-img.tsx",
        "line": 55,
        "detail": "IconImg · \"), linear-gradient(to bottom right, #E8E9FF, #FFE3EB)",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F2706B",
    "family": "紅色系",
    "opacity": 100,
    "swatchClass": "bg-[#F2706B]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 192,
        "detail": "categoryColorHex · #F2706B",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FC9480",
    "family": "紅色系",
    "opacity": 100,
    "swatchClass": "bg-[#FC9480]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 191,
        "detail": "categoryColorHex · #FC9480",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FDEEF0",
    "family": "紅色系",
    "opacity": 100,
    "swatchClass": "bg-[#FDEEF0]",
    "pages": [
      "home",
      "transactions",
      "assets",
      "categories",
      "goals",
      "recurring"
    ],
    "directPages": [
      "home",
      "assets"
    ],
    "sources": [
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 325,
        "detail": "AiComposeModal · rounded-2xl bg-[#FDEEF0] px-4 py-3 text-xs leading-relaxed text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 380,
        "detail": "DashboardView · rounded-full bg-[#FDEEF0] px-2 py-0.5 text-[11px] font-bold text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 387,
        "detail": "AssetsView · border-[#D1517E] bg-[#FDEEF0] text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 84,
        "detail": "BADGE_TONE_CLASS · bg-[#FDEEF0] text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "categories",
          "goals",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/recurring-rule-modal.tsx",
        "line": 297,
        "detail": "RecurringRuleModal · rounded-2xl bg-[#FDEEF0] px-4 py-3 text-xs leading-relaxed text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 24,
        "detail": "#FDEEF0",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#8A5A2B",
    "family": "黃橙與棕色系",
    "opacity": 100,
    "swatchClass": "bg-[#8A5A2B]",
    "pages": [
      "pet"
    ],
    "directPages": [
      "pet"
    ],
    "sources": [
      {
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 377,
        "detail": "PetView · flex shrink-0 items-center gap-1.5 text-sm font-bold tabular-nums text-[#8A5A2B] transition-transform active:scale-95",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": [
          "pet"
        ]
      }
    ]
  },
  {
    "hex": "#9A7430",
    "family": "黃橙與棕色系",
    "opacity": 100,
    "swatchClass": "bg-[#9A7430]",
    "pages": [
      "home",
      "transactions",
      "drafts",
      "draftDetail"
    ],
    "directPages": [
      "drafts",
      "draftDetail"
    ],
    "sources": [
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 318,
        "detail": "AiComposeModal · rounded-2xl bg-[#FDF4E7] px-4 py-3 text-xs leading-relaxed text-[#9A7430]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/more/ai-drafts/ai-drafts-view.tsx",
        "line": 94,
        "detail": "AiDraftsView · rounded-2xl bg-[#FDF4E7] px-4 py-3 text-xs leading-relaxed text-[#9A7430]",
        "kind": "頁面或元件",
        "pages": [
          "drafts"
        ],
        "directPages": [
          "drafts"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/ai-drafts/ai-drafts-view.tsx",
        "line": 132,
        "detail": "AiDraftsView · shrink-0 rounded-full bg-[#FDF4E7] px-2 py-0.5 text-xs font-bold text-[#9A7430]",
        "kind": "頁面或元件",
        "pages": [
          "drafts"
        ],
        "directPages": [
          "drafts"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/ai-drafts/[id]/ai-draft-detail-view.tsx",
        "line": 99,
        "detail": "AiDraftDetailView · rounded-2xl bg-[#FDF4E7] px-4 py-3 text-xs leading-relaxed text-[#9A7430]",
        "kind": "頁面或元件",
        "pages": [
          "draftDetail"
        ],
        "directPages": [
          "draftDetail"
        ]
      }
    ]
  },
  {
    "hex": "#D3AC41",
    "family": "黃橙與棕色系",
    "opacity": 100,
    "swatchClass": "bg-[#D3AC41]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 184,
        "detail": "categoryColorHex · #D3AC41",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#E0A33E",
    "family": "黃橙與棕色系",
    "opacity": 100,
    "swatchClass": "bg-[#E0A33E]",
    "pages": [
      "home",
      "transactions",
      "draftDetail",
      "settings"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/ai/ai-draft-list.tsx",
        "line": 59,
        "detail": "AiDraftList · text-[#E0A33E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-draft-list.tsx",
        "line": 94,
        "detail": "TransactionRowLabelFallback · bg-[#FDF4E7] text-[#E0A33E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-draft-list.tsx",
        "line": 98,
        "detail": "TransactionRowLabelFallback · text-[#E0A33E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-key-modal.tsx",
        "line": 70,
        "detail": "AiKeyModalBody · bg-[#E0A33E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "settings"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#CFD055",
    "family": "黃橙與棕色系",
    "opacity": 100,
    "swatchClass": "bg-[#CFD055]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 181,
        "detail": "categoryColorHex · #CFD055",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#EFC14F",
    "family": "黃橙與棕色系",
    "opacity": 100,
    "swatchClass": "bg-[#EFC14F]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-signin-modal.tsx",
        "line": 86,
        "detail": "PetSigninModal · flex items-center gap-3 rounded-2xl border-2 border-[#EFC14F] bg-[#FDF2DA] px-4 py-2.5",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F6A24C",
    "family": "黃橙與棕色系",
    "opacity": 100,
    "swatchClass": "bg-[#F6A24C]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 193,
        "detail": "categoryColorHex · #F6A24C",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FFE1A4",
    "family": "黃橙與棕色系",
    "opacity": 100,
    "swatchClass": "bg-[#FFE1A4]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 23,
        "detail": ".ex-notebook-sheet__indexes i:nth-child(2) · background: #ffe1a4",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 23,
        "detail": ".ex-notebook-sheet__indexes i:nth-child(2) · background: #ffe1a4",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FDF2DA",
    "family": "黃橙與棕色系",
    "opacity": 100,
    "swatchClass": "bg-[#FDF2DA]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-signin-modal.tsx",
        "line": 86,
        "detail": "PetSigninModal · flex items-center gap-3 rounded-2xl border-2 border-[#EFC14F] bg-[#FDF2DA] px-4 py-2.5",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FBF3DE",
    "family": "黃橙與棕色系",
    "opacity": 100,
    "swatchClass": "bg-[#FBF3DE]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "settings",
      "accountTypes",
      "goals",
      "recurring",
      "data"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 176,
        "detail": "#FBF3DE",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 37,
        "detail": ".ex-notebook-label--plain, .ex-settings .ex-notebook-section__heading .ex-notebook-label:not(.ex-notebook-label--bookmark) · background: var(--ex-section-label-bg)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 37,
        "detail": ".ex-notebook-label--plain, .ex-settings .ex-notebook-section__heading .ex-notebook-label:not(.ex-notebook-label--bookmark) · background: var(--ex-section-label-bg)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "settings",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 45,
        "detail": ".ex-notebook-label--bookmark::after · background: var(--ex-section-label-bg)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 45,
        "detail": ".ex-notebook-label--bookmark::after · background: var(--ex-section-label-bg)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "settings",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FDF4E7",
    "family": "黃橙與棕色系",
    "opacity": 100,
    "swatchClass": "bg-[#FDF4E7]",
    "pages": [
      "home",
      "transactions",
      "draftDetail",
      "settings",
      "drafts"
    ],
    "directPages": [
      "drafts",
      "draftDetail"
    ],
    "sources": [
      {
        "source": "components/expenses/ai/ai-draft-list.tsx",
        "line": 94,
        "detail": "TransactionRowLabelFallback · bg-[#FDF4E7] text-[#E0A33E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 318,
        "detail": "AiComposeModal · rounded-2xl bg-[#FDF4E7] px-4 py-3 text-xs leading-relaxed text-[#9A7430]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-key-modal.tsx",
        "line": 69,
        "detail": "AiKeyModalBody · bg-[#FDF4E7]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/more/ai-drafts/ai-drafts-view.tsx",
        "line": 94,
        "detail": "AiDraftsView · rounded-2xl bg-[#FDF4E7] px-4 py-3 text-xs leading-relaxed text-[#9A7430]",
        "kind": "頁面或元件",
        "pages": [
          "drafts"
        ],
        "directPages": [
          "drafts"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/ai-drafts/ai-drafts-view.tsx",
        "line": 132,
        "detail": "AiDraftsView · shrink-0 rounded-full bg-[#FDF4E7] px-2 py-0.5 text-xs font-bold text-[#9A7430]",
        "kind": "頁面或元件",
        "pages": [
          "drafts"
        ],
        "directPages": [
          "drafts"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/ai-drafts/[id]/ai-draft-detail-view.tsx",
        "line": 99,
        "detail": "AiDraftDetailView · rounded-2xl bg-[#FDF4E7] px-4 py-3 text-xs leading-relaxed text-[#9A7430]",
        "kind": "頁面或元件",
        "pages": [
          "draftDetail"
        ],
        "directPages": [
          "draftDetail"
        ]
      }
    ]
  },
  {
    "hex": "#408C7B",
    "family": "綠色系",
    "opacity": 100,
    "swatchClass": "bg-[#408C7B]",
    "pages": [
      "settings"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 64,
        "detail": ".ex-notebook-status--ready · color: #408c7b",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 64,
        "detail": ".ex-notebook-status--ready · color: #408c7b",
        "kind": "CSS條件來源",
        "pages": [
          "settings"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#2FAE82",
    "family": "綠色系",
    "opacity": 100,
    "swatchClass": "bg-[#2FAE82]",
    "pages": [
      "home",
      "transactions",
      "draftDetail",
      "settings",
      "reports",
      "detail",
      "categories",
      "goals",
      "recurring",
      "data",
      "pet"
    ],
    "directPages": [
      "home",
      "reports",
      "detail",
      "transactions",
      "recurring",
      "data"
    ],
    "sources": [
      {
        "source": "components/expenses/ai/ai-draft-list.tsx",
        "line": 74,
        "detail": "AiDraftList · text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-key-modal.tsx",
        "line": 70,
        "detail": "AiKeyModalBody · bg-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 490,
        "detail": "DashboardView · text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 21,
        "detail": "colors.positive · #2FAE82",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 866,
        "detail": "ReportsView · shrink-0 tabular-nums text-sm  text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/[id]/account-detail-view.tsx",
        "line": 479,
        "detail": "AccountDetailView · tabular-nums text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": [
          "detail"
        ]
      },
      {
        "source": "components/expenses/reconcile-modal.tsx",
        "line": 84,
        "detail": "ReconcileModal · text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/[id]/account-detail-view.tsx",
        "line": 589,
        "detail": "AccountDetailView · text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": [
          "detail"
        ]
      },
      {
        "source": "components/expenses/transaction-breakdown.tsx",
        "line": 34,
        "detail": "TransactionBreakdown · text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 627,
        "detail": "TransactionsView · text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 83,
        "detail": "BADGE_TONE_CLASS · bg-[#E3F6EC] text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "categories",
          "goals",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/recurring/recurring-view.tsx",
        "line": 408,
        "detail": "RecurringView · text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": [
          "recurring"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 481,
        "detail": "ImportPanel · font-bold text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "components/expenses/pet-redeem-modal.tsx",
        "line": 79,
        "detail": "PetRedeemModal · text-center text-xs  text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 21,
        "detail": "#2FAE82",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#22CBB9",
    "family": "綠色系",
    "opacity": 100,
    "swatchClass": "bg-[#22CBB9]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 185,
        "detail": "categoryColorHex · #22CBB9",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#5FC173",
    "family": "綠色系",
    "opacity": 100,
    "swatchClass": "bg-[#5FC173]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 194,
        "detail": "categoryColorHex · #5FC173",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#8FC46B",
    "family": "綠色系",
    "opacity": 100,
    "swatchClass": "bg-[#8FC46B]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 186,
        "detail": "categoryColorHex · #8FC46B",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#63CF99",
    "family": "綠色系",
    "opacity": 100,
    "swatchClass": "bg-[#63CF99]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 187,
        "detail": "categoryColorHex · #63CF99",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#6FD9A8",
    "family": "綠色系",
    "opacity": 100,
    "swatchClass": "bg-[#6FD9A8]",
    "pages": [
      "home",
      "goals",
      "recurring"
    ],
    "directPages": [
      "home"
    ],
    "sources": [
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 493,
        "detail": "DashboardView · bg-[#6FD9A8]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
      },
      {
        "source": "components/expenses/progress-bar.tsx",
        "line": 9,
        "detail": "ProgressBar · bg-[#6FD9A8]",
        "kind": "頁面或元件",
        "pages": [
          "goals",
          "recurring"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#E3F6EC",
    "family": "綠色系",
    "opacity": 100,
    "swatchClass": "bg-[#E3F6EC]",
    "pages": [
      "categories",
      "goals",
      "recurring"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/button.tsx",
        "line": 83,
        "detail": "BADGE_TONE_CLASS · bg-[#E3F6EC] text-[#2FAE82]",
        "kind": "頁面或元件",
        "pages": [
          "categories",
          "goals",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 22,
        "detail": "#E3F6EC",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#EAF7F1",
    "family": "綠色系",
    "opacity": 100,
    "swatchClass": "bg-[#EAF7F1]",
    "pages": [
      "home",
      "transactions",
      "settings"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/ai/ai-key-modal.tsx",
        "line": 69,
        "detail": "AiKeyModalBody · bg-[#EAF7F1]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "settings"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#5BC2E0",
    "family": "藍與青色系",
    "opacity": 100,
    "swatchClass": "bg-[#5BC2E0]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 188,
        "detail": "categoryColorHex · #5BC2E0",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#7C93F0",
    "family": "藍與青色系",
    "opacity": 100,
    "swatchClass": "bg-[#7C93F0]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 195,
        "detail": "categoryColorHex · #7C93F0",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#79B4FF",
    "family": "藍與青色系",
    "opacity": 100,
    "swatchClass": "bg-[#79B4FF]",
    "pages": [
      "reports"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "lib/expenses/categories.ts",
        "line": 183,
        "detail": "categoryColorHex · #79B4FF",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#E8E9FF",
    "family": "藍與青色系",
    "opacity": 100,
    "swatchClass": "bg-[#E8E9FF]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/icon-img.tsx",
        "line": 55,
        "detail": "IconImg · \"), linear-gradient(to bottom right, #E8E9FF, #FFE3EB)",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#00000000",
    "family": "白色、灰色與透明",
    "opacity": 0,
    "swatchClass": "bg-[#00000000]",
    "pages": [
      "reports",
      "detail",
      "transactions",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "trash",
      "drafts",
      "home",
      "assets",
      "draftDetail"
    ],
    "directPages": [
      "transactions"
    ],
    "sources": [
      {
        "source": "components/expenses/sticky-toolbar.tsx",
        "line": 74,
        "detail": "StickyToolbar · sticky top-0 z-20 flex flex-col gap-2.5 bg-transparent",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 232,
        "detail": "PillButton · rounded-full border border-transparent",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 503,
        "detail": "TransactionsView · w-full bg-transparent text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 130,
        "detail": ".ex-paper-list--embedded · background: transparent",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 130,
        "detail": ".ex-paper-list--embedded · background: transparent",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "goals",
          "recurring",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 136,
        "detail": ".ex-paper-list__row--nested · background: transparent",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 136,
        "detail": ".ex-paper-list__row--nested · background: transparent",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 144,
        "detail": ".ex-paper-sublist · background: transparent",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 144,
        "detail": ".ex-paper-sublist · background: transparent",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "categories",
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 152,
        "detail": ".ex-paper-breakdown · background: transparent",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 152,
        "detail": ".ex-paper-breakdown · background: transparent",
        "kind": "CSS條件來源",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#0000004D",
    "family": "白色、灰色與透明",
    "opacity": 30,
    "swatchClass": "bg-[#0000004D]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/modal.tsx",
        "line": 90,
        "detail": "Modal · absolute inset-0 bg-black/30",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F3EEFF",
    "family": "白色、灰色與透明",
    "opacity": 100,
    "swatchClass": "bg-[#F3EEFF]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 35,
        "detail": "gradient.page · linear-gradient(180deg, #F9F4FA 0%, #F3E7F3 45%, #F3EEFF 100%)",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 35,
        "detail": "linear-gradient(180deg, #F9F4FA 0%, #F3E7F3 45%, #F3EEFF 100%)",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F5EFFF",
    "family": "白色、灰色與透明",
    "opacity": 100,
    "swatchClass": "bg-[#F5EFFF]",
    "pages": [
      "reports",
      "detail",
      "transactions",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "trash",
      "drafts"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 152,
        "detail": "#F5EFFF",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 88,
        "detail": ".ex-notebook-toolbar[data-stuck=\"true\"] · background: var(--ex-sticky)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 88,
        "detail": ".ex-notebook-toolbar[data-stuck=\"true\"] · background: var(--ex-sticky)",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F9F4FA",
    "family": "白色、灰色與透明",
    "opacity": 100,
    "swatchClass": "bg-[#F9F4FA]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 35,
        "detail": "gradient.page · linear-gradient(180deg, #F9F4FA 0%, #F3E7F3 45%, #F3EEFF 100%)",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 35,
        "detail": "linear-gradient(180deg, #F9F4FA 0%, #F3E7F3 45%, #F3EEFF 100%)",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F7F0FF",
    "family": "白色、灰色與透明",
    "opacity": 100,
    "swatchClass": "bg-[#F7F0FF]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 20,
        "detail": ".ex-notebook-sheet__rings · background: radial-gradient(ellipse 8px 5px at 9px 7px, #f7f0ff 0 45%, #ab8bd9 48% 72%, white 75% 96%, transparent 100%) 0 0 / 18px 55px repeat-y",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 20,
        "detail": ".ex-notebook-sheet__rings · background: radial-gradient(ellipse 8px 5px at 9px 7px, #f7f0ff 0 45%, #ab8bd9 48% 72%, white 75% 96%, transparent 100%) 0 0 / 18px 55px repeat-y",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FFF0F5",
    "family": "白色、灰色與透明",
    "opacity": 100,
    "swatchClass": "bg-[#FFF0F5]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 66,
        "detail": ".ex-notebook-section--danger .ex-notebook-row:hover · background: #fff0f5",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 66,
        "detail": ".ex-notebook-section--danger .ex-notebook-row:hover · background: #fff0f5",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#F9F7FE",
    "family": "白色、灰色與透明",
    "opacity": 100,
    "swatchClass": "bg-[#F9F7FE]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "categories",
      "budgets",
      "goals",
      "recurring",
      "data",
      "draftDetail",
      "settings",
      "accountTypes",
      "trash",
      "drafts"
    ],
    "directPages": [
      "goals"
    ],
    "sources": [
      {
        "source": "components/expenses/select-field.tsx",
        "line": 53,
        "detail": "SelectField · border-[#9A82C8] bg-[#F9F7FE]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "goals",
          "recurring",
          "data",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 333,
        "detail": "TransactionModal · border-[#9A82C8] bg-[#F9F7FE]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-key-modal.tsx",
        "line": 110,
        "detail": "AiKeyModalBody · rounded-2xl bg-[#F9F7FE] px-4 py-3",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/confirm-modal.tsx",
        "line": 95,
        "detail": "ConfirmModal · flex items-start gap-2.5 rounded-2xl bg-[#F9F7FE] px-4 py-3",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/list-row.tsx",
        "line": 45,
        "detail": "ListItem · bg-[#F9F7FE] pl-[68px] pr-4",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/date-filter-picker.tsx",
        "line": 234,
        "detail": "DateFilterPicker · bg-[#F9F7FE]",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/compare-picker.tsx",
        "line": 67,
        "detail": "ComparePicker · bg-[#F9F7FE]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/reconcile-modal.tsx",
        "line": 73,
        "detail": "ReconcileModal · rounded-2xl bg-[#F9F7FE] p-4",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-breakdown.tsx",
        "line": 29,
        "detail": "TransactionBreakdown · border-t border-[#F2EEFA] bg-[#F9F7FE] px-3 py-2.5",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/goals/goals-view.tsx",
        "line": 238,
        "detail": "GoalsView · mt-2 rounded-xl bg-[#F9F7FE] px-3 py-2 text-left text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "goals"
        ],
        "directPages": [
          "goals"
        ]
      }
    ]
  },
  {
    "hex": "#FBF9FE",
    "family": "白色、灰色與透明",
    "opacity": 100,
    "swatchClass": "bg-[#FBF9FE]",
    "pages": [
      "home",
      "transactions"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 240,
        "detail": "AiComposeModal · flex flex-col gap-1.5 rounded-2xl border border-[#ECE4FA] bg-[#FBF9FE] px-4 py-3",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 270,
        "detail": "AiComposeModal · flex flex-col gap-1.5 rounded-2xl border border-[#ECE4FA] bg-[#FBF9FE] px-4 py-3",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FCFBFE",
    "family": "白色、灰色與透明",
    "opacity": 100,
    "swatchClass": "bg-[#FCFBFE]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "categories",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/button.tsx",
        "line": 132,
        "detail": "SegmentedControl · bg-[var(--ex-paper-solid,#FCFBFE)] text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 15,
        "detail": "colors.surfacePaper · #FCFBFE",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 15,
        "detail": "#FCFBFE",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 192,
        "detail": ".ex-pet-os__body · background: var(--ex-paper-solid)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 192,
        "detail": ".ex-pet-os__body · background: var(--ex-paper-solid)",
        "kind": "CSS條件來源",
        "pages": [
          "home"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 193,
        "detail": ".ex-pet-os__body::after · background: var(--ex-paper-solid)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 193,
        "detail": ".ex-pet-os__body::after · background: var(--ex-paper-solid)",
        "kind": "CSS條件來源",
        "pages": [
          "home"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FFFCFF",
    "family": "白色、灰色與透明",
    "opacity": 100,
    "swatchClass": "bg-[#FFFCFF]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 72,
        "detail": ".ex-notebook-nav · background: #fffcff",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 72,
        "detail": ".ex-notebook-nav · background: #fffcff",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FFFFFF",
    "family": "白色、灰色與透明",
    "opacity": 100,
    "swatchClass": "bg-[#FFFFFF]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [
      "assets",
      "transactions",
      "categories",
      "recurring",
      "pet"
    ],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 66,
        "detail": "controlSurface · rounded-full border border-[var(--ex-line,#D5C7ED)] bg-white",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 98,
        "detail": "Modal · flex w-full flex-col overflow-hidden bg-white",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 8,
        "detail": "VARIANT_CLASS · rounded-full text-sm font-bold text-white shadow-[0_8px_20px_-6px_rgba(154,130,200,0.6)]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 108,
        "detail": "activeSolid · bg-[#6F5ED4] text-white",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/amount-keypad.tsx",
        "line": 56,
        "detail": "KeyButton · text-white",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/amount-keypad.tsx",
        "line": 56,
        "detail": "KeyButton · border border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "budgets",
          "goals",
          "recurring",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 189,
        "detail": "modalTabs.active · bg-white text-[#6F5FD6] shadow-[0_2px_8px_-2px_rgba(111,95,214,0.4)]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 196,
        "detail": "modalAccent.solid · border-[#6F5FD6] bg-[#6F5FD6] text-white",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 179,
        "detail": "OptionChip · border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "detail",
          "transactions",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 59,
        "detail": "panel · rounded-[var(--ex-list-radius,1rem)] border border-[var(--ex-line,#ECE4FA)] bg-white",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 74,
        "detail": "AccountPickerModal · border-[#ECE4FA] bg-white",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 103,
        "detail": "AccountPickerModal · border-[#ECE4FA] bg-white text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "categories",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/floating-add-button.tsx",
        "line": 26,
        "detail": "FloatingAddButton · text-white",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/floating-add-button.tsx",
        "line": 57,
        "detail": "FloatingSecondaryButton · fixed right-5 z-20 grid size-11 place-items-center rounded-full border border-[#ECE4FA] bg-white text-[#9A82C8] shadow-[0_8px_20px_-6px_rgba(154,130,200,0.35)] transition-opacity hover:opacity-9",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/scan-invoice-qr.ts",
        "line": 67,
        "detail": "scanWithJsQr · #fff",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 235,
        "detail": "AiComposeModal · w-full resize-none rounded-2xl border border-[#ECE4FA] bg-white px-4 py-3 text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4] focus:border-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/list-row.tsx",
        "line": 10,
        "detail": "ListCard · flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA] bg-white",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "goals",
          "recurring",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/card.tsx",
        "line": 11,
        "detail": "Card · overflow-hidden rounded-2xl bg-white",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "recurring",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/expenses-mobile-shell.tsx",
        "line": 38,
        "detail": "ExpensesMobileShell · relative flex h-dvh max-h-dvh w-full max-w-[430px] flex-col overflow-hidden sm:h-[850px] sm:rounded-[2.25rem] sm:border-[6px] sm:border-white sm:shadow-2xl",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/sticky-toolbar.tsx",
        "line": 78,
        "detail": "StickyToolbar · -mx-4 -mt-4 rounded-t-2xl px-4 pb-3 pt-4 data-[stuck=true]:bg-white",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 387,
        "detail": "AssetsView · border-[#ECE4FA] bg-white text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "assets"
        ],
        "directPages": [
          "assets"
        ]
      },
      {
        "source": "components/expenses/icon-button.tsx",
        "line": 56,
        "detail": "IconLink · white",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/icon-button.tsx",
        "line": 16,
        "detail": "TONE_CLASS · bg-white text-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 161,
        "detail": "SelectionBar · rounded-full bg-[#9A82C8] px-3.5 py-1 text-xs font-bold text-white disabled:opacity-40",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 216,
        "detail": "SelectionDot · border-[#C7BFE6] bg-white",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "trash",
          "drafts"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 418,
        "detail": "TransactionsView · border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 273,
        "detail": "Switch · pointer-events-none absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 425,
        "detail": "CategoriesView · border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": [
          "categories"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 446,
        "detail": "CategoriesView · border-[#ECE4FA] bg-white text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": [
          "categories"
        ]
      },
      {
        "source": "components/expenses/budget-batch-modal.tsx",
        "line": 110,
        "detail": "BudgetBatchModal · flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA] bg-white",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/recurring/recurring-view.tsx",
        "line": 358,
        "detail": "RecurringView · rounded-full bg-white px-3 py-1.5 text-xs text-[#9C94C4] disabled:opacity-50",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": [
          "recurring"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/recurring/recurring-view.tsx",
        "line": 366,
        "detail": "RecurringView · rounded-full bg-white px-3 py-1.5 text-xs text-[#9A82C8] disabled:opacity-50",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": [
          "recurring"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 352,
        "detail": "PetView · flex min-w-0 flex-1 items-center gap-2 text-sm font-bold tracking-wide text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": [
          "pet"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 471,
        "detail": "PetView · absolute -right-0.5 -top-0.5 min-w-[18px] rounded-full bg-[#6F5ED4] px-1 text-[10px] font-bold leading-[18px] text-white tabular-nums",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": [
          "pet"
        ]
      },
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 155,
        "detail": "PetModalButton · linear-gradient(180deg, #FFFFFF, #EFE4FB)",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 164,
        "detail": "PetModalButton · text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 260,
        "detail": "ShopTile · absolute right-1.5 top-1.5 grid size-5 place-items-center rounded-full bg-[#9B7BD6] text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-bag-modal.tsx",
        "line": 151,
        "detail": "PetBagModal · absolute right-1.5 top-1.5 rounded-full bg-[#9B7BD6] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-bag-modal.tsx",
        "line": 157,
        "detail": "PetBagModal · absolute right-1.5 top-1.5 rounded-full bg-[#5B3B8C]/75 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 59,
        "detail": "rounded-[var(--ex-list-radius,1rem)] border border-[var(--ex-line,#ECE4FA)] bg-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 66,
        "detail": "rounded-full border border-[var(--ex-line,#D5C7ED)] bg-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 108,
        "detail": "bg-[#6F5ED4] text-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 156,
        "detail": "#FFFFFF",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 189,
        "detail": "bg-white text-[#6F5FD6] shadow-[0_2px_8px_-2px_rgba(111,95,214,0.4)]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 196,
        "detail": "border-[#6F5FD6] bg-[#6F5FD6] text-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 7,
        "detail": ".ex-page-title-outline · -webkit-text-stroke: var(--ex-title-outline-width, 5px) var(--ex-title-outline-color, #fff)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 7,
        "detail": ".ex-page-title-outline · -webkit-text-stroke: var(--ex-title-outline-width, 5px) var(--ex-title-outline-color, #fff)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 15,
        "detail": ".ex-notebook-sheet::before · box-shadow: 0 0 0 3px #fff, 0 5px 6px #89709d26",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 15,
        "detail": ".ex-notebook-sheet::before · box-shadow: 0 0 0 3px #fff, 0 5px 6px #89709d26",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 69,
        "detail": ".ex-mobile-nav · background: white",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 69,
        "detail": ".ex-mobile-nav · background: white",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 82,
        "detail": ".ex-notebook-back:hover · background: white",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 82,
        "detail": ".ex-notebook-back:hover · background: white",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 93,
        "detail": ".ex-notebook-tabs__option[aria-pressed=\"true\"] · border-color: white",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 93,
        "detail": ".ex-notebook-tabs__option[aria-pressed=\"true\"] · border-color: white",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 93,
        "detail": ".ex-notebook-tabs__option[aria-pressed=\"true\"] · color: white",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 93,
        "detail": ".ex-notebook-tabs__option[aria-pressed=\"true\"] · color: white",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FFFFFF59",
    "family": "白色、灰色與透明",
    "opacity": 35,
    "swatchClass": "bg-[#FFFFFF59]",
    "pages": [
      "pet"
    ],
    "directPages": [
      "pet"
    ],
    "sources": [
      {
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 361,
        "detail": "PetView · relative h-3.5 min-w-0 flex-1 overflow-hidden rounded-full bg-white/35",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": [
          "pet"
        ]
      }
    ]
  },
  {
    "hex": "#FFFFFF73",
    "family": "白色、灰色與透明",
    "opacity": 45,
    "swatchClass": "bg-[#FFFFFF73]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 170,
        "detail": "PetModalButton · inset 0 2px 0 rgba(255,255,255,0.45)",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FFFFFF8A",
    "family": "白色、灰色與透明",
    "opacity": 54,
    "swatchClass": "bg-[#FFFFFF8A]",
    "pages": [
      "home",
      "settings",
      "reports",
      "assets",
      "detail",
      "transactions",
      "categories",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 11,
        "detail": ".ex-settings__header::after · background-image: repeating-linear-gradient(90deg, transparent 0 8px, #ffffff8a 8px 16px), repeating-linear-gradient(0deg, transparent 0 8px, #ffffff8a 8px 16px)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 11,
        "detail": ".ex-settings__header::after · background-image: repeating-linear-gradient(90deg, transparent 0 8px, #ffffff8a 8px 16px), repeating-linear-gradient(0deg, transparent 0 8px, #ffffff8a 8px 16px)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 93,
        "detail": ".ex-notebook-tabs__option[aria-pressed=\"true\"] · box-shadow: 0 0 0 1px #b29bdc, inset 0 0 0 1px #ffffff8a",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 93,
        "detail": ".ex-notebook-tabs__option[aria-pressed=\"true\"] · box-shadow: 0 0 0 1px #b29bdc, inset 0 0 0 1px #ffffff8a",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FFFFFFA6",
    "family": "白色、灰色與透明",
    "opacity": 65,
    "swatchClass": "bg-[#FFFFFFA6]",
    "pages": [
      "home",
      "reports",
      "assets",
      "detail",
      "transactions",
      "settings",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "data",
      "trash",
      "drafts",
      "draftDetail",
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 142,
        "detail": "#FFFFFFA6",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 51,
        "detail": ".ex-notebook-list, .ex-paper-surface · background: var(--ex-paper)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 51,
        "detail": ".ex-notebook-list, .ex-paper-surface · background: var(--ex-paper)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "categories",
          "budgets",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 89,
        "detail": ".ex-notebook-tabs · background: var(--ex-paper)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 89,
        "detail": ".ex-notebook-tabs · background: var(--ex-paper)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "categories",
          "accountTypes",
          "goals",
          "recurring",
          "data",
          "trash",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 104,
        "detail": ".ex-notebook-subitems · background: var(--ex-paper)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 111,
        "detail": ".ex-notebook-card · background: var(--ex-paper)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 111,
        "detail": ".ex-notebook-card · background: var(--ex-paper)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "recurring",
          "data"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FFFFFFB3",
    "family": "白色、灰色與透明",
    "opacity": 70,
    "swatchClass": "bg-[#FFFFFFB3]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-help-modal.tsx",
        "line": 37,
        "detail": "HelpRow · flex items-center gap-3 rounded-2xl border-2 border-[#C9A8E8] bg-white/70 px-3 py-2.5",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FFFFFFCC",
    "family": "白色、灰色與透明",
    "opacity": 80,
    "swatchClass": "bg-[#FFFFFFCC]",
    "pages": [
      "detail",
      "draftDetail",
      "pet"
    ],
    "directPages": [
      "pet"
    ],
    "sources": [
      {
        "source": "components/expenses/icon-button.tsx",
        "line": 15,
        "detail": "TONE_CLASS · border border-[#ECE4FA] bg-white/80 text-[#9A82C8] shadow-sm backdrop-blur",
        "kind": "頁面或元件",
        "pages": [
          "detail",
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 482,
        "detail": "PetView · flex items-start gap-1 rounded-2xl bg-white/80 px-1 py-1 backdrop-blur",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": [
          "pet"
        ]
      }
    ]
  },
  {
    "hex": "#FFFFFFD9",
    "family": "白色、灰色與透明",
    "opacity": 85,
    "swatchClass": "bg-[#FFFFFFD9]",
    "pages": [
      "pet",
      "home",
      "settings"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 113,
        "detail": "PetShopModal · flex flex-col gap-2 rounded-2xl border-2 border-[#E3D4F5] bg-white/85 p-2",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 39,
        "detail": "petTileClass · border-[#E3D4F5] bg-white/85",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-redeem-modal.tsx",
        "line": 75,
        "detail": "PetRedeemModal · w-full rounded-2xl border-2 border-[#E3D4F5] bg-white/85 px-4 py-2.5 text-center text-sm font-bold tracking-wider text-[#5B3B8C] outline-none placeholder:font-normal placeholder:tracking-normal placehold",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 11,
        "detail": ".ex-settings__header::after · border: 2px solid #ffffffd9",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 11,
        "detail": ".ex-settings__header::after · border: 2px solid #ffffffd9",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "settings"
        ],
        "directPages": []
      }
    ]
  },
  {
    "hex": "#FFFFFFE6",
    "family": "白色、灰色與透明",
    "opacity": 90,
    "swatchClass": "bg-[#FFFFFFE6]",
    "pages": [
      "pet"
    ],
    "directPages": [
      "pet"
    ],
    "sources": [
      {
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 362,
        "detail": "PetView · block h-full rounded-full bg-white/90",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": [
          "pet"
        ]
      }
    ]
  }
];
