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
        "line": 61,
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
      "trash"
    ],
    "sources": [
      {
        "source": "components/expenses/date-filter-picker.tsx",
        "line": 121,
        "detail": "PeriodNav · whitespace-nowrap text-sm font-medium tabular-nums text-[#4A3B7C]",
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
        "line": 125,
        "detail": "PeriodNav · whitespace-nowrap text-sm font-medium tabular-nums text-[#4A3B7C]",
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
        "source": "components/expenses/theme.ts",
        "line": 89,
        "detail": "text.modalBody · text-sm font-normal text-[#4A3B7C]",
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
        "source": "components/expenses/theme.ts",
        "line": 88,
        "detail": "text.modalTitle · text-base font-medium text-[#4A3B7C]",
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
        "source": "components/expenses/theme.ts",
        "line": 86,
        "detail": "text.body · text-sm text-[#4A3B7C]",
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
        "line": 78,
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
        "line": 105,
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
        "line": 120,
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
        "line": 166,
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
        "line": 170,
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
        "line": 174,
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
        "line": 211,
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
        "line": 135,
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
        "line": 55,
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
        "source": "components/expenses/option-grid.tsx",
        "line": 6,
        "detail": "OPTION_LABEL_CLASS · line-clamp-1 w-full text-center text-[11px] font-medium text-[#4A3B7C]",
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
        "line": 191,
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
        "source": "components/expenses/transaction-modal.tsx",
        "line": 258,
        "detail": "TransactionModal · text-xs text-[#4A3B7C]",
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
        "line": 95,
        "detail": "text.modalInput · text-sm font-normal text-[#4A3B7C]",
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
        "line": 304,
        "detail": "TransactionModal · text-sm font-normal tabular-nums text-[#4A3B7C]",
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
        "line": 342,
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
        "line": 78,
        "detail": "AccountPickerModal · block text-sm text-[#4A3B7C]",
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
        "line": 102,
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
        "source": "components/expenses/theme.ts",
        "line": 90,
        "detail": "text.modalDescription · text-sm font-normal text-[#4A3B7C] leading-relaxed",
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
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 252,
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
        "line": 85,
        "detail": "text.sectionHeading · text-sm font-bold [.ex-modal_&]:font-medium text-[#4A3B7C]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "transactions",
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 100,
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
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-draft-list.tsx",
        "line": 84,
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
        "source": "components/expenses/theme.ts",
        "line": 111,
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
        "line": 492,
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
        "line": 550,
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
        "line": 656,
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
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 84,
        "detail": "TrendBreakdownCard · text-sm font-medium text-[#4A3B7C]",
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
        "line": 85,
        "detail": "TrendBreakdownCard · shrink-0 text-sm font-bold tabular-nums text-[#4A3B7C]",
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
        "line": 88,
        "detail": "TrendBreakdownCard · shrink-0 tabular-nums text-sm text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": [
          "reports"
        ]
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 84,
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
        "line": 254,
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
        "line": 143,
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
        "line": 515,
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
        "line": 525,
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
        "line": 536,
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
        "line": 562,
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
        "line": 342,
        "detail": "AssetTrendChart · mb-0.5 w-full truncate text-center text-[10px] tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 629,
        "detail": "ReportsView · text-xs text-[#4A3B7C]",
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
        "line": 644,
        "detail": "ReportsView · shrink-0 tabular-nums text-sm text-[#4A3B7C]",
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
        "line": 79,
        "detail": "YearCompareTable · whitespace-nowrap px-3 py-2 text-right align-top text-xs tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 114,
        "detail": "YearCompareTable · whitespace-nowrap px-3 py-2 text-right text-xs font-bold tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 145,
        "detail": "YearCompareTable · sticky left-0 z-10 px-1 pb-0 pt-4 text-left align-top text-xs text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 677,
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
        "line": 698,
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
        "line": 747,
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
        "line": 793,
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
        "line": 794,
        "detail": "ReportsView · tabular-nums text-[#4A3B7C]",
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
        "line": 263,
        "detail": "NetTrendChart · flex items-center gap-1.5 text-[11px] text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 267,
        "detail": "NetTrendChart · flex items-center gap-1.5 text-[11px] text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 120,
        "detail": "TrendBarChart · mb-0.5 w-full truncate text-center text-[10px] tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 162,
        "detail": "TrendBarChart · flex items-center gap-1.5 text-[11px] text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
        "line": 854,
        "detail": "ReportsView · text-xs text-[#4A3B7C]",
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
        "line": 237,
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
        "line": 265,
        "detail": "AssetsView · min-w-0 truncate text-[#4A3B7C]",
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
        "line": 267,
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
        "line": 164,
        "detail": "AccountModal · text-sm text-[#4A3B7C]",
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
        "detail": "AccountTypeBatchModal · text-sm text-[#4A3B7C]",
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
        "line": 109,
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
        "line": 366,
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
        "line": 367,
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
        "line": 429,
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
        "line": 461,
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
        "detail": "ReconcileModal · text-xs text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 142,
        "detail": "SelectionBar · truncate text-xs text-[#4A3B7C]",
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
        "source": "components/expenses/transaction-row-label.tsx",
        "line": 45,
        "detail": "TransactionAmount · text-xs font-bold tabular-nums text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "detail"
        ],
        "directPages": []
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
        "line": 34,
        "detail": "TransactionBreakdown · shrink-0 tabular-nums text-[#4A3B7C]",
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
        "line": 442,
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
        "line": 538,
        "detail": "TransactionsView · ex-search-input min-w-0 w-full bg-transparent text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4]",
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
        "line": 652,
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
        "source": "components/expenses/data-management-modal.tsx",
        "line": 73,
        "detail": "DataManagementModal · flex items-start gap-3 text-xs text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/data-management-modal.tsx",
        "line": 89,
        "detail": "DataManagementModal · block text-xs font-medium text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 461,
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
        "line": 482,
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
        "source": "app/tools/expenses/(workspace)/budgets/budgets-view.tsx",
        "line": 210,
        "detail": "BudgetsView · text-xs font-medium text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": [
          "budgets"
        ]
      },
      {
        "source": "components/expenses/budget-batch-modal.tsx",
        "line": 84,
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
        "detail": "AccountTypeModal · text-sm text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "accountTypes"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/goals/goals-view.tsx",
        "line": 239,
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
        "source": "components/expenses/recurring-rule-modal.tsx",
        "line": 264,
        "detail": "RecurringRuleModal · text-xs text-[#4A3B7C]",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/recurring/recurring-view.tsx",
        "line": 401,
        "detail": "RecurringView · shrink-0 tabular-nums text-sm font-bold text-[#4A3B7C]",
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
        "line": 494,
        "detail": "RecurringView · ex-paper-kpi__value mt-2 text-[clamp(0.875rem,10cqi,1.125rem)] font-bold tabular-nums text-[#4A3B7C]",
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
        "line": 270,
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
        "line": 277,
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
        "line": 282,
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
        "line": 476,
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
        "line": 485,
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
        "line": 499,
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
        "line": 244,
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
        "source": "components/expenses/theme.ts",
        "line": 10,
        "detail": "#4A3B7C",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 84,
        "detail": "text-xl font-bold text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 85,
        "detail": "text-sm font-bold [.ex-modal_&]:font-medium text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 86,
        "detail": "text-sm text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 88,
        "detail": "text-base font-medium text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 89,
        "detail": "text-sm font-normal text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 90,
        "detail": "text-sm font-normal text-[#4A3B7C] leading-relaxed",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 95,
        "detail": "text-sm font-normal text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 100,
        "detail": "text-sm font-medium text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 109,
        "detail": "text-lg font-bold tabular-nums text-[#4A3B7C]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 111,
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
        "line": 17,
        "detail": ".ex-notebook-label · color: var(--ex-ink)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 17,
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
        "line": 41,
        "detail": ".ex-notebook-row · color: var(--ex-ink)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 41,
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
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 78,
        "detail": ".ex-notebook-item · color: var(--ex-ink)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 78,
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
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 135,
        "detail": ".ex-paper-list__amount · color: var(--ex-ink)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 135,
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
        "line": 161,
        "detail": ".ex-pet-os__text · color: var(--ex-ink)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 161,
        "detail": ".ex-pet-os__text · color: var(--ex-ink)",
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
        "line": 107,
        "detail": "PetModal · pb-0.5 text-base font-medium text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-help-modal.tsx",
        "line": 20,
        "detail": "StageCell · text-[11px] font-medium text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-help-modal.tsx",
        "line": 32,
        "detail": "HelpRow · block text-sm font-medium text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 113,
        "detail": "PetShopModal · truncate text-xs font-medium text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 126,
        "detail": "PetShopModal · min-w-8 rounded-full bg-[#F1E7FD] px-2 py-1 text-xs font-bold tabular-nums text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 43,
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
        "line": 80,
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
        "source": "components/expenses/pet-shop.tsx",
        "line": 258,
        "detail": "ShopTile · absolute right-1.5 top-1.5 rounded-full bg-[#5B3B8C]/75 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-bag-modal.tsx",
        "line": 156,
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
        "line": 174,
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
        "line": 67,
        "detail": ".ex-notebook-page-title · color: var(--ex-title)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 67,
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
        "line": 165,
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
        "line": 187,
        "detail": "0 3px 0 #DED1F1, 0 7px 14px -9px #7E659C4D",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 40,
        "detail": ".ex-notebook-list, .ex-paper-surface · box-shadow: var(--ex-list-shadow)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 40,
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
        "line": 75,
        "detail": ".ex-notebook-toolbar[data-stuck=\"true\"] · box-shadow: 0 3px 0 var(--ex-line), 0 7px 12px -8px #7e659c4d",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 75,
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
          "drafts",
          "draftDetail"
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
        "line": 33,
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
    "hex": "#82729E",
    "family": "紫色系",
    "opacity": 100,
    "swatchClass": "bg-[#82729E]",
    "pages": [
      "settings",
      "home",
      "reports",
      "assets",
      "categories",
      "budgets",
      "accountTypes",
      "trash"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 157,
        "detail": "#82729E",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 51,
        "detail": ".ex-notebook-status · color: var(--ex-muted)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 51,
        "detail": ".ex-notebook-status · color: var(--ex-muted)",
        "kind": "CSS條件來源",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 83,
        "detail": ".ex-notebook-item__meta > span · color: var(--ex-muted)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 83,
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
        "line": 98,
        "detail": ".ex-notebook-import-hints · color: var(--ex-muted)",
        "kind": "CSS定義",
        "pages": [],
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
        "line": 59,
        "detail": ".ex-notebook-nav · box-shadow: 0 0 0 1px #c8b4e6, 0 -3px 14px #8765ac1f",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 59,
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
        "line": 46,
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
        "line": 165,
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
      "detail",
      "transactions",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "trash",
      "drafts",
      "pet"
    ],
    "directPages": [
      "pet"
    ],
    "sources": [
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 217,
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
        "source": "components/expenses/theme.ts",
        "line": 127,
        "detail": "activeSolid · bg-[#6F5ED4] text-white",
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
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 464,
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
        "line": 127,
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
        "source": "components/expenses/theme.ts",
        "line": 206,
        "detail": "modalTabs · bg-white text-[#6F5FD6] shadow-[0_2px_8px_-2px_rgba(111,95,214,0.4)]",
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
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 206,
        "detail": "bg-white text-[#6F5FD6] shadow-[0_2px_8px_-2px_rgba(111,95,214,0.4)]",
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
        "source": "components/expenses/theme.ts",
        "line": 206,
        "detail": "modalTabs · bg-white text-[#6F5FD6] shadow-[0_2px_8px_-2px_rgba(111,95,214,0.4)]",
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
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 206,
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
        "line": 95,
        "detail": "PetModal · text-center text-xs text-[#9C7FC0]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 162,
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
        "line": 109,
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
      "transactions"
    ],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 79,
        "detail": "controlHover · not-disabled:hover:text-[#9A82C8]",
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
        "line": 12,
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
        "line": 13,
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
        "source": "components/expenses/calendar.tsx",
        "line": 161,
        "detail": "CalendarHeader · grid size-8 shrink-0 place-items-center rounded-full text-[#9A82C8] hover:bg-[#F3EFFC] disabled:pointer-events-none disabled:opacity-40",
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
        "line": 182,
        "detail": "CalendarHeader · grid size-8 shrink-0 place-items-center rounded-full text-[#9A82C8] hover:bg-[#F3EFFC] disabled:pointer-events-none disabled:opacity-40",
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
        "line": 55,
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
        "source": "components/expenses/option-grid.tsx",
        "line": 80,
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
        "source": "components/expenses/theme.ts",
        "line": 70,
        "detail": "softSelectedOption · border-[#9A82C8] bg-[#F3EFFC] text-[#9A82C8]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "detail",
          "transactions",
          "categories",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 19,
        "detail": "fieldInputClass · outline-none placeholder:text-[#9C94C4] focus:border-[#9A82C8]",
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
        "line": 336,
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
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 73,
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
        "line": 86,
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
        "line": 102,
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
        "line": 252,
        "detail": "AiComposeModal · w-full resize-none rounded-2xl border border-[#ECE4FA] bg-white px-4 py-3 text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4] focus:border-[#9A82C8]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 488,
        "detail": "DashboardView · rounded-full bg-[#F3EFFC] px-2 py-0.5 text-[11px] tabular-nums text-[#9A82C8]",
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
        "line": 193,
        "detail": "SelectionBar · rounded-full bg-[#F3EFFC] px-3 py-1 text-xs text-[#9A82C8] disabled:opacity-40",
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
        "line": 442,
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
        "source": "components/expenses/button.tsx",
        "line": 281,
        "detail": "Switch · pointer-events-none block h-6 w-11 rounded-full bg-[#DDD5F3] transition-colors peer-checked:bg-[#8A7CEE] peer-focus-visible:ring-2 peer-focus-visible:ring-[#9A82C8] peer-focus-visible:ring-offset-2",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 96,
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
        "line": 106,
        "detail": "BudgetBatchModal · shrink-0 rounded-full bg-[#F3EFFC] px-3.5 py-2 text-xs text-[#9A82C8] disabled:opacity-40",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": []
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
        "line": 70,
        "detail": "border-[#9A82C8] bg-[#F3EFFC] text-[#9A82C8]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 79,
        "detail": " not-disabled:hover:text-[#9A82C8]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 43,
        "detail": ".ex-notebook-row:is(a, button):focus-visible, .ex-notebook-row:has(input:focus-visible) · outline: 2px solid var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 43,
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
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 48,
        "detail": ".ex-notebook-count · color: var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 48,
        "detail": ".ex-notebook-count · color: var(--ex-brand)",
        "kind": "CSS條件來源",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 58,
        "detail": ".ex-mobile-nav a:focus-visible · outline: 2px solid var(--ex-brand, #9A82C8)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 58,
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
        "line": 68,
        "detail": ".ex-notebook-back · color: var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 68,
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
        "line": 70,
        "detail": ".ex-notebook-back:focus-visible · outline: 2px solid var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 70,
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
        "line": 79,
        "detail": ".ex-notebook-item:is(button, a):focus-visible · outline: 2px solid var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 79,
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
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 99,
        "detail": ".ex-notebook-import-hints li::marker · color: var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 117,
        "detail": ".ex-paper-list__main:focus-visible · outline: 2px solid var(--ex-brand)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 117,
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
          "trash",
          "drafts",
          "draftDetail"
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
        "line": 9,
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
        "source": "components/expenses/button.tsx",
        "line": 10,
        "detail": "VARIANT_CLASS · rounded-full bg-[#8A7CEE] text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(154,130,200,0.6)]",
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
        "source": "components/expenses/theme.ts",
        "line": 213,
        "detail": "petTabs · bg-[#9B7BD6] text-white shadow-none",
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
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 38,
        "detail": "petTileClass · border-[#9B7BD6] bg-[#F1E7FD]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-bag-modal.tsx",
        "line": 150,
        "detail": "PetBagModal · absolute right-1.5 top-1.5 rounded-full bg-[#9B7BD6] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-redeem-modal.tsx",
        "line": 80,
        "detail": "PetRedeemModal · w-full rounded-2xl border-2 border-[#E3D4F5] bg-white/85 px-4 py-2.5 text-center text-sm font-bold tracking-wider text-[#5B3B8C] outline-none placeholder:font-normal placeholder:tracking-normal placehold",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 213,
        "detail": "bg-[#9B7BD6] text-white shadow-none",
        "kind": "主題定義",
        "pages": [],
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
        "line": 177,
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
      "settings",
      "categories",
      "goals",
      "recurring",
      "data"
    ],
    "sources": [
      {
        "source": "components/expenses/date-filter-picker.tsx",
        "line": 107,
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
        "line": 99,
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
        "source": "components/expenses/dashed-action-button.tsx",
        "line": 12,
        "detail": "DashedActionButton · text-[#9C94C4] disabled:pointer-events-none disabled:opacity-50",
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
        "line": 13,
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
        "line": 14,
        "detail": "VARIANT_CLASS · rounded-xl border border-dashed border-[#ECE4FA] text-sm text-[#9C94C4]",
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
        "line": 93,
        "detail": "text.modalHint · text-sm font-normal text-[#9C94C4]",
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
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/calendar.tsx",
        "line": 196,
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
        "source": "components/expenses/date-picker-modal.tsx",
        "line": 126,
        "detail": "DatePickerModal · flex items-center justify-between gap-2 text-xs text-[#9C94C4]",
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
        "line": 121,
        "detail": "AmountKeypad · mb-1 truncate text-xs font-medium text-[#9C94C4]",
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
        "line": 137,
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
        "line": 214,
        "detail": "petTabs · text-[#9C94C4]",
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
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 207,
        "detail": "modalTabs · text-[#9C94C4]",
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
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 145,
        "detail": "SegmentedControl · text-[#9C94C4]",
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
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 102,
        "detail": "text.label · text-xs [.ex-modal_&]:font-medium text-[#9C94C4]",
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
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 94,
        "detail": "text.modalLabel · text-xs font-medium text-[#9C94C4]",
        "kind": "共用文字／色彩樣式",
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
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/modal.tsx",
        "line": 19,
        "detail": "fieldInputClass · outline-none placeholder:text-[#9C94C4] focus:border-[#9A82C8]",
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
        "source": "components/expenses/date-field.tsx",
        "line": 50,
        "detail": "DateField · shrink-0 text-xs text-[#9C94C4] underline underline-offset-2",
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
        "line": 97,
        "detail": "text.fieldHint · text-xs font-normal text-[#9C94C4] leading-relaxed",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "assets",
          "detail",
          "transactions",
          "settings",
          "budgets",
          "goals",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-modal.tsx",
        "line": 342,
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
        "line": 366,
        "detail": "TransactionModal · text-xs text-[#9C94C4] hover:text-[#D1517E]",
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
        "line": 393,
        "detail": "TransactionModal · self-start text-xs text-[#9C94C4] hover:underline",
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
        "line": 80,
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
        "line": 102,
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
        "line": 111,
        "detail": "AccountPickerModal · mt-1 px-1 text-xs font-medium text-[#9C94C4]",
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
        "line": 120,
        "detail": "AccountPickerModal · mt-1 px-1 text-xs font-medium text-[#9C94C4]",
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
        "line": 30,
        "detail": "BatchDraftList · text-xs text-[#9C94C4]",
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
        "source": "components/expenses/confirm-modal.tsx",
        "line": 109,
        "detail": "ConfirmModal · flex items-start gap-3 text-xs text-[#9C94C4]",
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
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 213,
        "detail": "AiComposeModal · text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 252,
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
        "line": 322,
        "detail": "AiComposeModal · self-start text-xs text-[#9C94C4] underline underline-offset-2",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 108,
        "detail": "text.faint · text-xs text-[#9C94C4]",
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
          "data",
          "draftDetail"
        ],
        "directPages": []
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
          "transactions",
          "categories",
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
        "line": 103,
        "detail": "text.muted · text-xs text-[#9C94C4]",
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
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-draft-list.tsx",
        "line": 57,
        "detail": "AiDraftList · shrink-0 text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/transaction-row-label.tsx",
        "line": 36,
        "detail": "TransactionRowLabel · ml-2 text-[10px] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "assets",
          "detail",
          "transactions",
          "trash",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-key-modal.tsx",
        "line": 88,
        "detail": "AiKeyModalBody · shrink-0 text-xs text-[#9C94C4]",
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
        "detail": "AiKeyModalBody · text-[#9C94C4] underline",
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
        "line": 105,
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
        "line": 420,
        "detail": "DashboardView · text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "home"
        ],
        "directPages": [
          "home"
        ]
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
        "line": 456,
        "detail": "DashboardView · text-xs text-[#9C94C4]",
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
        "line": 477,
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
        "line": 536,
        "detail": "DashboardView · text-xs text-[#9C94C4]",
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
        "line": 575,
        "detail": "DashboardView · text-xs text-[#9C94C4]",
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
        "line": 614,
        "detail": "DashboardView · text-xs text-[#9C94C4]",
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
        "line": 107,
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
        "line": 69,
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
        "line": 302,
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
        "line": 404,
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
        "source": "components/expenses/year-picker-modal.tsx",
        "line": 85,
        "detail": "YearPickerModal · text-xs font-medium text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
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
        "source": "components/expenses/theme.ts",
        "line": 92,
        "detail": "text.helpDescription · text-sm font-normal text-[#9C94C4] leading-relaxed",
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
        "source": "components/expenses/button.tsx",
        "line": 245,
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
        "line": 213,
        "detail": "ChoiceChip · bg-[#F3EFFC] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 370,
        "detail": "AssetTrendChart · block truncate text-[10px] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 87,
        "detail": "YearCompareTable · text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 110,
        "detail": "YearCompareTable · sticky left-0 z-10 px-1 py-2 text-left text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 123,
        "detail": "YearCompareTable · sticky left-0 z-10 px-1 py-2 text-left align-top text-xs font-normal text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 251,
        "detail": "NetTrendChart · block truncate text-[10px] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 149,
        "detail": "TrendBarChart · block truncate text-[10px] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-modal.tsx",
        "line": 179,
        "detail": "AccountModal · mb-2 block text-xs font-medium text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "assets",
          "detail"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 354,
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
        "line": 395,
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
        "line": 480,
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
        "line": 143,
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
        "line": 154,
        "detail": "SelectionBar · text-xs text-[#9C94C4] disabled:opacity-40",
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
        "line": 177,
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
        "line": 180,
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
        "line": 526,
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
        "line": 538,
        "detail": "TransactionsView · ex-search-input min-w-0 w-full bg-transparent text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4]",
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
        "line": 540,
        "detail": "TransactionsView · grid size-5 shrink-0 place-items-center text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "transactions"
        ],
        "directPages": [
          "transactions"
        ]
      },
      {
        "source": "components/expenses/filter-summary.tsx",
        "line": 14,
        "detail": "FilterSummary · shrink-0 text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "transactions",
          "categories"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/more/more-view.tsx",
        "line": 163,
        "detail": "MoreView · text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": [
          "settings"
        ]
      },
      {
        "source": "app/tools/expenses/(workspace)/more/more-view.tsx",
        "line": 176,
        "detail": "MoreView · text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": [
          "settings"
        ]
      },
      {
        "source": "components/expenses/data-management-modal.tsx",
        "line": 91,
        "detail": "DataManagementModal · mt-3 flex items-start gap-3 text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 664,
        "detail": "CategoriesView · grid size-8 shrink-0 place-items-center rounded-full text-[#9C94C4]",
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
        "line": 724,
        "detail": "CategoriesView · text-xs text-[#9C94C4] hover:underline",
        "kind": "頁面或元件",
        "pages": [
          "categories"
        ],
        "directPages": [
          "categories"
        ]
      },
      {
        "source": "components/expenses/budget-modal.tsx",
        "line": 91,
        "detail": "BudgetModal · font-medium text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/goals/goals-view.tsx",
        "line": 224,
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
        "line": 237,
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
        "line": 260,
        "detail": "RecurringRuleModal · text-xs text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "recurring"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/recurring/recurring-view.tsx",
        "line": 351,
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
        "line": 359,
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
        "line": 496,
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
        "line": 498,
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
        "line": 481,
        "detail": "ImportPanel · font-medium text-[#9C94C4]",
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
        "line": 556,
        "detail": "ImportPanel · flex list-decimal flex-col pl-4.5 text-xs font-normal text-[#9C94C4] leading-relaxed",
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
        "line": 565,
        "detail": "ImportPanel · text-xs font-medium text-[#9C94C4] hover:underline",
        "kind": "頁面或元件",
        "pages": [
          "data"
        ],
        "directPages": [
          "data"
        ]
      },
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 268,
        "detail": "ShopTile · rounded-full bg-[#F3EFFC] px-2 py-0.5 text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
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
        "line": 92,
        "detail": "text-sm font-normal text-[#9C94C4] leading-relaxed",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 93,
        "detail": "text-sm font-normal text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 94,
        "detail": "text-xs font-medium text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 97,
        "detail": "text-xs font-normal text-[#9C94C4] leading-relaxed",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 102,
        "detail": "text-xs [.ex-modal_&]:font-medium text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 103,
        "detail": "text-xs text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 105,
        "detail": "text-sm text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 107,
        "detail": "text-xs  text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 108,
        "detail": "text-xs text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 207,
        "detail": "text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 214,
        "detail": "text-[#9C94C4]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 46,
        "detail": ".ex-notebook-row__description · color: #9C94C4",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 46,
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
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 47,
        "detail": ".ex-notebook-row__chevron · color: #9C94C4",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 47,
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
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 126,
        "detail": ":is(.ex-paper-sublist--connected, .ex-paper-sublist--detail) .ex-paper-list__meta · color: var(--ex-faint, #9C94C4)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 126,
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
    "directPages": [
      "transactions"
    ],
    "sources": [
      {
        "source": "components/expenses/button.tsx",
        "line": 10,
        "detail": "VARIANT_CLASS · rounded-full bg-[#8A7CEE] text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(154,130,200,0.6)]",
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
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 129,
        "detail": "tabActiveSolid · bg-[#8A7CEE] text-white",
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
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 219,
        "detail": "modalAccent.text · text-[#8A7CEE]",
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
        "source": "components/expenses/amount-keypad.tsx",
        "line": 55,
        "detail": "KeyButton · bg-[#8A7CEE] text-white",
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
        "source": "components/expenses/confirm-modal.tsx",
        "line": 114,
        "detail": "ConfirmModal · mt-0.5 accent-[#8A7CEE]",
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
        "source": "components/expenses/confirm-modal.tsx",
        "line": 114,
        "detail": "ConfirmModal · mt-0.5 size-4 shrink-0 accent-[#8A7CEE]",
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
        "line": 162,
        "detail": "SelectionBar · rounded-full bg-[#8A7CEE] px-3.5 py-1 text-xs font-bold text-white disabled:opacity-40",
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
        "line": 573,
        "detail": "TransactionsView · text-xs text-[#8A7CEE] underline underline-offset-2",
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
        "line": 281,
        "detail": "Switch · pointer-events-none block h-6 w-11 rounded-full bg-[#DDD5F3] transition-colors peer-checked:bg-[#8A7CEE] peer-focus-visible:ring-2 peer-focus-visible:ring-[#9A82C8] peer-focus-visible:ring-offset-2",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/data-management-modal.tsx",
        "line": 74,
        "detail": "DataManagementModal · mt-1 accent-[#8A7CEE]",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/data-management-modal.tsx",
        "line": 88,
        "detail": "DataManagementModal · mt-1 accent-[#8A7CEE]",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/data-management-modal.tsx",
        "line": 92,
        "detail": "DataManagementModal · mt-0.5 accent-[#8A7CEE]",
        "kind": "頁面或元件",
        "pages": [
          "settings"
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
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 129,
        "detail": "bg-[#8A7CEE] text-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 219,
        "detail": "text-[#8A7CEE]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 220,
        "detail": "border-[#8A7CEE] bg-[#8A7CEE] text-white",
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
        "line": 157,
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
        "line": 80,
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
      "draftDetail"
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
          "draftDetail"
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
        "line": 29,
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
        "line": 157,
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
        "line": 55,
        "detail": "PetHelpModal · pb-4 text-lg text-[#C7AEE8]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-help-modal.tsx",
        "line": 57,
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
        "line": 59,
        "detail": ".ex-notebook-nav · box-shadow: 0 0 0 1px #c8b4e6, 0 -3px 14px #8765ac1f",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 59,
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
        "line": 597,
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
        "line": 359,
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
      "assets",
      "transactions",
      "reports",
      "detail",
      "categories",
      "budgets",
      "accountTypes",
      "goals",
      "recurring",
      "trash",
      "drafts",
      "draftDetail",
      "data"
    ],
    "directPages": [
      "transactions"
    ],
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
      },
      {
        "source": "components/expenses/list-row.tsx",
        "line": 52,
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
          "trash",
          "drafts",
          "draftDetail"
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
        "source": "components/expenses/list-row.tsx",
        "line": 28,
        "detail": "ListExpandIcon · text-[10px] text-[#C7BFE6] transition-transform",
        "kind": "頁面或元件",
        "pages": [
          "reports",
          "assets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/selection-bar.tsx",
        "line": 217,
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
        "line": 463,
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
        "line": 68,
        "detail": ".ex-notebook-back · box-shadow: 0 0 0 1px var(--ex-line), 0 3px 0 #d5c2eb",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 68,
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
        "line": 72,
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
        "source": "components/expenses/data-management-modal.tsx",
        "line": 86,
        "detail": "DataManagementModal · rounded-xl border border-[var(--ex-line,#D5C7ED)] bg-white p-3",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 72,
        "detail": "rounded-full border border-[var(--ex-line,#D5C7ED)] bg-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 160,
        "detail": "#D5C7ED",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 26,
        "detail": ".ex-notebook-label--plain, .ex-settings .ex-notebook-section__heading .ex-notebook-label:not(.ex-notebook-label--bookmark) · border: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 26,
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
        "line": 26,
        "detail": ".ex-notebook-label--plain, .ex-settings .ex-notebook-section__heading .ex-notebook-label:not(.ex-notebook-label--bookmark) · box-shadow: 2px 2px 0 var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 26,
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
        "line": 31,
        "detail": ".ex-notebook-label--bookmark · filter: drop-shadow(2px 2px 0 var(--ex-line))",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 31,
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
        "line": 33,
        "detail": ".ex-notebook-label--bookmark::before · background: var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 33,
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
        "line": 40,
        "detail": ".ex-notebook-list, .ex-paper-surface · border: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 40,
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
        "line": 42,
        "detail": ".ex-notebook-list > .ex-notebook-row + .ex-notebook-row · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 42,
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
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 56,
        "detail": ".ex-mobile-nav · border-top: var(--ex-nav-line-width, 3px) solid var(--ex-line, #ECE4FA)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 56,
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
        "line": 68,
        "detail": ".ex-notebook-back · box-shadow: 0 0 0 1px var(--ex-line), 0 3px 0 #d5c2eb",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 68,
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
        "line": 75,
        "detail": ".ex-notebook-toolbar[data-stuck=\"true\"] · box-shadow: 0 3px 0 var(--ex-line), 0 7px 12px -8px #7e659c4d",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 75,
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
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 89,
        "detail": ".ex-notebook-card · border: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 89,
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
        "line": 97,
        "detail": ".ex-notebook-data-summary · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 97,
        "detail": ".ex-notebook-data-summary · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 97,
        "detail": ".ex-notebook-data-summary · border-bottom: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 97,
        "detail": ".ex-notebook-data-summary · border-bottom: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "data"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 106,
        "detail": ".ex-paper-list--embedded · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 106,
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
        "line": 110,
        "detail": ".ex-paper-list > * + * · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 110,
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
        "line": 118,
        "detail": ".ex-paper-section · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 119,
        "detail": ".ex-paper-sublist · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 119,
        "detail": ".ex-paper-sublist · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "assets",
          "categories",
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 120,
        "detail": ".ex-paper-sublist > * + * · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 120,
        "detail": ".ex-paper-sublist > * + * · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "assets",
          "categories",
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 122,
        "detail": ".ex-paper-sublist--connected · border-left: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 122,
        "detail": ".ex-paper-sublist--connected · border-left: 1px solid var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "assets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 127,
        "detail": ".ex-paper-breakdown · border-top: 1px dashed var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 127,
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
        "line": 158,
        "detail": ".ex-pet-os__body · border: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 158,
        "detail": ".ex-pet-os__body · border: 1px solid var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 159,
        "detail": ".ex-pet-os__body::after · border-top: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 159,
        "detail": ".ex-pet-os__body::after · border-top: 1px solid var(--ex-line)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 159,
        "detail": ".ex-pet-os__body::after · border-right: 1px solid var(--ex-line)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 159,
        "detail": ".ex-pet-os__body::after · border-right: 1px solid var(--ex-line)",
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
        "line": 153,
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
      "draftDetail"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 187,
        "detail": "0 3px 0 #DED1F1, 0 7px 14px -9px #7E659C4D",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 40,
        "detail": ".ex-notebook-list, .ex-paper-surface · box-shadow: var(--ex-list-shadow)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 40,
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
        "detail": ".ex-notebook-card · box-shadow: 0 3px 0 #ded1f1",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 89,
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
        "line": 158,
        "detail": ".ex-pet-os__body · box-shadow: 2px 3px 0 #DED1F1",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 158,
        "detail": ".ex-pet-os__body · box-shadow: 2px 3px 0 #DED1F1",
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
        "line": 281,
        "detail": "Switch · pointer-events-none block h-6 w-11 rounded-full bg-[#DDD5F3] transition-colors peer-checked:bg-[#8A7CEE] peer-focus-visible:ring-2 peer-focus-visible:ring-[#9A82C8] peer-focus-visible:ring-offset-2",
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
        "line": 107,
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
        "line": 130,
        "detail": "YearCompareTable · text-[#DDD6F3]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 149,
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
        "line": 105,
        "detail": "PetShopModal · flex flex-col gap-2 rounded-2xl border-2 border-[#E3D4F5] bg-white/85 p-2",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 108,
        "detail": "PetShopModal · size-9 shrink-0 rounded-lg border border-[#E3D4F5]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 38,
        "detail": "petTileClass · border-[#E3D4F5] bg-white/85",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 49,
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
        "line": 92,
        "detail": "PetBagModal · grid aspect-[16/9] w-full place-items-center rounded-2xl border-2 border-[#E3D4F5] p-2",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-redeem-modal.tsx",
        "line": 80,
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
        "line": 153,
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
        "line": 48,
        "detail": ".ex-notebook-count · background: #e9ddfa",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 48,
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
        "line": 93,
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
        "line": 120,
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
        "line": 122,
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
        "source": "components/expenses/dashed-action-button.tsx",
        "line": 12,
        "detail": "DashedActionButton · inline-flex items-center justify-center gap-1.5 border border-[#ECE4FA]",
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
        "line": 14,
        "detail": "VARIANT_CLASS · rounded-xl border border-dashed border-[#ECE4FA] text-sm text-[#9C94C4]",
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
        "line": 55,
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
        "line": 191,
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
        "line": 307,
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
        "line": 73,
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
        "line": 102,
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
        "line": 28,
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
        "line": 252,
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
        "line": 264,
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
        "line": 295,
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
        "line": 243,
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
        "line": 395,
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
        "line": 480,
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
        "source": "components/expenses/theme.ts",
        "line": 63,
        "detail": "statusPanel · rounded-[var(--ex-list-radius,1rem)] border border-[var(--ex-line,#ECE4FA)] bg-[#FCFAFE]",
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
        "line": 442,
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
        "line": 461,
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
        "line": 482,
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
        "line": 113,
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
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 63,
        "detail": "rounded-[var(--ex-list-radius,1rem)] border border-[var(--ex-line,#ECE4FA)] bg-[#FCFAFE]",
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
        "line": 156,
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
        "line": 147,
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
        "line": 50,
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
      "drafts",
      "draftDetail"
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
          "drafts",
          "draftDetail"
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
        "line": 126,
        "detail": "PetShopModal · min-w-8 rounded-full bg-[#F1E7FD] px-2 py-1 text-xs font-bold tabular-nums text-[#5B3B8C]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 38,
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
        "line": 78,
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
        "line": 105,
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
        "line": 120,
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
        "line": 120,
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
        "line": 166,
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
        "line": 170,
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
        "line": 211,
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
        "line": 211,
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
        "line": 243,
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
        "line": 107,
        "detail": "YearCompareTable · border-b border-[#F2EEFA]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/year-compare-table.tsx",
        "line": 122,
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
        "line": 113,
        "detail": "BudgetBatchModal · flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA] bg-white",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 497,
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
      "transactions"
    ],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 78,
        "detail": "controlBackgroundHover · not-disabled:hover:bg-[#F3EFFC]",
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
        "line": 99,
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
        "line": 161,
        "detail": "CalendarHeader · grid size-8 shrink-0 place-items-center rounded-full text-[#9A82C8] hover:bg-[#F3EFFC] disabled:pointer-events-none disabled:opacity-40",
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
        "line": 182,
        "detail": "CalendarHeader · grid size-8 shrink-0 place-items-center rounded-full text-[#9A82C8] hover:bg-[#F3EFFC] disabled:pointer-events-none disabled:opacity-40",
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
        "line": 55,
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
        "line": 205,
        "detail": "modalTabs · rounded-full bg-[#F3EFFC] p-1",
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
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/icon-avatar.tsx",
        "line": 43,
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
        "line": 80,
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
        "line": 96,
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
        "source": "components/expenses/theme.ts",
        "line": 70,
        "detail": "softSelectedOption · border-[#9A82C8] bg-[#F3EFFC] text-[#9A82C8]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "home",
          "reports",
          "detail",
          "transactions",
          "categories",
          "recurring",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/account-picker-modal.tsx",
        "line": 73,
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
        "line": 102,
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
        "line": 488,
        "detail": "DashboardView · rounded-full bg-[#F3EFFC] px-2 py-0.5 text-[11px] tabular-nums text-[#9A82C8]",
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
        "line": 302,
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
        "line": 404,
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
        "line": 137,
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
        "line": 213,
        "detail": "ChoiceChip · bg-[#F3EFFC] text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 334,
        "detail": "AssetTrendChart · bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 216,
        "detail": "NetTrendChart · bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 116,
        "detail": "TrendBarChart · bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/trend-bar-chart.tsx",
        "line": 124,
        "detail": "TrendBarChart · flex w-full flex-col-reverse gap-px overflow-hidden rounded-t-md bg-[#F3EFFC]",
        "kind": "頁面或元件",
        "pages": [
          "reports"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 357,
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
        "line": 193,
        "detail": "SelectionBar · rounded-full bg-[#F3EFFC] px-3 py-1 text-xs text-[#9A82C8] disabled:opacity-40",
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
        "line": 442,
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
        "source": "components/expenses/button.tsx",
        "line": 96,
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
        "line": 106,
        "detail": "BudgetBatchModal · shrink-0 rounded-full bg-[#F3EFFC] px-3.5 py-2 text-xs text-[#9A82C8] disabled:opacity-40",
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
        "source": "components/expenses/pet-shop.tsx",
        "line": 268,
        "detail": "ShopTile · rounded-full bg-[#F3EFFC] px-2 py-0.5 text-[#9C94C4]",
        "kind": "頁面或元件",
        "pages": [
          "pet"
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
        "line": 70,
        "detail": "border-[#9A82C8] bg-[#F3EFFC] text-[#9A82C8]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 78,
        "detail": "not-disabled:hover:bg-[#F3EFFC]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 205,
        "detail": "rounded-full bg-[#F3EFFC] p-1",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 68,
        "detail": ".ex-notebook-back · background: var(--ex-hover)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 68,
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
        "line": 86,
        "detail": ".ex-notebook-category__add · background: var(--ex-hover)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 86,
        "detail": ".ex-notebook-category__add · background: var(--ex-hover)",
        "kind": "CSS條件來源",
        "pages": [
          "categories"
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
        "line": 349,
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
        "line": 356,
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
    "pages": [],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 50,
        "detail": ".ex-notebook-count--notice · color: #bb4c7b",
        "kind": "CSS定義",
        "pages": [],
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
        "line": 157,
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
      "assets",
      "detail",
      "data"
    ],
    "sources": [
      {
        "source": "components/expenses/button.tsx",
        "line": 11,
        "detail": "VARIANT_CLASS · rounded-full bg-[#D1517E] text-sm font-medium text-white shadow-none",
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
        "line": 218,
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
        "line": 37,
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
        "line": 68,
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
        "line": 317,
        "detail": "TransactionModal · shrink-0 text-xs text-[#D1517E]",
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
        "line": 366,
        "detail": "TransactionModal · text-xs text-[#9C94C4] hover:text-[#D1517E]",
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
        "line": 32,
        "detail": "BatchDraftList · text-xs text-[#D1517E]",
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
        "source": "components/expenses/confirm-modal.tsx",
        "line": 107,
        "detail": "ConfirmModal · text-sm text-[#D1517E]",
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
        "source": "components/expenses/ai/ai-compose-modal.tsx",
        "line": 309,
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
        "line": 351,
        "detail": "AiComposeModal · flex flex-col gap-2 rounded-2xl bg-[#FDEEF0] px-4 py-3 text-sm leading-relaxed text-[#D1517E]",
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
        "detail": "AiKeyModalBody · text-xs text-[#D1517E]",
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
        "line": 485,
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
        "line": 492,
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
        "line": 511,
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
        "line": 512,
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
        "line": 13,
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
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 267,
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
        "line": 208,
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
        "line": 359,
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
        "line": 395,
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
        "line": 461,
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
        "line": 475,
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
        "source": "components/expenses/theme.ts",
        "line": 98,
        "detail": "text.fieldError · text-xs font-normal text-[#D1517E]",
        "kind": "共用文字／色彩樣式",
        "pages": [
          "transactions",
          "settings"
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
        "line": 95,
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
        "source": "components/expenses/budget-modal.tsx",
        "line": 77,
        "detail": "BudgetModal · text-sm text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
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
        "line": 486,
        "detail": "ImportPanel · font-medium text-[#D1517E]",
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
        "line": 496,
        "detail": "ImportPanel · text-sm font-medium text-[#D1517E]",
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
        "line": 579,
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
        "line": 83,
        "detail": "PetRedeemModal · text-center text-xs text-[#D1517E]",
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
        "source": "components/expenses/theme.ts",
        "line": 98,
        "detail": "text-xs font-normal text-[#D1517E]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 53,
        "detail": ".ex-notebook-section--danger .ex-notebook-row__title · color: var(--ex-danger)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 53,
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
        "line": 155,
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
        "line": 155,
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
    "pages": [],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/notebook.css",
        "line": 50,
        "detail": ".ex-notebook-count--notice · background: #fce2ef",
        "kind": "CSS定義",
        "pages": [],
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
        "line": 57,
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
        "line": 351,
        "detail": "AiComposeModal · flex flex-col gap-2 rounded-2xl bg-[#FDEEF0] px-4 py-3 text-sm leading-relaxed text-[#D1517E]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
        "line": 485,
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
        "line": 395,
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
        "line": 95,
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
        "line": 371,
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
        "line": 344,
        "detail": "AiComposeModal · rounded-2xl bg-[#FDF4E7] px-4 py-3 text-sm leading-relaxed text-[#9A7430]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/more/ai-drafts/ai-drafts-view.tsx",
        "line": 105,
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
        "line": 147,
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
        "line": 107,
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
        "line": 70,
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
        "line": 105,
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
        "line": 109,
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
        "line": 71,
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
        "line": 193,
        "detail": "#FBF3DE",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 26,
        "detail": ".ex-notebook-label--plain, .ex-settings .ex-notebook-section__heading .ex-notebook-label:not(.ex-notebook-label--bookmark) · background: var(--ex-section-label-bg)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 26,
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
        "line": 34,
        "detail": ".ex-notebook-label--bookmark::after · background: var(--ex-section-label-bg)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 34,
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
        "line": 105,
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
        "line": 344,
        "detail": "AiComposeModal · rounded-2xl bg-[#FDF4E7] px-4 py-3 text-sm leading-relaxed text-[#9A7430]",
        "kind": "頁面或元件",
        "pages": [
          "home",
          "transactions"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/ai/ai-key-modal.tsx",
        "line": 70,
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
        "line": 105,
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
        "line": 147,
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
        "line": 107,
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
        "line": 52,
        "detail": ".ex-notebook-status--ready · color: #408c7b",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 52,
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
      "detail",
      "transactions",
      "data"
    ],
    "sources": [
      {
        "source": "components/expenses/ai/ai-draft-list.tsx",
        "line": 84,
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
        "line": 71,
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
        "line": 594,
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
        "source": "app/tools/expenses/(workspace)/assets/[id]/account-detail-view.tsx",
        "line": 474,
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
        "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
        "line": 652,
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
        "line": 94,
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
        "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
        "line": 477,
        "detail": "ImportPanel · font-medium text-[#2FAE82]",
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
        "line": 84,
        "detail": "PetRedeemModal · text-center text-xs text-[#2FAE82]",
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
        "line": 597,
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
        "line": 94,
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
        "line": 70,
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
        "line": 57,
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
      "draftDetail",
      "home",
      "assets"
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
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 244,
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
        "line": 538,
        "detail": "TransactionsView · ex-search-input min-w-0 w-full bg-transparent text-sm text-[#4A3B7C] outline-none placeholder:text-[#9C94C4]",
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
        "line": 106,
        "detail": ".ex-paper-list--embedded · background: transparent",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 106,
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
        "line": 112,
        "detail": ".ex-paper-list__row--nested · background: transparent",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 112,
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
          "trash",
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 119,
        "detail": ".ex-paper-sublist · background: transparent",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 119,
        "detail": ".ex-paper-sublist · background: transparent",
        "kind": "CSS條件來源",
        "pages": [
          "reports",
          "assets",
          "categories",
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 127,
        "detail": ".ex-paper-breakdown · background: transparent",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 127,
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
        "line": 83,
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
      "drafts",
      "draftDetail"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 173,
        "detail": "#F5EFFF",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 75,
        "detail": ".ex-notebook-toolbar[data-stuck=\"true\"] · background: var(--ex-sticky)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 75,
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
          "drafts",
          "draftDetail"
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
        "line": 336,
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
        "source": "components/expenses/confirm-modal.tsx",
        "line": 109,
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
        "line": 51,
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
          "trash",
          "drafts",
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
        "source": "components/expenses/date-filter-picker.tsx",
        "line": 251,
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
        "line": 237,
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
        "line": 264,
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
        "line": 295,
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
    "hex": "#FCFAFE",
    "family": "白色、灰色與透明",
    "opacity": 100,
    "swatchClass": "bg-[#FCFAFE]",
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
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 63,
        "detail": "statusPanel · rounded-[var(--ex-list-radius,1rem)] border border-[var(--ex-line,#ECE4FA)] bg-[#FCFAFE]",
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
        "source": "components/expenses/theme.ts",
        "line": 63,
        "detail": "rounded-[var(--ex-list-radius,1rem)] border border-[var(--ex-line,#ECE4FA)] bg-[#FCFAFE]",
        "kind": "主題定義",
        "pages": [],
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
      "reports",
      "home",
      "settings"
    ],
    "directPages": [],
    "sources": [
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
        "line": 158,
        "detail": ".ex-pet-os__body · background: var(--ex-paper-solid)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 158,
        "detail": ".ex-pet-os__body · background: var(--ex-paper-solid)",
        "kind": "CSS條件來源",
        "pages": [
          "home",
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 159,
        "detail": ".ex-pet-os__body::after · background: var(--ex-paper-solid)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 159,
        "detail": ".ex-pet-os__body::after · background: var(--ex-paper-solid)",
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
        "line": 59,
        "detail": ".ex-notebook-nav · background: #fffcff",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 59,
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
        "line": 72,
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
        "line": 90,
        "detail": "Modal · flex min-h-0 w-full max-w-[430px] flex-col overflow-hidden bg-white",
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
        "line": 9,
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
        "source": "components/expenses/button.tsx",
        "line": 10,
        "detail": "VARIANT_CLASS · rounded-full bg-[#8A7CEE] text-sm font-medium text-white shadow-[0_8px_20px_-6px_rgba(154,130,200,0.6)]",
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
        "detail": "VARIANT_CLASS · rounded-full bg-[#D1517E] text-sm font-medium text-white shadow-none",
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
        "line": 129,
        "detail": "tabActiveSolid · bg-[#8A7CEE] text-white",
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
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/amount-keypad.tsx",
        "line": 55,
        "detail": "KeyButton · bg-[#8A7CEE] text-white",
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
        "line": 55,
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
        "line": 212,
        "detail": "petTabs · rounded-full bg-white p-1",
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
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 213,
        "detail": "petTabs · bg-[#9B7BD6] text-white shadow-none",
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
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 206,
        "detail": "modalTabs · bg-white text-[#6F5FD6] shadow-[0_2px_8px_-2px_rgba(111,95,214,0.4)]",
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
          "draftDetail",
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/button.tsx",
        "line": 191,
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
        "line": 73,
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
        "line": 102,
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
        "line": 252,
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
        "line": 39,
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
          "drafts",
          "draftDetail"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
        "line": 395,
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
        "line": 162,
        "detail": "SelectionBar · rounded-full bg-[#8A7CEE] px-3.5 py-1 text-xs font-bold text-white disabled:opacity-40",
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
        "source": "components/expenses/theme.ts",
        "line": 127,
        "detail": "activeSolid · bg-[#6F5ED4] text-white",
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
        "source": "components/expenses/selection-bar.tsx",
        "line": 217,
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
        "line": 442,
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
        "line": 285,
        "detail": "Switch · pointer-events-none absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/data-management-modal.tsx",
        "line": 86,
        "detail": "DataManagementModal · rounded-xl border border-[var(--ex-line,#D5C7ED)] bg-white p-3",
        "kind": "頁面或元件",
        "pages": [
          "settings"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
        "line": 461,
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
        "line": 482,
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
        "line": 113,
        "detail": "BudgetBatchModal · flex flex-col divide-y divide-[#F2EEFA] overflow-hidden rounded-2xl border border-[#ECE4FA] bg-white",
        "kind": "頁面或元件",
        "pages": [
          "budgets"
        ],
        "directPages": []
      },
      {
        "source": "app/tools/expenses/(workspace)/recurring/recurring-view.tsx",
        "line": 351,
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
        "line": 359,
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
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 345,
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
        "line": 464,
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
        "line": 156,
        "detail": "PetModalButton · linear-gradient(180deg, #FFFFFF, #EFE4FB)",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-modal.tsx",
        "line": 165,
        "detail": "PetModalButton · text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 258,
        "detail": "ShopTile · absolute right-1.5 top-1.5 rounded-full bg-[#5B3B8C]/75 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-bag-modal.tsx",
        "line": 150,
        "detail": "PetBagModal · absolute right-1.5 top-1.5 rounded-full bg-[#9B7BD6] px-1.5 py-0.5 text-[10px] font-bold leading-none text-white",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-bag-modal.tsx",
        "line": 156,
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
        "line": 72,
        "detail": "rounded-full border border-[var(--ex-line,#D5C7ED)] bg-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 127,
        "detail": "bg-[#6F5ED4] text-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 129,
        "detail": "bg-[#8A7CEE] text-white",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 176,
        "detail": "#FFFFFF",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 206,
        "detail": "bg-white text-[#6F5FD6] shadow-[0_2px_8px_-2px_rgba(111,95,214,0.4)]",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 212,
        "detail": "rounded-full bg-white p-1",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 213,
        "detail": "bg-[#9B7BD6] text-white shadow-none",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/theme.ts",
        "line": 220,
        "detail": "border-[#8A7CEE] bg-[#8A7CEE] text-white",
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
        "line": 56,
        "detail": ".ex-mobile-nav · background: white",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 56,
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
        "line": 69,
        "detail": ".ex-notebook-back:hover · background: white",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 69,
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
        "line": 354,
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
        "line": 171,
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
      "draftDetail"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/theme.ts",
        "line": 163,
        "detail": "#FFFFFFA6",
        "kind": "主題定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 40,
        "detail": ".ex-notebook-list, .ex-paper-surface · background: var(--ex-paper)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 40,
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
        "detail": ".ex-notebook-card · background: var(--ex-paper)",
        "kind": "CSS定義",
        "pages": [],
        "directPages": []
      },
      {
        "source": "components/expenses/notebook.css",
        "line": 89,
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
    "directPages": [
      "pet"
    ],
    "sources": [
      {
        "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
        "line": 406,
        "detail": "PetView · absolute right-3 top-20 z-10 flex flex-col items-end gap-2 rounded-2xl bg-[#FFFFFFB3] p-2",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": [
          "pet"
        ]
      },
      {
        "source": "components/expenses/pet-help-modal.tsx",
        "line": 29,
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
    "directPages": [],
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
      }
    ]
  },
  {
    "hex": "#FFFFFFD9",
    "family": "白色、灰色與透明",
    "opacity": 85,
    "swatchClass": "bg-[#FFFFFFD9]",
    "pages": [
      "pet"
    ],
    "directPages": [],
    "sources": [
      {
        "source": "components/expenses/pet-shop.tsx",
        "line": 105,
        "detail": "PetShopModal · flex flex-col gap-2 rounded-2xl border-2 border-[#E3D4F5] bg-white/85 p-2",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-ui.tsx",
        "line": 38,
        "detail": "petTileClass · border-[#E3D4F5] bg-white/85",
        "kind": "頁面或元件",
        "pages": [
          "pet"
        ],
        "directPages": []
      },
      {
        "source": "components/expenses/pet-redeem-modal.tsx",
        "line": 80,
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
        "line": 355,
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
