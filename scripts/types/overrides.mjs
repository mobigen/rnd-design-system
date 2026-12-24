/*
 * 소스만으로 알 수 없는 타입. 컴포넌트 이름 → { props, emits, slots, expose }
 * 값은 TypeScript 타입 문자열이다. 공통 항목 타입은 shared.d.ts 에 둔다.
 */
export const OVERRIDES = {
  AAccordion: {
    props: { items: 'RndAccordionItem[]', modelValue: 'number | number[]', defaultOpen: 'number | number[]' },
    slots: {
      title: '{ item: RndAccordionItem; index: number; open: boolean }',
      content: '{ item: RndAccordionItem; index: number }'
    }
  },
  AAlert: { emits: { close: '() => void' } },
  AAlertDialog: { emits: { cancel: '() => void', confirm: '() => void' } },
  ABreadcrumb: {
    props: { items: 'RndBreadcrumbItem[]' },
    emits: { select: '(item: RndBreadcrumbItem, event: MouseEvent) => void' }
  },
  AButton: { emits: { click: '(event: MouseEvent) => void' } },
  AChoiceCard: { props: { options: 'RndChoiceOption[]' } },
  ACodeBlock: { emits: { copy: '(code: string) => void' } },
  ACombobox: { props: { options: 'RndOption[]' } },
  ACommand: {
    props: { items: 'RndCommandItem[]' },
    emits: { select: '(item: RndCommandItem) => void' },
    slots: { item: '{ item: RndCommandItem; active: boolean }' },
    expose: { focus: '() => void', reset: '() => void' }
  },
  AContextMenu: {
    props: { items: 'RndMenuItem[]' },
    emits: { select: '(item: RndMenuItem) => void' }
  },
  ADataTable: {
    props: {
      columns: 'RndTableColumn[]',
      rows: 'RndTableRow[]',
      modelValue: 'string | number | (string | number)[] | null',
      rowSelectLabel: 'string | ((row: RndTableRow) => string)',
      sort: 'RndTableSort | null'
    },
    emits: {
      'update:modelValue': '(value: string | number | (string | number)[] | null) => void',
      'update:sort': '(value: RndTableSort | null) => void'
    },
    slots: {
      '`header-${string}`': '{ column: RndTableColumn }',
      '`cell-${string}`': '{ row: RndTableRow; value: any }'
    }
  },
  AGantt: {
    props: { items: 'RndGanttItem[]' },
    slots: { label: '{ item: RndGanttItem }', aside: '{ item: RndGanttItem }' }
  },
  ADescriptionList: {
    props: { items: 'RndDescriptionItem[]' },
    slots: { value: '{ item: RndDescriptionItem }' }
  },
  ADialog: { slots: { footer: '{ close: () => void }' } },
  ANotificationList: {
    props: { items: 'RndNotificationItem[]', tabs: '{ value: string; label: string }[]', groupOrder: 'string[]' },
    emits: {
      select: '(item: RndNotificationItem) => void',
      'read-all': '() => void',
      'update:tab': '(value: string) => void',
      'update:unreadOnly': '(value: boolean) => void'
    }
  },
  AResourceList: {
    props: { items: 'RndResourceItem[]', columns: "'auto' | 2 | 3 | 4 | 5" },
    emits: { open: '(item: RndResourceItem) => void' },
    slots: { actions: '{ item: RndResourceItem }' }
  },
  ADatePicker: {
    props: { format: '(date: Date) => string' },
    expose: { open: '() => void', close: '() => void' }
  },
  ASideNav: {
    props: {
      items: 'RndSideNavGroup[]',
      modelValue: 'string | number | null',
      links: 'RndSideNavLink[]',
      user: 'RndSideNavUser | null',
      userMenu: 'RndMenuItem[][]',
      icon: 'any'
    },
    emits: {
      'update:modelValue': '(value: string | number) => void',
      select: '(item: RndSideNavItem | RndSideNavLink, event: MouseEvent) => void',
      switch: '() => void',
      search: '() => void',
      'user-select': '(item: RndMenuItem) => void'
    }
  },
  ADropdownMenu: {
    props: { sections: 'RndMenuItem[][]' },
    emits: { select: '(item: RndMenuItem) => void' }
  },
  AEmptyState: { props: { icon: 'Component' } },
  AFileUpload: {
    props: { modelValue: 'File[]', progress: 'Record<string, number>', errors: 'Record<string, string>' },
    emits: { reject: '(files: RndRejectedFile[]) => void' },
    expose: { open: '() => void' }
  },
  AFilterChip: { emits: { click: '() => void' } },
  AFormField: {
    slots: {
      default:
        '{ id: string; labelId: string; describedBy: string | undefined; invalid: boolean; required: boolean; disabled: boolean; attrs: Record<string, any> }'
    }
  },
  AHoverCard: { slots: { trigger: '{ open: boolean }' } },
  AInput: { emits: { clear: '() => void' } },
  ALineTabs: { props: { tabs: 'RndTabItem[]' }, slots: { default: '{ value: string | null }' } },
  AMenubar: { props: { items: 'RndTabItem[]' } },
  ANavigationMenu: {
    props: { items: 'RndNavItem[]' },
    emits: { select: '(item: RndNavItem) => void' }
  },
  APagination: {
    props: {
      perPageOptions: 'number[]',
      perPageText: '(perPage: number) => string',
      pageText: '(page: number, pageCount: number) => string'
    }
  },
  APopover: {
    expose: { updatePosition: '() => void' },
    slots: { trigger: '{ open: boolean; toggle: () => void; close: () => void }', content: '{ close: () => void }' }
  },
  ARadioGroup: { props: { options: 'RndOption[]' } },
  ASegmentedControl: { props: { options: 'RndOption[]' } },
  ASelect: { props: { options: 'RndOption[]', modelValue: 'string | string[]' } },
  ASelectionBar: { emits: { clear: '() => void' } },
  ASheet: { slots: { footer: '{ close: () => void }' } },
  ASlider: { props: { formatValue: '(value: number) => string' } },
  AStepper: {
    props: {
      steps: 'RndStep[]',
      statusLabels: '{ complete: string; current: string; upcoming: string; error: string }'
    }
  },
  ATagInput: { props: { modelValue: 'string[]', separators: 'string[]' } },
  ATooltip: { slots: { default: '{ tooltipId: string }' } },
  AToast: { emits: { action: '() => void', close: '() => void' } },
  ATreeView: {
    props: { items: 'RndTreeNode[]', expanded: 'RndValue[]', checked: 'RndValue[]' },
    emits: { select: '(node: RndTreeNode) => void', expand: '(node: RndTreeNode) => void' },
    slots: { actions: '{ node: RndTreeNode; level: number }' }
  }
}
