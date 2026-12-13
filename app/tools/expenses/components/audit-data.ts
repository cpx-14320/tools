// 元件及樣式盤點快照；展示元件本身仍直接引用正式共用元件。
export const auditInfo = {
  "date": "2026-12-13",
  "tailwind": "4.3.3",
  "scope": "notebook.css、theme.ts及16個記帳本頁面直接引用的元件；間距以根字級16px與一般畫面變數換算。"
};

export const pageAudit = [
  {
    "id": "home",
    "label": "首頁",
    "source": "app/tools/expenses/(workspace)/dashboard-view.tsx",
    "href": "/tools/expenses",
    "components": [
      {
        "name": "NotebookHeader",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "PetOsBubble",
        "source": "components/expenses/pet-os-bubble.tsx"
      },
      {
        "name": "MonthFilterPicker",
        "source": "components/expenses/date-filter-picker.tsx"
      },
      {
        "name": "TransactionModal",
        "source": "components/expenses/transaction-modal.tsx"
      },
      {
        "name": "FloatingAddButton",
        "source": "components/expenses/floating-add-button.tsx"
      },
      {
        "name": "AiEntryButton",
        "source": "components/expenses/ai/ai-entry-button.tsx"
      },
      {
        "name": "ConfirmModal",
        "source": "components/expenses/confirm-modal.tsx"
      },
      {
        "name": "NotebookSheet",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "Card",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "CardBody",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "KpiLabel",
        "source": "components/expenses/kpi-card.tsx"
      },
      {
        "name": "HiddenAmountsToggle",
        "source": "components/expenses/hidden-amounts.tsx"
      },
      {
        "name": "NotebookHeading",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "EmptyListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListItem",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListProgressRow",
        "source": "components/expenses/list-progress-row.tsx"
      },
      {
        "name": "ExpandToggle",
        "source": "components/expenses/expand-toggle.tsx"
      },
      {
        "name": "ListRow",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "TransactionRowLabel",
        "source": "components/expenses/transaction-row-label.tsx"
      }
    ]
  },
  {
    "id": "reports",
    "label": "報表",
    "source": "app/tools/expenses/(workspace)/reports/reports-view.tsx",
    "href": "/tools/expenses/reports",
    "components": [
      {
        "name": "YearPickerModal",
        "source": "components/expenses/year-picker-modal.tsx"
      },
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "DateFilterPicker",
        "source": "components/expenses/date-filter-picker.tsx"
      },
      {
        "name": "StickyToolbar",
        "source": "components/expenses/sticky-toolbar.tsx"
      },
      {
        "name": "SegmentedControl",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "ComparePicker",
        "source": "components/expenses/compare-picker.tsx"
      },
      {
        "name": "NotebookSheet",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "KpiCard",
        "source": "components/expenses/kpi-card.tsx"
      },
      {
        "name": "DeltaBadge",
        "source": "components/expenses/delta-badge.tsx"
      },
      {
        "name": "NotebookHeading",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "Card",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "CardBody",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "DonutChart",
        "source": "components/expenses/donut-chart.tsx"
      },
      {
        "name": "ListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListItem",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListProgressRow",
        "source": "components/expenses/list-progress-row.tsx"
      },
      {
        "name": "ChoiceChip",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "AssetTrendChart",
        "source": "components/expenses/trend-bar-chart.tsx"
      },
      {
        "name": "ListRow",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "YearCompareTable",
        "source": "components/expenses/year-compare-table.tsx"
      },
      {
        "name": "ExpandToggle",
        "source": "components/expenses/expand-toggle.tsx"
      },
      {
        "name": "NetTrendChart",
        "source": "components/expenses/trend-bar-chart.tsx"
      },
      {
        "name": "TrendBarChart",
        "source": "components/expenses/trend-bar-chart.tsx"
      }
    ]
  },
  {
    "id": "assets",
    "label": "帳戶",
    "source": "app/tools/expenses/(workspace)/assets/assets-view.tsx",
    "href": "/tools/expenses/assets",
    "components": [
      {
        "name": "NotebookHeading",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "ListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListProgressRow",
        "source": "components/expenses/list-progress-row.tsx"
      },
      {
        "name": "ListItem",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListRow",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "DateFilterPicker",
        "source": "components/expenses/date-filter-picker.tsx"
      },
      {
        "name": "FloatingSecondaryButton",
        "source": "components/expenses/floating-add-button.tsx"
      },
      {
        "name": "LineIcon",
        "source": "components/expenses/line-icon-button.tsx"
      },
      {
        "name": "FloatingAddButton",
        "source": "components/expenses/floating-add-button.tsx"
      },
      {
        "name": "AccountModal",
        "source": "components/expenses/account-modal.tsx"
      },
      {
        "name": "TransferModal",
        "source": "components/expenses/transfer-modal.tsx"
      },
      {
        "name": "NotebookSheet",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "Card",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "CardBody",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "KpiLabel",
        "source": "components/expenses/kpi-card.tsx"
      },
      {
        "name": "KpiCard",
        "source": "components/expenses/kpi-card.tsx"
      },
      {
        "name": "EmptyListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "TransactionRowLabel",
        "source": "components/expenses/transaction-row-label.tsx"
      },
      {
        "name": "ExpandToggle",
        "source": "components/expenses/expand-toggle.tsx"
      }
    ]
  },
  {
    "id": "detail",
    "label": "帳戶明細",
    "source": "app/tools/expenses/(workspace)/assets/[id]/account-detail-view.tsx",
    "href": "/tools/expenses/assets",
    "components": [
      {
        "name": "BackLink",
        "source": "components/expenses/back-link.tsx"
      },
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "DateFilterPicker",
        "source": "components/expenses/date-filter-picker.tsx"
      },
      {
        "name": "LineIconButton",
        "source": "components/expenses/line-icon-button.tsx"
      },
      {
        "name": "Field",
        "source": "components/expenses/modal.tsx"
      },
      {
        "name": "SelectField",
        "source": "components/expenses/select-field.tsx"
      },
      {
        "name": "AccountPickerModal",
        "source": "components/expenses/account-picker-modal.tsx"
      },
      {
        "name": "AccountModal",
        "source": "components/expenses/account-modal.tsx"
      },
      {
        "name": "ConfirmModal",
        "source": "components/expenses/confirm-modal.tsx"
      },
      {
        "name": "TransactionModal",
        "source": "components/expenses/transaction-modal.tsx"
      },
      {
        "name": "TransferModal",
        "source": "components/expenses/transfer-modal.tsx"
      },
      {
        "name": "NotebookSheet",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "NotebookHeading",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "Card",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "CardBody",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "IconAvatar",
        "source": "components/expenses/icon-avatar.tsx"
      },
      {
        "name": "ReconcileModal",
        "source": "components/expenses/reconcile-modal.tsx"
      },
      {
        "name": "StickyToolbar",
        "source": "components/expenses/sticky-toolbar.tsx"
      },
      {
        "name": "SelectionToggle",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "SegmentedControl",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "SelectionBar",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "EmptyListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListItem",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "BreakdownToggle",
        "source": "components/expenses/transaction-breakdown.tsx"
      },
      {
        "name": "SelectionDot",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "TransactionRowLabel",
        "source": "components/expenses/transaction-row-label.tsx"
      },
      {
        "name": "TransactionBreakdown",
        "source": "components/expenses/transaction-breakdown.tsx"
      }
    ]
  },
  {
    "id": "transactions",
    "label": "收支明細",
    "source": "app/tools/expenses/(workspace)/transactions/transactions-view.tsx",
    "href": "/tools/expenses/transactions",
    "components": [
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "DateFilterPicker",
        "source": "components/expenses/date-filter-picker.tsx"
      },
      {
        "name": "LineIconButton",
        "source": "components/expenses/line-icon-button.tsx"
      },
      {
        "name": "FloatingAddButton",
        "source": "components/expenses/floating-add-button.tsx"
      },
      {
        "name": "AiEntryButton",
        "source": "components/expenses/ai/ai-entry-button.tsx"
      },
      {
        "name": "TransactionModal",
        "source": "components/expenses/transaction-modal.tsx"
      },
      {
        "name": "Modal",
        "source": "components/expenses/modal.tsx"
      },
      {
        "name": "ModalFooter",
        "source": "components/expenses/modal.tsx"
      },
      {
        "name": "OptionGrid",
        "source": "components/expenses/option-grid.tsx"
      },
      {
        "name": "StickyToolbar",
        "source": "components/expenses/sticky-toolbar.tsx"
      },
      {
        "name": "SegmentedControl",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "SelectionToggle",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "SelectionBar",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "NotebookSheet",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "FaIcon",
        "source": "components/expenses/fa-icon.tsx"
      },
      {
        "name": "ConfirmModal",
        "source": "components/expenses/confirm-modal.tsx"
      },
      {
        "name": "Card",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "CardBody",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "ListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListItem",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "BreakdownToggle",
        "source": "components/expenses/transaction-breakdown.tsx"
      },
      {
        "name": "SelectionDot",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "TransactionRowLabel",
        "source": "components/expenses/transaction-row-label.tsx"
      },
      {
        "name": "TransactionBreakdown",
        "source": "components/expenses/transaction-breakdown.tsx"
      }
    ]
  },
  {
    "id": "settings",
    "label": "設定",
    "source": "app/tools/expenses/(workspace)/more/more-view.tsx",
    "href": "/tools/expenses/more",
    "components": [
      {
        "name": "NotebookHeader",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "NotebookSheet",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "NotebookSection",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "IconAvatar",
        "source": "components/expenses/icon-avatar.tsx"
      },
      {
        "name": "AiSettingsSection",
        "source": "components/expenses/ai/ai-settings-section.tsx"
      },
      {
        "name": "ConfirmModal",
        "source": "components/expenses/confirm-modal.tsx"
      }
    ]
  },
  {
    "id": "categories",
    "label": "收支分類",
    "source": "app/tools/expenses/(workspace)/categories/categories-view.tsx",
    "href": "/tools/expenses/categories",
    "components": [
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "LineIconButton",
        "source": "components/expenses/line-icon-button.tsx"
      },
      {
        "name": "FloatingAddButton",
        "source": "components/expenses/floating-add-button.tsx"
      },
      {
        "name": "CategoryModal",
        "source": "components/expenses/category-modal.tsx"
      },
      {
        "name": "CategoryBatchModal",
        "source": "components/expenses/category-batch-modal.tsx"
      },
      {
        "name": "Modal",
        "source": "components/expenses/modal.tsx"
      },
      {
        "name": "ModalFooter",
        "source": "components/expenses/modal.tsx"
      },
      {
        "name": "AccountPickerModal",
        "source": "components/expenses/account-picker-modal.tsx"
      },
      {
        "name": "ConfirmModal",
        "source": "components/expenses/confirm-modal.tsx"
      },
      {
        "name": "StickyToolbar",
        "source": "components/expenses/sticky-toolbar.tsx"
      },
      {
        "name": "SegmentedControl",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "SortToggle",
        "source": "components/expenses/sort-controls.tsx"
      },
      {
        "name": "SelectionToggle",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "SelectionBar",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "NotebookSheet",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "ListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListRow",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "Badge",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "SortArrows",
        "source": "components/expenses/sort-controls.tsx"
      },
      {
        "name": "SelectionDot",
        "source": "components/expenses/selection-bar.tsx"
      }
    ]
  },
  {
    "id": "budgets",
    "label": "預算設定",
    "source": "app/tools/expenses/(workspace)/budgets/budgets-view.tsx",
    "href": "/tools/expenses/budgets",
    "components": [
      {
        "name": "StickyToolbar",
        "source": "components/expenses/sticky-toolbar.tsx"
      },
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "SelectionToggle",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "SelectionBar",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "NotebookSheet",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "ListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListRow",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "SelectionDot",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "BudgetModal",
        "source": "components/expenses/budget-modal.tsx"
      },
      {
        "name": "BudgetBatchModal",
        "source": "components/expenses/budget-batch-modal.tsx"
      },
      {
        "name": "ConfirmModal",
        "source": "components/expenses/confirm-modal.tsx"
      }
    ]
  },
  {
    "id": "accountTypes",
    "label": "帳戶類型",
    "source": "app/tools/expenses/(workspace)/account-types/account-types-view.tsx",
    "href": "/tools/expenses/account-types",
    "components": [
      {
        "name": "NotebookSection",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "ListRow",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "SortArrows",
        "source": "components/expenses/sort-controls.tsx"
      },
      {
        "name": "SelectionDot",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "StickyToolbar",
        "source": "components/expenses/sticky-toolbar.tsx"
      },
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "SortToggle",
        "source": "components/expenses/sort-controls.tsx"
      },
      {
        "name": "SelectionToggle",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "SelectionBar",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "FloatingAddButton",
        "source": "components/expenses/floating-add-button.tsx"
      },
      {
        "name": "AccountTypeModal",
        "source": "components/expenses/account-type-modal.tsx"
      },
      {
        "name": "AccountTypeBatchModal",
        "source": "components/expenses/account-type-batch-modal.tsx"
      },
      {
        "name": "ConfirmModal",
        "source": "components/expenses/confirm-modal.tsx"
      },
      {
        "name": "NotebookSheet",
        "source": "components/expenses/notebook.tsx"
      }
    ]
  },
  {
    "id": "goals",
    "label": "存錢目標",
    "source": "app/tools/expenses/(workspace)/goals/goals-view.tsx",
    "href": "/tools/expenses/goals",
    "components": [
      {
        "name": "StickyToolbar",
        "source": "components/expenses/sticky-toolbar.tsx"
      },
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "SelectionToggle",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "SelectionBar",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "FloatingAddButton",
        "source": "components/expenses/floating-add-button.tsx"
      },
      {
        "name": "GoalModal",
        "source": "components/expenses/goal-modal.tsx"
      },
      {
        "name": "ConfirmModal",
        "source": "components/expenses/confirm-modal.tsx"
      },
      {
        "name": "NotebookSheet",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "NotebookHeading",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "EmptyListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListItem",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "SelectionDot",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "IconAvatar",
        "source": "components/expenses/icon-avatar.tsx"
      },
      {
        "name": "Badge",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "ProgressBar",
        "source": "components/expenses/progress-bar.tsx"
      }
    ]
  },
  {
    "id": "recurring",
    "label": "固定收支",
    "source": "app/tools/expenses/(workspace)/recurring/recurring-view.tsx",
    "href": "/tools/expenses/recurring",
    "components": [
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "FloatingAddButton",
        "source": "components/expenses/floating-add-button.tsx"
      },
      {
        "name": "StickyToolbar",
        "source": "components/expenses/sticky-toolbar.tsx"
      },
      {
        "name": "SegmentedControl",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "SelectionToggle",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "SelectionBar",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "RecurringRuleModal",
        "source": "components/expenses/recurring-rule-modal.tsx"
      },
      {
        "name": "ConfirmModal",
        "source": "components/expenses/confirm-modal.tsx"
      },
      {
        "name": "NotebookSheet",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "NotebookHeading",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "Card",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "CardBody",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "ListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ListItem",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "SelectionDot",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "IconAvatar",
        "source": "components/expenses/icon-avatar.tsx"
      },
      {
        "name": "ExpandToggle",
        "source": "components/expenses/expand-toggle.tsx"
      },
      {
        "name": "EmptyListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "Badge",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "LineIconButton",
        "source": "components/expenses/line-icon-button.tsx"
      },
      {
        "name": "ProgressBar",
        "source": "components/expenses/progress-bar.tsx"
      }
    ]
  },
  {
    "id": "data",
    "label": "匯出／匯入",
    "source": "app/tools/expenses/(workspace)/more/data/data-view.tsx",
    "href": "/tools/expenses/more/data",
    "components": [
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "SegmentedControl",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "NotebookSheet",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "NotebookSection",
        "source": "components/expenses/notebook.tsx"
      },
      {
        "name": "CardBody",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "DateField",
        "source": "components/expenses/date-field.tsx"
      },
      {
        "name": "Button",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "Card",
        "source": "components/expenses/card.tsx"
      },
      {
        "name": "ButtonLink",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "NotebookIcon",
        "source": "components/expenses/notebook.tsx"
      }
    ]
  },
  {
    "id": "trash",
    "label": "最近刪除",
    "source": "app/tools/expenses/(workspace)/more/trash/trash-view.tsx",
    "href": "/tools/expenses/more/trash",
    "components": [
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "StickyToolbar",
        "source": "components/expenses/sticky-toolbar.tsx"
      },
      {
        "name": "SegmentedControl",
        "source": "components/expenses/button.tsx"
      },
      {
        "name": "SelectionBar",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "ListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "SelectionDot",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "TransactionRowLabel",
        "source": "components/expenses/transaction-row-label.tsx"
      },
      {
        "name": "ListRow",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "ConfirmModal",
        "source": "components/expenses/confirm-modal.tsx"
      }
    ]
  },
  {
    "id": "drafts",
    "label": "AI待確認",
    "source": "app/tools/expenses/(workspace)/more/ai-drafts/ai-drafts-view.tsx",
    "href": "/tools/expenses/more/ai-drafts",
    "components": [
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "StickyToolbar",
        "source": "components/expenses/sticky-toolbar.tsx"
      },
      {
        "name": "SelectionBar",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "ListCard",
        "source": "components/expenses/list-row.tsx"
      },
      {
        "name": "SelectionDot",
        "source": "components/expenses/selection-bar.tsx"
      },
      {
        "name": "IconAvatar",
        "source": "components/expenses/icon-avatar.tsx"
      },
      {
        "name": "ConfirmModal",
        "source": "components/expenses/confirm-modal.tsx"
      }
    ]
  },
  {
    "id": "draftDetail",
    "label": "AI解析明細",
    "source": "app/tools/expenses/(workspace)/more/ai-drafts/[id]/ai-draft-detail-view.tsx",
    "href": "/tools/expenses/more/ai-drafts",
    "components": [
      {
        "name": "PageHeader",
        "source": "components/expenses/page-header.tsx"
      },
      {
        "name": "BackLink",
        "source": "components/expenses/back-link.tsx"
      },
      {
        "name": "AiDraftList",
        "source": "components/expenses/ai/ai-draft-list.tsx"
      },
      {
        "name": "TransactionModal",
        "source": "components/expenses/transaction-modal.tsx"
      }
    ]
  },
  {
    "id": "pet",
    "label": "養成",
    "source": "app/tools/expenses/(workspace)/pet/pet-view.tsx",
    "href": "/tools/expenses/pet",
    "components": [
      {
        "name": "IconImg",
        "source": "components/expenses/icon-img.tsx"
      },
      {
        "name": "PetSprite",
        "source": "components/expenses/pet-sprite.tsx"
      },
      {
        "name": "PetHelpModal",
        "source": "components/expenses/pet-help-modal.tsx"
      },
      {
        "name": "PetShopModal",
        "source": "components/expenses/pet-shop.tsx"
      },
      {
        "name": "PetBuyResultModal",
        "source": "components/expenses/pet-buy-result-modal.tsx"
      },
      {
        "name": "PetBagModal",
        "source": "components/expenses/pet-bag-modal.tsx"
      },
      {
        "name": "PetSigninModal",
        "source": "components/expenses/pet-signin-modal.tsx"
      },
      {
        "name": "PetRedeemModal",
        "source": "components/expenses/pet-redeem-modal.tsx"
      }
    ]
  }
];

export const componentAudit = [
  {
    "name": "PageHeader",
    "source": "components/expenses/page-header.tsx",
    "pages": [
      "報表",
      "帳戶",
      "帳戶明細",
      "收支明細",
      "收支分類",
      "預算設定",
      "帳戶類型",
      "存錢目標",
      "固定收支",
      "匯出／匯入",
      "最近刪除",
      "AI待確認",
      "AI解析明細"
    ]
  },
  {
    "name": "HelpDescription",
    "source": "components/expenses/help-description.tsx",
    "pages": [
      "報表",
      "帳戶",
      "帳戶明細",
      "收支明細",
      "收支分類",
      "預算設定",
      "帳戶類型",
      "存錢目標",
      "固定收支",
      "匯出／匯入",
      "最近刪除",
      "AI待確認",
      "AI解析明細"
    ]
  },
  {
    "name": "NotebookSheet",
    "source": "components/expenses/notebook.tsx",
    "pages": [
      "首頁",
      "報表",
      "帳戶",
      "帳戶明細",
      "收支明細",
      "設定",
      "收支分類",
      "預算設定",
      "帳戶類型",
      "存錢目標",
      "固定收支",
      "匯出／匯入"
    ]
  },
  {
    "name": "ConfirmModal",
    "source": "components/expenses/confirm-modal.tsx",
    "pages": [
      "首頁",
      "帳戶明細",
      "收支明細",
      "設定",
      "收支分類",
      "預算設定",
      "帳戶類型",
      "存錢目標",
      "固定收支",
      "最近刪除",
      "AI待確認"
    ]
  },
  {
    "name": "ListCard",
    "source": "components/expenses/list-row.tsx",
    "pages": [
      "首頁",
      "報表",
      "帳戶",
      "帳戶明細",
      "收支明細",
      "收支分類",
      "預算設定",
      "存錢目標",
      "固定收支",
      "最近刪除",
      "AI待確認"
    ]
  },
  {
    "name": "StickyToolbar",
    "source": "components/expenses/sticky-toolbar.tsx",
    "pages": [
      "報表",
      "帳戶明細",
      "收支明細",
      "收支分類",
      "預算設定",
      "帳戶類型",
      "存錢目標",
      "固定收支",
      "最近刪除",
      "AI待確認"
    ]
  },
  {
    "name": "SelectionBar",
    "source": "components/expenses/selection-bar.tsx",
    "pages": [
      "帳戶明細",
      "收支明細",
      "收支分類",
      "預算設定",
      "帳戶類型",
      "存錢目標",
      "固定收支",
      "最近刪除",
      "AI待確認"
    ]
  },
  {
    "name": "SelectionDot",
    "source": "components/expenses/selection-bar.tsx",
    "pages": [
      "帳戶明細",
      "收支明細",
      "收支分類",
      "預算設定",
      "帳戶類型",
      "存錢目標",
      "固定收支",
      "最近刪除",
      "AI待確認"
    ]
  },
  {
    "name": "FloatingAddButton",
    "source": "components/expenses/floating-add-button.tsx",
    "pages": [
      "首頁",
      "帳戶",
      "收支明細",
      "收支分類",
      "帳戶類型",
      "存錢目標",
      "固定收支"
    ]
  },
  {
    "name": "Card",
    "source": "components/expenses/card.tsx",
    "pages": [
      "首頁",
      "報表",
      "帳戶",
      "帳戶明細",
      "收支明細",
      "固定收支",
      "匯出／匯入"
    ]
  },
  {
    "name": "CardBody",
    "source": "components/expenses/card.tsx",
    "pages": [
      "首頁",
      "報表",
      "帳戶",
      "帳戶明細",
      "收支明細",
      "固定收支",
      "匯出／匯入"
    ]
  },
  {
    "name": "ListItem",
    "source": "components/expenses/list-row.tsx",
    "pages": [
      "首頁",
      "報表",
      "帳戶",
      "帳戶明細",
      "收支明細",
      "存錢目標",
      "固定收支"
    ]
  },
  {
    "name": "ListRow",
    "source": "components/expenses/list-row.tsx",
    "pages": [
      "首頁",
      "報表",
      "帳戶",
      "收支分類",
      "預算設定",
      "帳戶類型",
      "最近刪除"
    ]
  },
  {
    "name": "SegmentedControl",
    "source": "components/expenses/button.tsx",
    "pages": [
      "報表",
      "帳戶明細",
      "收支明細",
      "收支分類",
      "固定收支",
      "匯出／匯入",
      "最近刪除"
    ]
  },
  {
    "name": "SelectionToggle",
    "source": "components/expenses/selection-bar.tsx",
    "pages": [
      "帳戶明細",
      "收支明細",
      "收支分類",
      "預算設定",
      "帳戶類型",
      "存錢目標",
      "固定收支"
    ]
  },
  {
    "name": "NotebookHeading",
    "source": "components/expenses/notebook.tsx",
    "pages": [
      "首頁",
      "報表",
      "帳戶",
      "帳戶明細",
      "存錢目標",
      "固定收支"
    ]
  },
  {
    "name": "EmptyListCard",
    "source": "components/expenses/list-row.tsx",
    "pages": [
      "首頁",
      "帳戶",
      "帳戶明細",
      "存錢目標",
      "固定收支"
    ]
  },
  {
    "name": "TransactionRowLabel",
    "source": "components/expenses/transaction-row-label.tsx",
    "pages": [
      "首頁",
      "帳戶",
      "帳戶明細",
      "收支明細",
      "最近刪除"
    ]
  },
  {
    "name": "IconAvatar",
    "source": "components/expenses/icon-avatar.tsx",
    "pages": [
      "帳戶明細",
      "設定",
      "存錢目標",
      "固定收支",
      "AI待確認"
    ]
  },
  {
    "name": "TransactionModal",
    "source": "components/expenses/transaction-modal.tsx",
    "pages": [
      "首頁",
      "帳戶明細",
      "收支明細",
      "AI解析明細"
    ]
  },
  {
    "name": "ExpandToggle",
    "source": "components/expenses/expand-toggle.tsx",
    "pages": [
      "首頁",
      "報表",
      "帳戶",
      "固定收支"
    ]
  },
  {
    "name": "DateFilterPicker",
    "source": "components/expenses/date-filter-picker.tsx",
    "pages": [
      "報表",
      "帳戶",
      "帳戶明細",
      "收支明細"
    ]
  },
  {
    "name": "LineIconButton",
    "source": "components/expenses/line-icon-button.tsx",
    "pages": [
      "帳戶明細",
      "收支明細",
      "收支分類",
      "固定收支"
    ]
  },
  {
    "name": "ListProgressRow",
    "source": "components/expenses/list-progress-row.tsx",
    "pages": [
      "首頁",
      "報表",
      "帳戶"
    ]
  },
  {
    "name": "NotebookSection",
    "source": "components/expenses/notebook.tsx",
    "pages": [
      "設定",
      "帳戶類型",
      "匯出／匯入"
    ]
  },
  {
    "name": "Badge",
    "source": "components/expenses/button.tsx",
    "pages": [
      "收支分類",
      "存錢目標",
      "固定收支"
    ]
  },
  {
    "name": "NotebookHeader",
    "source": "components/expenses/notebook.tsx",
    "pages": [
      "首頁",
      "設定"
    ]
  },
  {
    "name": "AiEntryButton",
    "source": "components/expenses/ai/ai-entry-button.tsx",
    "pages": [
      "首頁",
      "收支明細"
    ]
  },
  {
    "name": "KpiLabel",
    "source": "components/expenses/kpi-card.tsx",
    "pages": [
      "首頁",
      "帳戶"
    ]
  },
  {
    "name": "KpiCard",
    "source": "components/expenses/kpi-card.tsx",
    "pages": [
      "報表",
      "帳戶"
    ]
  },
  {
    "name": "AccountModal",
    "source": "components/expenses/account-modal.tsx",
    "pages": [
      "帳戶",
      "帳戶明細"
    ]
  },
  {
    "name": "TransferModal",
    "source": "components/expenses/transfer-modal.tsx",
    "pages": [
      "帳戶",
      "帳戶明細"
    ]
  },
  {
    "name": "BackLink",
    "source": "components/expenses/back-link.tsx",
    "pages": [
      "帳戶明細",
      "AI解析明細"
    ]
  },
  {
    "name": "AccountPickerModal",
    "source": "components/expenses/account-picker-modal.tsx",
    "pages": [
      "帳戶明細",
      "收支分類"
    ]
  },
  {
    "name": "BreakdownToggle",
    "source": "components/expenses/transaction-breakdown.tsx",
    "pages": [
      "帳戶明細",
      "收支明細"
    ]
  },
  {
    "name": "TransactionBreakdown",
    "source": "components/expenses/transaction-breakdown.tsx",
    "pages": [
      "帳戶明細",
      "收支明細"
    ]
  },
  {
    "name": "Modal",
    "source": "components/expenses/modal.tsx",
    "pages": [
      "收支明細",
      "收支分類"
    ]
  },
  {
    "name": "ModalFooter",
    "source": "components/expenses/modal.tsx",
    "pages": [
      "收支明細",
      "收支分類"
    ]
  },
  {
    "name": "SortToggle",
    "source": "components/expenses/sort-controls.tsx",
    "pages": [
      "收支分類",
      "帳戶類型"
    ]
  },
  {
    "name": "SortArrows",
    "source": "components/expenses/sort-controls.tsx",
    "pages": [
      "收支分類",
      "帳戶類型"
    ]
  },
  {
    "name": "ProgressBar",
    "source": "components/expenses/progress-bar.tsx",
    "pages": [
      "存錢目標",
      "固定收支"
    ]
  },
  {
    "name": "PetOsBubble",
    "source": "components/expenses/pet-os-bubble.tsx",
    "pages": [
      "首頁"
    ]
  },
  {
    "name": "MonthFilterPicker",
    "source": "components/expenses/date-filter-picker.tsx",
    "pages": [
      "首頁"
    ]
  },
  {
    "name": "HiddenAmountsToggle",
    "source": "components/expenses/hidden-amounts.tsx",
    "pages": [
      "首頁"
    ]
  },
  {
    "name": "YearPickerModal",
    "source": "components/expenses/year-picker-modal.tsx",
    "pages": [
      "報表"
    ]
  },
  {
    "name": "ComparePicker",
    "source": "components/expenses/compare-picker.tsx",
    "pages": [
      "報表"
    ]
  },
  {
    "name": "DeltaBadge",
    "source": "components/expenses/delta-badge.tsx",
    "pages": [
      "報表"
    ]
  },
  {
    "name": "DonutChart",
    "source": "components/expenses/donut-chart.tsx",
    "pages": [
      "報表"
    ]
  },
  {
    "name": "ChoiceChip",
    "source": "components/expenses/button.tsx",
    "pages": [
      "報表"
    ]
  },
  {
    "name": "AssetTrendChart",
    "source": "components/expenses/trend-bar-chart.tsx",
    "pages": [
      "報表"
    ]
  },
  {
    "name": "YearCompareTable",
    "source": "components/expenses/year-compare-table.tsx",
    "pages": [
      "報表"
    ]
  },
  {
    "name": "NetTrendChart",
    "source": "components/expenses/trend-bar-chart.tsx",
    "pages": [
      "報表"
    ]
  },
  {
    "name": "TrendBarChart",
    "source": "components/expenses/trend-bar-chart.tsx",
    "pages": [
      "報表"
    ]
  },
  {
    "name": "FloatingSecondaryButton",
    "source": "components/expenses/floating-add-button.tsx",
    "pages": [
      "帳戶"
    ]
  },
  {
    "name": "LineIcon",
    "source": "components/expenses/line-icon-button.tsx",
    "pages": [
      "帳戶"
    ]
  },
  {
    "name": "Field",
    "source": "components/expenses/modal.tsx",
    "pages": [
      "帳戶明細"
    ]
  },
  {
    "name": "SelectField",
    "source": "components/expenses/select-field.tsx",
    "pages": [
      "帳戶明細"
    ]
  },
  {
    "name": "ReconcileModal",
    "source": "components/expenses/reconcile-modal.tsx",
    "pages": [
      "帳戶明細"
    ]
  },
  {
    "name": "OptionGrid",
    "source": "components/expenses/option-grid.tsx",
    "pages": [
      "收支明細"
    ]
  },
  {
    "name": "FaIcon",
    "source": "components/expenses/fa-icon.tsx",
    "pages": [
      "收支明細"
    ]
  },
  {
    "name": "AiSettingsSection",
    "source": "components/expenses/ai/ai-settings-section.tsx",
    "pages": [
      "設定"
    ]
  },
  {
    "name": "CategoryModal",
    "source": "components/expenses/category-modal.tsx",
    "pages": [
      "收支分類"
    ]
  },
  {
    "name": "CategoryBatchModal",
    "source": "components/expenses/category-batch-modal.tsx",
    "pages": [
      "收支分類"
    ]
  },
  {
    "name": "BudgetModal",
    "source": "components/expenses/budget-modal.tsx",
    "pages": [
      "預算設定"
    ]
  },
  {
    "name": "BudgetBatchModal",
    "source": "components/expenses/budget-batch-modal.tsx",
    "pages": [
      "預算設定"
    ]
  },
  {
    "name": "AccountTypeModal",
    "source": "components/expenses/account-type-modal.tsx",
    "pages": [
      "帳戶類型"
    ]
  },
  {
    "name": "AccountTypeBatchModal",
    "source": "components/expenses/account-type-batch-modal.tsx",
    "pages": [
      "帳戶類型"
    ]
  },
  {
    "name": "GoalModal",
    "source": "components/expenses/goal-modal.tsx",
    "pages": [
      "存錢目標"
    ]
  },
  {
    "name": "RecurringRuleModal",
    "source": "components/expenses/recurring-rule-modal.tsx",
    "pages": [
      "固定收支"
    ]
  },
  {
    "name": "DateField",
    "source": "components/expenses/date-field.tsx",
    "pages": [
      "匯出／匯入"
    ]
  },
  {
    "name": "Button",
    "source": "components/expenses/button.tsx",
    "pages": [
      "匯出／匯入"
    ]
  },
  {
    "name": "ButtonLink",
    "source": "components/expenses/button.tsx",
    "pages": [
      "匯出／匯入"
    ]
  },
  {
    "name": "NotebookIcon",
    "source": "components/expenses/notebook.tsx",
    "pages": [
      "匯出／匯入"
    ]
  },
  {
    "name": "AiDraftList",
    "source": "components/expenses/ai/ai-draft-list.tsx",
    "pages": [
      "AI解析明細"
    ]
  },
  {
    "name": "IconImg",
    "source": "components/expenses/icon-img.tsx",
    "pages": [
      "養成"
    ]
  },
  {
    "name": "PetSprite",
    "source": "components/expenses/pet-sprite.tsx",
    "pages": [
      "養成"
    ]
  },
  {
    "name": "PetHelpModal",
    "source": "components/expenses/pet-help-modal.tsx",
    "pages": [
      "養成"
    ]
  },
  {
    "name": "PetShopModal",
    "source": "components/expenses/pet-shop.tsx",
    "pages": [
      "養成"
    ]
  },
  {
    "name": "PetBuyResultModal",
    "source": "components/expenses/pet-buy-result-modal.tsx",
    "pages": [
      "養成"
    ]
  },
  {
    "name": "PetBagModal",
    "source": "components/expenses/pet-bag-modal.tsx",
    "pages": [
      "養成"
    ]
  },
  {
    "name": "PetSigninModal",
    "source": "components/expenses/pet-signin-modal.tsx",
    "pages": [
      "養成"
    ]
  },
  {
    "name": "PetRedeemModal",
    "source": "components/expenses/pet-redeem-modal.tsx",
    "pages": [
      "養成"
    ]
  },
  {
    "name": "OptionChip",
    "source": "components/expenses/button.tsx",
    "pages": [
      "首頁",
      "報表",
      "帳戶明細",
      "收支明細",
      "固定收支",
      "AI解析明細"
    ]
  },
  {
    "name": "ListExpandIcon",
    "source": "components/expenses/list-row.tsx",
    "pages": [
      "帳戶總表",
      "報表"
    ]
  },
  {
    "name": "DashedActionButton",
    "source": "components/expenses/dashed-action-button.tsx",
    "pages": [
      "新增分類／帳戶類型／收支明細（間接）"
    ]
  },
  {
    "name": "AppOverlayPortal",
    "source": "components/expenses/app-overlay-portal.tsx",
    "pages": [
      "所有記帳本頁面的處理中／成功提示（間接）"
    ]
  },
  {
    "name": "FieldLabel",
    "source": "components/expenses/field-label.tsx",
    "pages": [
      "收支明細",
      "收支分類"
    ]
  }
];

export const spacingAudit = [
  {
    "selector": ".ex-notebook-label",
    "property": "margin",
    "value": "0 0 5px -9px",
    "resolved": "0 0 5px -9px",
    "classes": "mt-0 mr-0 mb-1.25 -ml-2.25",
    "line": 17,
    "media": ""
  },
  {
    "selector": ".ex-notebook-label__middle",
    "property": "padding",
    "value": "5px 0",
    "resolved": "5px 0",
    "classes": "py-1.25 px-0",
    "line": 21,
    "media": ""
  },
  {
    "selector": ".ex-notebook-label--plain, .ex-settings .ex-notebook-section__heading .ex-notebook-label:not(.ex-notebook-label--bookmark)",
    "property": "margin",
    "value": "0 0 8px",
    "resolved": "0 0 8px",
    "classes": "mt-0 mr-0 mb-2 ml-0",
    "line": 26,
    "media": ""
  },
  {
    "selector": ".ex-notebook-label--plain .ex-notebook-label__middle, .ex-settings .ex-notebook-section__heading .ex-notebook-label:not(.ex-notebook-label--bookmark) .ex-notebook-label__middle",
    "property": "padding",
    "value": "5px 12px",
    "resolved": "5px 12px",
    "classes": "py-1.25 px-3",
    "line": 28,
    "media": ""
  },
  {
    "selector": ".ex-notebook-label--bookmark",
    "property": "margin",
    "value": "0 0 8px",
    "resolved": "0 0 8px",
    "classes": "mt-0 mr-0 mb-2 ml-0",
    "line": 31,
    "media": ""
  },
  {
    "selector": ".ex-notebook-label--bookmark .ex-notebook-label__middle",
    "property": "padding",
    "value": "var(--ex-bookmark-padding-block) calc(var(--ex-bookmark-padding-inline) + var(--ex-bookmark-cut)) var(--ex-bookmark-padding-block) var(--ex-bookmark-padding-inline)",
    "resolved": "5px 22px 5px 12px",
    "classes": "pt-1.25 pr-5.5 pb-1.25 pl-3",
    "line": 36,
    "media": ""
  },
  {
    "selector": ".ex-mobile-nav",
    "property": "padding",
    "value": "var(--ex-nav-padding, 8px) var(--ex-nav-padding, 8px) calc(var(--ex-nav-padding, 8px) + env(safe-area-inset-bottom))",
    "resolved": "8px 8px calc(8px + env(safe-area-inset-bottom))",
    "classes": "pt-2 pr-2 pb-[calc(8px_+_env(safe-area-inset-bottom))] pl-2",
    "line": 56,
    "media": ""
  },
  {
    "selector": ".ex-notebook-item__name .ex-notebook-label",
    "property": "margin",
    "value": "0 0 0 -6px",
    "resolved": "0 0 0 -6px",
    "classes": "mt-0 mr-0 mb-0 -ml-1.5",
    "line": 81,
    "media": ""
  },
  {
    "selector": ".ex-notebook-data-kinds > button",
    "property": "padding-inline",
    "value": "5px",
    "resolved": "5px",
    "classes": "px-1.25",
    "line": 92,
    "media": ""
  },
  {
    "selector": ".ex-notebook-data .ex-notebook-list > div",
    "property": "padding",
    "value": "16px 12px",
    "resolved": "16px 12px",
    "classes": "py-4 px-3",
    "line": 94,
    "media": ""
  },
  {
    "selector": ".ex-paper-list--embedded",
    "property": "margin-inline",
    "value": "calc(-1 * var(--ex-list-padding))",
    "resolved": "-12px",
    "classes": "-mx-3",
    "line": 106,
    "media": ""
  },
  {
    "selector": ".ex-paper-list--embedded.ex-paper-list--flush",
    "property": "margin-inline",
    "value": "calc(-4 * var(--spacing, .25rem))",
    "resolved": "-16px",
    "classes": "-mx-4",
    "line": 108,
    "media": ""
  },
  {
    "selector": ".ex-paper-list--flush .ex-paper-list__row",
    "property": "padding-inline",
    "value": "calc(4 * var(--spacing, .25rem))",
    "resolved": "16px",
    "classes": "px-4",
    "line": 109,
    "media": ""
  },
  {
    "selector": ".ex-paper-sublist--connected",
    "property": "margin",
    "value": "0 var(--ex-list-padding) var(--ex-list-padding) calc(var(--ex-list-padding) + var(--ex-row-icon) / 2 - 1px)",
    "resolved": "0 12px 12px 31px",
    "classes": "mt-0 mr-3 mb-3 ml-7.75",
    "line": 122,
    "media": ""
  },
  {
    "selector": ".ex-settings > .ex-notebook-header--scene .ex-settings__hero",
    "property": "margin",
    "value": "0 -8px calc(-1 * var(--ex-header-paper-overlap))",
    "resolved": "0 -8px -24px",
    "classes": "mt-0 -mr-2 -mb-6 -ml-2",
    "line": 152,
    "media": ""
  },
  {
    "selector": ".ex-home-header__bubble",
    "property": "margin-top",
    "value": "var(--ex-home-speech-offset)",
    "resolved": "24px",
    "classes": "mt-6",
    "line": 153,
    "media": ""
  },
  {
    "selector": ".ex-settings-header__bubble",
    "property": "margin-top",
    "value": "44px",
    "resolved": "44px",
    "classes": "依變數與狀態決定",
    "line": 164,
    "media": ""
  }
];

export const fontAudit = [
  {
    "className": "text-xs",
    "rem": "0.75rem",
    "px": 12,
    "leading": 16
  },
  {
    "className": "text-sm",
    "rem": "0.875rem",
    "px": 14,
    "leading": 20
  },
  {
    "className": "text-base",
    "rem": "1rem",
    "px": 16,
    "leading": 24
  },
  {
    "className": "text-lg",
    "rem": "1.125rem",
    "px": 18,
    "leading": 28
  },
  {
    "className": "text-xl",
    "rem": "1.25rem",
    "px": 20,
    "leading": 28
  },
  {
    "className": "text-2xl",
    "rem": "1.5rem",
    "px": 24,
    "leading": 32
  },
  {
    "className": "text-3xl",
    "rem": "1.875rem",
    "px": 30,
    "leading": 36
  },
  {
    "className": "text-4xl",
    "rem": "2.25rem",
    "px": 36,
    "leading": 40
  },
  {
    "className": "text-5xl",
    "rem": "3rem",
    "px": 48,
    "leading": 48
  },
  {
    "className": "text-6xl",
    "rem": "3.75rem",
    "px": 60,
    "leading": 60
  },
  {
    "className": "text-7xl",
    "rem": "4.5rem",
    "px": 72,
    "leading": 72
  },
  {
    "className": "text-8xl",
    "rem": "6rem",
    "px": 96,
    "leading": 96
  },
  {
    "className": "text-9xl",
    "rem": "8rem",
    "px": 128,
    "leading": 128
  }
];

export const typographyAudit: Array<{ selector: string; property: string; value: string; resolved: string; line: number; media: string }> = [];

export const spacingMigrationAudit = [
  {
    "selector": ".ex-notebook-content",
    "property": "padding",
    "value": "20px 16px",
    "classes": "py-5 px-4",
    "media": ""
  },
  {
    "selector": ".ex-settings__header",
    "property": "padding",
    "value": "8px 8px 20px",
    "classes": "pt-2 px-2",
    "media": ""
  },
  {
    "selector": ".ex-page-header__heading",
    "property": "padding",
    "value": "0 0 0 var(--ex-title-inset, 6px)",
    "classes": "pl-1.5",
    "media": ""
  },
  {
    "selector": ".ex-settings__title",
    "property": "margin",
    "value": "0",
    "classes": "",
    "media": ""
  },
  {
    "selector": ".ex-notebook-sheet",
    "property": "margin",
    "value": "0 3px 8px",
    "classes": "mx-0.75 mb-2",
    "media": ""
  },
  {
    "selector": ".ex-notebook-sheet__body",
    "property": "padding",
    "value": "0 24px 0",
    "classes": "px-6",
    "media": ""
  },
  {
    "selector": ".ex-notebook-section__heading",
    "property": "margin",
    "value": "0",
    "classes": "",
    "media": ""
  },
  {
    "selector": ".ex-notebook-row",
    "property": "padding",
    "value": "12px 12px",
    "classes": "p-3 max-[360px]:px-2",
    "media": ""
  },
  {
    "selector": ".ex-notebook-count",
    "property": "padding",
    "value": "3px 7px",
    "classes": "py-0.75 px-1.75 max-[360px]:px-1.25",
    "media": ""
  },
  {
    "selector": ".ex-notebook-row__copy > .ex-notebook-count",
    "property": "margin-top",
    "value": "6px",
    "classes": "",
    "media": ""
  },
  {
    "selector": ".ex-mobile-nav a",
    "property": "margin",
    "value": "0 2px",
    "classes": "",
    "media": ""
  },
  {
    "selector": ".ex-mobile-nav a",
    "property": "padding",
    "value": "0 2px",
    "classes": "",
    "media": ""
  },
  {
    "selector": ".ex-notebook-page-header",
    "property": "padding",
    "value": "4px 7px 18px",
    "classes": "pt-1 px-1.75 pb-4.5 max-[360px]:px-0.75",
    "media": ""
  },
  {
    "selector": ".ex-notebook-page-title",
    "property": "margin",
    "value": "0",
    "classes": "",
    "media": ""
  },
  {
    "selector": ".ex-notebook-toolbar",
    "property": "margin",
    "value": "-16px -16px",
    "classes": "-m-4",
    "media": ""
  },
  {
    "selector": ".ex-notebook-toolbar",
    "property": "padding",
    "value": "12px 20px",
    "classes": "py-3 px-5 max-[360px]:px-3.5",
    "media": ""
  },
  {
    "selector": ".ex-notebook-tabs",
    "property": "padding",
    "value": "3px",
    "classes": "p-0.75",
    "media": ""
  },
  {
    "selector": ".ex-notebook-tabs__option",
    "property": "padding",
    "value": "7px 13px",
    "classes": "py-1.75 px-3.25 max-[360px]:px-2.5",
    "media": ""
  },
  {
    "selector": ".ex-notebook-item",
    "property": "padding",
    "value": "8px 0",
    "classes": "py-2",
    "media": ""
  },
  {
    "selector": ".ex-notebook-item--nested",
    "property": "padding",
    "value": "12px 16px",
    "classes": "px-4 py-3",
    "media": ""
  },
  {
    "selector": ".ex-notebook-category__add",
    "property": "margin",
    "value": "12px 0 0 8px",
    "classes": "mt-3 ml-2",
    "media": ""
  },
  {
    "selector": ".ex-notebook-data-summary",
    "property": "padding",
    "value": "14px 0",
    "classes": "py-3.5",
    "media": ""
  },
  {
    "selector": ".ex-notebook-import-hints",
    "property": "margin-top",
    "value": "16px",
    "classes": "mt-4",
    "media": ""
  },
  {
    "selector": ".ex-notebook-import-hints",
    "property": "padding-left",
    "value": "18px",
    "classes": "pl-4.5",
    "media": ""
  },
  {
    "selector": ".ex-paper-list__row",
    "property": "padding",
    "value": "var(--ex-list-padding)",
    "classes": "",
    "media": ""
  },
  {
    "selector": ".ex-paper-list__row--compact",
    "property": "padding-block",
    "value": "0",
    "classes": "py-0",
    "media": ""
  },
  {
    "selector": ".ex-paper-section",
    "property": "margin-top",
    "value": "var(--ex-detail-gap)",
    "classes": "mt-4",
    "media": ""
  },
  {
    "selector": ".ex-paper-section",
    "property": "padding-top",
    "value": "var(--ex-detail-gap)",
    "classes": "pt-4",
    "media": ""
  },
  {
    "selector": ".ex-paper-sublist--connected .ex-paper-list__row",
    "property": "padding",
    "value": "0",
    "classes": "",
    "media": ""
  },
  {
    "selector": ".ex-paper-breakdown",
    "property": "padding",
    "value": "var(--ex-list-padding)",
    "classes": "p-3",
    "media": ""
  },
  {
    "selector": ".ex-paper-list__summary",
    "property": "padding",
    "value": "var(--ex-list-padding)",
    "classes": "p-3",
    "media": ""
  },
  {
    "selector": ".ex-notebook-row",
    "property": "padding-right",
    "value": "8px",
    "classes": "",
    "media": "(max-width: 360px)"
  },
  {
    "selector": ".ex-notebook-row",
    "property": "padding-left",
    "value": "8px",
    "classes": "",
    "media": "(max-width: 360px)"
  },
  {
    "selector": ".ex-notebook-count",
    "property": "padding",
    "value": "3px 5px",
    "classes": "py-0.75 px-1.75 max-[360px]:px-1.25",
    "media": "(max-width: 360px)"
  },
  {
    "selector": ".ex-notebook-page-header",
    "property": "padding-inline",
    "value": "3px",
    "classes": "",
    "media": "(max-width: 360px)"
  },
  {
    "selector": ".ex-notebook-toolbar",
    "property": "padding-inline",
    "value": "14px",
    "classes": "",
    "media": "(max-width: 360px)"
  },
  {
    "selector": ".ex-notebook-tabs__option",
    "property": "padding-inline",
    "value": "10px",
    "classes": "",
    "media": "(max-width: 360px)"
  },
  {
    "selector": ".ex-notebook-header--scene",
    "property": "padding-bottom",
    "value": "24px",
    "classes": "pb-6 [.ex-settings_&]:pb-0",
    "media": ""
  },
  {
    "selector": ".ex-settings > .ex-notebook-header--scene",
    "property": "padding-bottom",
    "value": "0",
    "classes": "",
    "media": ""
  },
  {
    "selector": ".ex-home-header__bubble",
    "property": "margin-left",
    "value": "auto",
    "classes": "ml-auto",
    "media": ""
  },
  {
    "selector": ".ex-pet-os__body",
    "property": "padding",
    "value": "10px 12px",
    "classes": "py-2.5 px-3",
    "media": ""
  },
  {
    "selector": ".ex-home-header__bubble .ex-pet-os__body",
    "property": "margin-left",
    "value": "0",
    "classes": "",
    "media": ""
  },
  {
    "selector": ".ex-pet-os__text",
    "property": "margin",
    "value": "0",
    "classes": "",
    "media": ""
  }
];

export const gapAudit = [
  {
    "selector": ".ex-settings__title",
    "property": "gap",
    "value": "8px",
    "resolved": "8px",
    "classes": "gap-2",
    "line": 9,
    "media": ""
  },
  {
    "selector": ".ex-notebook-label__middle",
    "property": "gap",
    "value": "6px",
    "resolved": "6px",
    "classes": "gap-1.5",
    "line": 21,
    "media": ""
  },
  {
    "selector": ".ex-mobile-nav a",
    "property": "gap",
    "value": "0",
    "resolved": "0",
    "classes": "gap-0",
    "line": 57,
    "media": ""
  },
  {
    "selector": ".ex-notebook-page-header",
    "property": "gap",
    "value": "8px",
    "resolved": "8px",
    "classes": "gap-2",
    "line": 65,
    "media": ""
  },
  {
    "selector": ".ex-notebook-item",
    "property": "gap",
    "value": "7px",
    "resolved": "7px",
    "classes": "gap-1.75",
    "line": 78,
    "media": ""
  },
  {
    "selector": ".ex-notebook-item--nested",
    "property": "gap",
    "value": "8px",
    "resolved": "8px",
    "classes": "gap-2",
    "line": 84,
    "media": ""
  },
  {
    "selector": ".ex-notebook-data-controls",
    "property": "gap",
    "value": "16px",
    "resolved": "16px",
    "classes": "gap-4",
    "line": 90,
    "media": ""
  },
  {
    "selector": ".ex-notebook-data-panels",
    "property": "gap",
    "value": "var(--ex-section-gap)",
    "resolved": "16px",
    "classes": "gap-4",
    "line": 93,
    "media": ""
  },
  {
    "selector": ".ex-notebook-data-dates",
    "property": "gap",
    "value": "10px",
    "resolved": "10px",
    "classes": "gap-2.5",
    "line": 95,
    "media": ""
  },
  {
    "selector": ".ex-notebook-import-hints",
    "property": "gap",
    "value": "10px",
    "resolved": "10px",
    "classes": "gap-2.5",
    "line": 98,
    "media": ""
  },
  {
    "selector": ".ex-paper-section",
    "property": "gap",
    "value": "var(--ex-list-padding)",
    "resolved": "12px",
    "classes": "gap-3",
    "line": 118,
    "media": ""
  },
  {
    "selector": ".ex-paper-sublist--connected",
    "property": "gap",
    "value": "8px",
    "resolved": "8px",
    "classes": "gap-2",
    "line": 122,
    "media": ""
  },
  {
    "selector": ".ex-paper-list__summary > div",
    "property": "row-gap",
    "value": "8px",
    "resolved": "8px",
    "classes": "gap-y-2",
    "line": 136,
    "media": ""
  },
  {
    "selector": ".ex-notebook-header__row",
    "property": "gap",
    "value": "12px",
    "resolved": "12px",
    "classes": "gap-3",
    "line": 154,
    "media": ""
  }
];

export const gapScale = [
  {
    "className": "gap-0",
    "px": 0
  },
  {
    "className": "gap-0.5",
    "px": 2
  },
  {
    "className": "gap-1",
    "px": 4
  },
  {
    "className": "gap-1.5",
    "px": 6
  },
  {
    "className": "gap-2",
    "px": 8
  },
  {
    "className": "gap-2.5",
    "px": 10
  },
  {
    "className": "gap-3",
    "px": 12
  },
  {
    "className": "gap-4",
    "px": 16
  },
  {
    "className": "gap-5",
    "px": 20
  },
  {
    "className": "gap-6",
    "px": 24
  },
  {
    "className": "gap-8",
    "px": 32
  }
];

export const cssOverrideAudit = [
  {
    "selector": ".ex-notebook-sheet__body",
    "property": "gap",
    "status": "改用共用元件class",
    "detail": "移除gap:var(--ex-section-gap)，NotebookSheet直接使用gap-6（24px）；其他section的16px不一起放大。"
  },
  {
    "selector": ".ex-paper-list__title",
    "property": "color",
    "status": "已移除冗餘",
    "detail": "原color:var(--ex-ink)與共用text.rowTitle的#4A3B7C重複；現統一由文字token負責，避免CSS壓過Tailwind。"
  },
  {
    "selector": ".ex-notebook-item__name .ex-notebook-label",
    "property": "width",
    "status": "已移除冗餘",
    "detail": "width:fit-content已由基礎.ex-notebook-label提供，子層不再重複設定。"
  },
  {
    "selector": ".ex-settings__hero → scene → settings scene",
    "property": "position／尺寸／背景",
    "status": "保留必要外觀覆蓋",
    "detail": "依一般頁首、首頁場景及設定場景改變定位與插畫比例，並非同一狀態重複宣告。"
  },
  {
    "selector": ".ex-notebook-label → plain／bookmark",
    "property": "margin／padding／背景",
    "status": "保留必要外觀覆蓋",
    "detail": "固定左右端點、V形剪口與直線標籤使用不同留白；直接合併會影響貼紙造型。"
  },
  {
    "selector": ".ex-paper-sublist--connected／--stacked／--compact",
    "property": "border／flex／高度／對齊",
    "status": "保留必要結構覆蓋",
    "detail": "細項連線、長帳戶金額上下列及緊湊44px列是不同排列，需保留明確變體。"
  },
  {
    "selector": ".ex-paper-list--embedded／--flush",
    "property": "margin／border／padding",
    "status": "保留滿版出血",
    "detail": "嵌入卡片與待確認滿版hover需要抵銷不同外層內距；移除會恢復左右留縫。"
  },
  {
    "selector": "aria-current／hover／focus／max-width:360px",
    "property": "色彩／outline／尺寸",
    "status": "保留狀態與響應覆蓋",
    "detail": "選中導覽、滑入／鍵盤焦點及窄螢幕條件不是無效重複，不能只因屬性相同刪除。"
  },
  {
    "selector": ".ex-paper-list__row--nested",
    "property": "padding",
    "status": "改用Tailwind且排除覆蓋",
    "detail": "巢狀列使用p-0 pl-4（0 0 0 16px）；移除原calc縮排，巢狀分支不再套一般p-3、窄螢幕px-2及connected的p-0，避免覆蓋pl-4。"
  },
  {
    "selector": ".ex-paper-list__details",
    "property": "gap",
    "status": "改用共用元件class",
    "detail": "名稱與金額使用gap-1（4px）；移除原8px及stacked的6px規則，保留分列與靠右。"
  },
  {
    "selector": ".ex-paper-list__row--actions／.ex-paper-list__main",
    "property": "gap",
    "status": "統一操作列間距",
    "detail": "預算compact操作列與內層主按鈕都使用gap-3（12px），刪除按鈕不藉padding增加間距；其他compact列維持gap-1.5。"
  },
  {
    "selector": ".ex-notebook-action",
    "property": "box-shadow",
    "status": "移除未使用外觀",
    "detail": "匯入／匯出主要按鈕改用彈窗確認的共用Button，移除專用白色外框規則。"
  },
  {
    "selector": ".ex-mobile-nav__label",
    "property": "color／font-weight",
    "status": "改由共用元件class負責",
    "detail": "導覽標籤統一font-semibold，選中text-[#665098]、未選中text-[#9C94C4]；移除一般與手帳的四層CSS文字色覆蓋。"
  }
];
