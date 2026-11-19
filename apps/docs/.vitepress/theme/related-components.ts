/** Related-component tiles from HeroUI v3 docs (components-registry + Pro catalog). */

export const RELATED_CDN = "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com";

export type RelatedStatus = "new" | "preview" | "updated";

export interface FreeComponent {
  slug: string;
  title: { en: string; zh: string };
}

export interface ProComponent {
  name: string;
  title: string;
  href: string;
  light: string;
  dark: string;
  status?: RelatedStatus;
}

export interface RelatedTile {
  key: string;
  title: string;
  href: string;
  external: boolean;
  pro: boolean;
  status?: RelatedStatus;
  light: string;
  dark: string;
}

const MAX_RELATED = 3;

export const freeComponents: Record<string, FreeComponent> = {
  accordion: { slug: "accordion", title: { en: "Accordion", zh: "Accordion 手风琴" } },
  alert: { slug: "alert", title: { en: "Alert", zh: "Alert 警告" } },
  alertdialog: { slug: "alert-dialog", title: { en: "AlertDialog", zh: "AlertDialog 警告对话框" } },
  autocomplete: { slug: "autocomplete", title: { en: "Autocomplete", zh: "Autocomplete 自动完成" } },
  avatar: { slug: "avatar", title: { en: "Avatar", zh: "Avatar 头像" } },
  avatargroup: { slug: "avatar-group", title: { en: "AvatarGroup", zh: "AvatarGroup 头像组" } },
  badge: { slug: "badge", title: { en: "Badge", zh: "Badge 徽章" } },
  breadcrumbs: { slug: "breadcrumbs", title: { en: "Breadcrumbs", zh: "Breadcrumbs 面包屑" } },
  button: { slug: "button", title: { en: "Button", zh: "Button 按钮" } },
  buttongroup: { slug: "button-group", title: { en: "ButtonGroup", zh: "ButtonGroup 按钮组" } },
  calendar: { slug: "calendar", title: { en: "Calendar", zh: "Calendar 日历" } },
  card: { slug: "card", title: { en: "Card", zh: "Card 卡片" } },
  checkbox: { slug: "checkbox", title: { en: "Checkbox", zh: "Checkbox 复选框" } },
  checkboxgroup: { slug: "checkbox-group", title: { en: "CheckboxGroup", zh: "CheckboxGroup 复选框组" } },
  chip: { slug: "chip", title: { en: "Chip", zh: "Chip 标签" } },
  closebutton: { slug: "close-button", title: { en: "CloseButton", zh: "CloseButton 关闭按钮" } },
  colorarea: { slug: "color-area", title: { en: "ColorArea", zh: "ColorArea 颜色区域" } },
  colorfield: { slug: "color-field", title: { en: "ColorField", zh: "ColorField 颜色输入框" } },
  colorpicker: { slug: "color-picker", title: { en: "ColorPicker", zh: "ColorPicker 颜色选择器" } },
  colorslider: { slug: "color-slider", title: { en: "ColorSlider", zh: "ColorSlider 颜色滑块" } },
  colorswatch: { slug: "color-swatch", title: { en: "ColorSwatch", zh: "ColorSwatch 颜色色块" } },
  colorswatchpicker: { slug: "color-swatch-picker", title: { en: "ColorSwatchPicker", zh: "ColorSwatchPicker 颜色色块选择器" } },
  combobox: { slug: "combo-box", title: { en: "ComboBox", zh: "ComboBox 组合框" } },
  datefield: { slug: "date-field", title: { en: "DateField", zh: "DateField 日期字段" } },
  datepicker: { slug: "date-picker", title: { en: "DatePicker", zh: "DatePicker 日期选择器" } },
  daterangepicker: { slug: "date-range-picker", title: { en: "DateRangePicker", zh: "DateRangePicker 日期范围选择器" } },
  description: { slug: "description", title: { en: "Description", zh: "Description 描述" } },
  disclosure: { slug: "disclosure", title: { en: "Disclosure", zh: "Disclosure 折叠面板" } },
  disclosuregroup: { slug: "disclosure-group", title: { en: "DisclosureGroup", zh: "DisclosureGroup 折叠面板组" } },
  drawer: { slug: "drawer", title: { en: "Drawer", zh: "Drawer 抽屉" } },
  dropdown: { slug: "dropdown", title: { en: "Dropdown", zh: "Dropdown 下拉菜单" } },
  errormessage: { slug: "error-message", title: { en: "ErrorMessage", zh: "ErrorMessage 错误消息" } },
  fielderror: { slug: "field-error", title: { en: "FieldError", zh: "FieldError 字段错误" } },
  fieldset: { slug: "fieldset", title: { en: "Fieldset", zh: "Fieldset 字段组" } },
  form: { slug: "form", title: { en: "Form", zh: "Form 表单" } },
  input: { slug: "input", title: { en: "Input", zh: "Input 输入框" } },
  inputgroup: { slug: "input-group", title: { en: "InputGroup", zh: "InputGroup 输入框组" } },
  inputotp: { slug: "input-otp", title: { en: "InputOTP", zh: "InputOTP 一次性密码输入" } },
  kbd: { slug: "kbd", title: { en: "Kbd", zh: "Kbd 键盘按键" } },
  label: { slug: "label", title: { en: "Label", zh: "Label 标签" } },
  link: { slug: "link", title: { en: "Link", zh: "Link 链接" } },
  listbox: { slug: "list-box", title: { en: "ListBox", zh: "ListBox 列表框" } },
  meter: { slug: "meter", title: { en: "Meter", zh: "Meter 计量条" } },
  modal: { slug: "modal", title: { en: "Modal", zh: "Modal 模态框" } },
  numberfield: { slug: "number-field", title: { en: "NumberField", zh: "NumberField 数字输入框" } },
  pagination: { slug: "pagination", title: { en: "Pagination", zh: "Pagination 分页" } },
  popover: { slug: "popover", title: { en: "Popover", zh: "Popover 弹出框" } },
  progressbar: { slug: "progress-bar", title: { en: "ProgressBar", zh: "ProgressBar 进度条" } },
  progresscircle: { slug: "progress-circle", title: { en: "ProgressCircle", zh: "ProgressCircle 环形进度条" } },
  radiogroup: { slug: "radio-group", title: { en: "RadioGroup", zh: "RadioGroup 单选框组" } },
  rangecalendar: { slug: "range-calendar", title: { en: "RangeCalendar", zh: "RangeCalendar 范围日历" } },
  scrollshadow: { slug: "scroll-shadow", title: { en: "ScrollShadow", zh: "ScrollShadow 滚动阴影" } },
  searchfield: { slug: "search-field", title: { en: "SearchField", zh: "SearchField 搜索框" } },
  select: { slug: "select", title: { en: "Select", zh: "Select 选择器" } },
  separator: { slug: "separator", title: { en: "Separator", zh: "Separator 分隔符" } },
  sheet: { slug: "sheet", title: { en: "Sheet", zh: "Sheet 面板" } },
  skeleton: { slug: "skeleton", title: { en: "Skeleton", zh: "Skeleton 骨架屏" } },
  slider: { slug: "slider", title: { en: "Slider", zh: "Slider 滑块" } },
  spinner: { slug: "spinner", title: { en: "Spinner", zh: "Spinner 加载指示器" } },
  surface: { slug: "surface", title: { en: "Surface", zh: "Surface 表面" } },
  switch: { slug: "switch", title: { en: "Switch", zh: "Switch 开关" } },
  table: { slug: "table", title: { en: "Table", zh: "Table 表格" } },
  tabs: { slug: "tabs", title: { en: "Tabs", zh: "Tabs 标签页" } },
  taggroup: { slug: "tag-group", title: { en: "TagGroup", zh: "TagGroup 标签组" } },
  textarea: { slug: "text-area", title: { en: "TextArea", zh: "TextArea 多行文本框" } },
  textfield: { slug: "text-field", title: { en: "TextField", zh: "TextField 文本输入框" } },
  timefield: { slug: "time-field", title: { en: "TimeField", zh: "TimeField 时间字段" } },
  toast: { slug: "toast", title: { en: "Toast", zh: "Toast 轻提示" } },
  togglebutton: { slug: "toggle-button", title: { en: "ToggleButton", zh: "ToggleButton 切换按钮" } },
  togglebuttongroup: { slug: "toggle-button-group", title: { en: "ToggleButtonGroup", zh: "ToggleButtonGroup 切换按钮组" } },
  toolbar: { slug: "toolbar", title: { en: "Toolbar", zh: "Toolbar 工具栏" } },
  tooltip: { slug: "tooltip", title: { en: "Tooltip", zh: "Tooltip 工具提示" } },
  typography: { slug: "typography", title: { en: "Typography", zh: "Typography 排版" } },
};

export const componentRelationships: Record<string, readonly string[]> = {
  accordion: ["disclosuregroup", "disclosure"],
  alert: ["closebutton", "button", "spinner", "toast"],
  alertdialog: ["button", "closebutton"],
  autocomplete: ["listbox", "popover", "input", "label", "fielderror", "form", "surface", "description", "avatar", "button"],
  avatar: ["avatargroup", "separator", "badge"],
  avatargroup: ["avatar", "badge", "chip"],
  badge: ["avatar", "chip"],
  breadcrumbs: ["link", "separator", "tabs"],
  button: ["popover", "tooltip", "form", "alert", "alertdialog", "closebutton", "dropdown", "toast"],
  buttongroup: ["button", "dropdown", "chip"],
  calendar: ["rangecalendar", "datefield", "datepicker", "timefield", "inputgroup", "form"],
  card: ["surface", "avatar", "form", "button", "link", "closebutton"],
  checkbox: ["label", "checkboxgroup", "description", "button"],
  checkboxgroup: ["checkbox", "label", "fieldset", "surface", "description", "form", "button", "fielderror"],
  chip: ["avatar", "closebutton", "separator"],
  closebutton: ["alert", "alertdialog", "chip", "modal"],
  colorarea: ["colorswatch", "colorswatchpicker", "colorfield", "colorpicker"],
  colorfield: ["colorswatch", "colorswatchpicker", "colorpicker", "form", "label", "description", "fielderror"],
  colorpicker: ["colorarea", "colorslider", "colorswatch", "colorswatchpicker", "colorfield", "popover"],
  colorslider: ["colorswatch", "colorswatchpicker", "colorpicker", "slider"],
  colorswatch: ["colorswatchpicker", "colorfield", "colorarea", "colorpicker"],
  colorswatchpicker: ["colorswatch", "colorfield", "colorarea", "colorpicker"],
  combobox: ["listbox", "popover", "input", "label", "fielderror", "form", "surface", "description", "separator", "avatar", "spinner", "button"],
  datefield: ["datepicker", "calendar", "label", "fielderror", "description", "form", "surface"],
  datepicker: ["calendar", "rangecalendar", "datefield", "daterangepicker", "timefield", "inputgroup", "form", "popover"],
  daterangepicker: ["rangecalendar", "calendar", "datefield", "datepicker", "timefield", "inputgroup", "form", "popover"],
  description: ["textfield", "input", "textarea", "checkbox", "radiogroup", "switch", "checkboxgroup", "slider", "select", "combobox", "numberfield", "datefield"],
  disclosure: ["accordion", "disclosuregroup", "button"],
  disclosuregroup: ["accordion", "disclosure", "button", "separator"],
  drawer: ["modal", "button", "closebutton", "alertdialog"],
  dropdown: ["button", "popover", "separator", "listbox"],
  errormessage: ["taggroup"],
  fielderror: ["textfield", "input", "textarea", "combobox", "form", "numberfield", "datefield", "datepicker", "timefield"],
  fieldset: ["textfield", "label", "checkboxgroup", "surface"],
  form: ["button", "fieldset", "textfield", "input", "textarea", "label", "fielderror", "checkbox", "checkboxgroup", "radiogroup", "switch", "select", "combobox", "slider", "inputotp", "numberfield", "datefield", "datepicker", "timefield"],
  input: ["textfield", "textarea", "label", "fielderror", "form", "surface", "description", "combobox"],
  inputgroup: ["textfield", "input", "label", "fielderror", "form", "surface", "description", "button", "chip", "kbd", "spinner"],
  inputotp: ["input", "form", "surface", "button", "link", "spinner"],
  kbd: [],
  label: ["input", "textarea", "fieldset", "checkbox", "checkboxgroup", "radiogroup", "switch", "slider", "select", "combobox", "numberfield", "datefield", "timefield"],
  link: ["breadcrumbs"],
  listbox: ["select", "combobox", "avatar", "kbd", "separator", "surface", "dropdown"],
  modal: ["button", "tooltip", "select", "avatar", "drawer"],
  numberfield: ["label", "description", "fielderror", "form", "surface", "button"],
  pagination: ["button", "link"],
  popover: ["button", "tooltip", "select", "combobox", "avatar", "dropdown"],
  radiogroup: ["fieldset", "surface", "description", "form", "button", "fielderror"],
  rangecalendar: ["calendar", "datefield", "datepicker", "daterangepicker", "timefield", "inputgroup", "form"],
  scrollshadow: [],
  searchfield: ["label", "description", "fielderror", "form", "surface", "input", "closebutton"],
  select: ["listbox", "popover", "label", "fielderror", "form", "surface", "description", "spinner", "button", "separator", "avatar", "combobox"],
  separator: ["card", "chip", "avatar", "disclosuregroup", "listbox", "select", "combobox", "dropdown", "breadcrumbs"],
  sheet: ["drawer", "modal", "button", "closebutton"],
  skeleton: ["card", "avatar"],
  slider: ["label", "form", "description"],
  spinner: [],
  surface: ["checkboxgroup", "fieldset", "inputotp", "input", "radiogroup", "select", "combobox", "textfield", "textarea", "numberfield", "datefield", "datepicker", "timefield", "card", "listbox"],
  switch: ["label", "description", "button", "form"],
  table: ["pagination", "checkbox", "chip", "avatar", "button", "spinner"],
  tabs: ["breadcrumbs"],
  taggroup: ["tag", "label", "description", "errormessage", "closebutton"],
  textarea: ["textfield", "input", "label", "fielderror", "form", "surface", "description"],
  textfield: ["input", "textarea", "fieldset", "label", "fielderror", "surface", "description", "numberfield", "inputgroup", "datefield"],
  timefield: ["label", "fielderror", "description", "form", "surface"],
  toast: ["button", "alert", "closebutton", "spinner"],
  togglebutton: ["button", "switch", "checkbox", "togglebuttongroup"],
  togglebuttongroup: ["togglebutton", "buttongroup", "button"],
  toolbar: ["buttongroup", "togglebuttongroup", "separator", "button"],
  tooltip: ["button", "popover"],
};

export const proRelated: Record<string, readonly string[]> = {
  accordion: ["file-tree", "floating-toc"],
  autocomplete: ["command", "inline-select"],
  avatar: ["item-card", "hover-card"],
  avatargroup: ["item-card-group", "hover-card"],
  badge: ["trend-chip", "number-value"],
  breadcrumbs: ["navbar", "sidebar", "app-layout"],
  button: ["emoji-reaction-button", "pressable-feedback", "action-bar"],
  buttongroup: ["action-bar", "segment", "checkbox-button-group"],
  calendar: ["agenda"],
  card: ["item-card", "widget", "holo-card"],
  checkbox: ["checkbox-button-group", "cell-switch"],
  checkboxgroup: ["checkbox-button-group"],
  chip: ["trend-chip"],
  colorarea: ["cell-color-picker"],
  colorfield: ["cell-color-picker"],
  colorpicker: ["cell-color-picker"],
  colorslider: ["cell-color-picker", "cell-slider"],
  colorswatch: ["cell-color-picker"],
  colorswatchpicker: ["cell-color-picker"],
  combobox: ["command", "inline-select", "cell-select"],
  datepicker: ["agenda"],
  daterangepicker: ["agenda"],
  disclosure: ["file-tree"],
  disclosuregroup: ["file-tree", "floating-toc"],
  drawer: ["sidebar", "resizable"],
  dropdown: ["context-menu", "command", "inline-select"],
  form: ["drop-zone", "rich-text-editor", "number-stepper"],
  input: ["prompt-input", "number-stepper"],
  inputgroup: ["prompt-input"],
  kbd: ["command"],
  listbox: ["list-view", "command"],
  meter: ["kpi", "number-value"],
  modal: ["command"],
  numberfield: ["number-stepper", "number-value"],
  pagination: ["data-grid", "carousel"],
  popover: ["hover-card", "emoji-picker", "context-menu"],
  progressbar: ["stepper", "kpi"],
  progresscircle: ["radial-chart", "kpi"],
  radiogroup: ["radio-button-group", "segment"],
  rangecalendar: ["agenda"],
  scrollshadow: ["carousel"],
  searchfield: ["command"],
  select: ["cell-select", "inline-select", "native-select"],
  separator: ["resizable"],
  sheet: ["sidebar"],
  skeleton: ["text-shimmer", "chat-loader"],
  slider: ["cell-slider", "rating"],
  spinner: ["chat-loader", "text-shimmer"],
  surface: ["widget", "item-card"],
  switch: ["cell-switch"],
  table: ["data-grid", "list-view", "kanban"],
  tabs: ["segment", "stepper", "navbar"],
  textarea: ["rich-text-editor", "prompt-input"],
  textfield: ["prompt-input", "rich-text-editor"],
  timefield: ["agenda"],
  toast: ["action-bar"],
  togglebutton: ["emoji-reaction-button", "segment"],
  togglebuttongroup: ["segment", "radio-button-group", "checkbox-button-group"],
  toolbar: ["action-bar", "rich-text-editor"],
  tooltip: ["hover-card", "chart-tooltip"],
  typography: ["markdown", "code-block", "text-shimmer"],
};

export const proComponents: Record<string, ProComponent> = {
  "action-bar": { name: "action-bar", title: "ActionBar", href: "https://heroui.pro/docs/react/components/action-bar?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-actionBar.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-actionBar.png" },
  "agenda": { name: "agenda", title: "Agenda", href: "https://heroui.pro/docs/react/components/agenda?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-agenda.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-agenda.png" },
  "app-layout": { name: "app-layout", title: "AppLayout", href: "https://heroui.pro/docs/react/components/app-layout?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-appLayout.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-appLayout.png" },
  "carousel": { name: "carousel", title: "Carousel", href: "https://heroui.pro/docs/react/components/carousel?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-carousel.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-carousel.png" },
  "cell-color-picker": { name: "cell-color-picker", title: "CellColorPicker", href: "https://heroui.pro/docs/react/components/cell-color-picker?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-cellColorPicker.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-cellColorPicker.png" },
  "cell-select": { name: "cell-select", title: "CellSelect", href: "https://heroui.pro/docs/react/components/cell-select?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-cellSelect.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-cellSelect.png" },
  "cell-slider": { name: "cell-slider", title: "CellSlider", href: "https://heroui.pro/docs/react/components/cell-slider?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-cellSlider.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-cellSlider.png" },
  "cell-switch": { name: "cell-switch", title: "CellSwitch", href: "https://heroui.pro/docs/react/components/cell-switch?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-cellSwitch.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-cellSwitch.png" },
  "chart-tooltip": { name: "chart-tooltip", title: "ChartTooltip", href: "https://heroui.pro/docs/react/components/chart-tooltip?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-chartTooltip.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-chartTooltip.png" },
  "chat-loader": { name: "chat-loader", title: "ChatLoader", href: "https://heroui.pro/docs/react/components/chat-loader?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-chatLoader.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-chatLoader.png" },
  "checkbox-button-group": { name: "checkbox-button-group", title: "CheckboxButtonGroup", href: "https://heroui.pro/docs/react/components/checkbox-button-group?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-checkboxButtonGroup.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-checkboxButtonGroup.png" },
  "code-block": { name: "code-block", title: "CodeBlock", href: "https://heroui.pro/docs/react/components/code-block?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-codeBlock.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-codeBlock.png" },
  "command": { name: "command", title: "Command", href: "https://heroui.pro/docs/react/components/command?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-command.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-command.png" },
  "context-menu": { name: "context-menu", title: "ContextMenu", href: "https://heroui.pro/docs/react/components/context-menu?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-contextMenu.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-contextMenu.png", status: "updated" },
  "data-grid": { name: "data-grid", title: "DataGrid", href: "https://heroui.pro/docs/react/components/data-grid?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-dataGrid.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-dataGrid.png", status: "updated" },
  "drop-zone": { name: "drop-zone", title: "DropZone", href: "https://heroui.pro/docs/react/components/drop-zone?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-dropZone.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-dropZone.png" },
  "emoji-picker": { name: "emoji-picker", title: "EmojiPicker", href: "https://heroui.pro/docs/react/components/emoji-picker?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-emojiPicker.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-emojiPicker.png" },
  "emoji-reaction-button": { name: "emoji-reaction-button", title: "EmojiReactionButton", href: "https://heroui.pro/docs/react/components/emoji-reaction-button?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-emojiReactionButton.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-emojiReactionButton.png" },
  "file-tree": { name: "file-tree", title: "FileTree", href: "https://heroui.pro/docs/react/components/file-tree?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-fileTree.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-fileTree.png" },
  "floating-toc": { name: "floating-toc", title: "FloatingTOC", href: "https://heroui.pro/docs/react/components/floating-toc?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-floatingToc.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-floatingToc.png" },
  "holo-card": { name: "holo-card", title: "HoloCard", href: "https://heroui.pro/docs/react/components/holo-card?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-holoCard.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-holoCard.png", status: "new" },
  "hover-card": { name: "hover-card", title: "HoverCard", href: "https://heroui.pro/docs/react/components/hover-card?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-hoverCard.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-hoverCard.png", status: "updated" },
  "inline-select": { name: "inline-select", title: "InlineSelect", href: "https://heroui.pro/docs/react/components/inline-select?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-inlineSelect.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-inlineSelect.png" },
  "item-card": { name: "item-card", title: "ItemCard", href: "https://heroui.pro/docs/react/components/item-card?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-itemCard.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-itemCard.png" },
  "item-card-group": { name: "item-card-group", title: "ItemCardGroup", href: "https://heroui.pro/docs/react/components/item-card-group?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-itemCardGroup.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-itemCardGroup.png" },
  "kanban": { name: "kanban", title: "Kanban", href: "https://heroui.pro/docs/react/components/kanban?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-kanban.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-kanban.png" },
  "kpi": { name: "kpi", title: "KPI", href: "https://heroui.pro/docs/react/components/kpi?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-kpi.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-kpi.png" },
  "list-view": { name: "list-view", title: "ListView", href: "https://heroui.pro/docs/react/components/list-view?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-listView.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-listView.png" },
  "markdown": { name: "markdown", title: "Markdown", href: "https://heroui.pro/docs/react/components/markdown?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-markdown.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-markdown.png" },
  "native-select": { name: "native-select", title: "NativeSelect", href: "https://heroui.pro/docs/react/components/native-select?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-nativeSelect.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-nativeSelect.png" },
  "navbar": { name: "navbar", title: "Navbar", href: "https://heroui.pro/docs/react/components/navbar?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-navbar.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-navbar.png" },
  "number-stepper": { name: "number-stepper", title: "NumberStepper", href: "https://heroui.pro/docs/react/components/number-stepper?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-numberStepper.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-numberStepper.png" },
  "number-value": { name: "number-value", title: "NumberValue", href: "https://heroui.pro/docs/react/components/number-value?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-numberValue.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-numberValue.png" },
  "pressable-feedback": { name: "pressable-feedback", title: "PressableFeedback", href: "https://heroui.pro/docs/react/components/pressable-feedback?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-pressableFeedback.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-pressableFeedback.png" },
  "prompt-input": { name: "prompt-input", title: "PromptInput", href: "https://heroui.pro/docs/react/components/prompt-input?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-promptInput.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-promptInput.png", status: "new" },
  "radial-chart": { name: "radial-chart", title: "RadialChart", href: "https://heroui.pro/docs/react/components/radial-chart?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-radialChart.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-radialChart.png" },
  "radio-button-group": { name: "radio-button-group", title: "RadioButtonGroup", href: "https://heroui.pro/docs/react/components/radio-button-group?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-radioButtonGroup.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-radioButtonGroup.png" },
  "rating": { name: "rating", title: "Rating", href: "https://heroui.pro/docs/react/components/rating?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-rating.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-rating.png" },
  "resizable": { name: "resizable", title: "Resizable", href: "https://heroui.pro/docs/react/components/resizable?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-resizable.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-resizable.png" },
  "rich-text-editor": { name: "rich-text-editor", title: "RichTextEditor", href: "https://heroui.pro/docs/react/components/rich-text-editor?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-richTextEditor.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-richTextEditor.png", status: "updated" },
  "segment": { name: "segment", title: "Segment", href: "https://heroui.pro/docs/react/components/segment?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-segment.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-segment.png" },
  "sidebar": { name: "sidebar", title: "Sidebar", href: "https://heroui.pro/docs/react/components/sidebar?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-sidebar.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-sidebar.png" },
  "stepper": { name: "stepper", title: "Stepper", href: "https://heroui.pro/docs/react/components/stepper?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-stepper.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-stepper.png" },
  "text-shimmer": { name: "text-shimmer", title: "TextShimmer", href: "https://heroui.pro/docs/react/components/text-shimmer?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-textShimmer.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-textShimmer.png" },
  "trend-chip": { name: "trend-chip", title: "TrendChip", href: "https://heroui.pro/docs/react/components/trend-chip?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-trendChip.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-trendChip.png" },
  "widget": { name: "widget", title: "Widget", href: "https://heroui.pro/docs/react/components/widget?utm_source=heroui_docs&utm_medium=related_components&utm_campaign=pro_components", light: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/light-widget.png", dark: "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/pro-related-components/dark-widget.png" },
};

function normalize(name: string) {
  return name.toLowerCase().replace(/[-_\s]/g, "");
}

function freeMedia(title: string) {
  const imageName = title.toLowerCase().split(" ")[0];
  return {
    dark: `${RELATED_CDN}/docs/related-components/dark-${imageName}.png`,
    light: `${RELATED_CDN}/docs/related-components/light-${imageName}.png`,
  };
}

/** Up to three free Vue pages, then up to three Pro cards, matching the live docs. */
export function relatedTiles(component: string, locale: "en" | "zh"): RelatedTile[] {
  const key = normalize(component);
  const prefix = locale === "zh" ? "/zh/vue/components/" : "/vue/components/";
  const free = (componentRelationships[key] ?? [])
    .flatMap((name) => {
      const info = freeComponents[name];
      if (!info) return [];
      const media = freeMedia(info.title.en);
      return [
        {
          dark: media.dark,
          external: false,
          href: `${prefix}${info.slug}`,
          key: `free-${info.slug}`,
          light: media.light,
          pro: false,
          title: info.title[locale],
        } satisfies RelatedTile,
      ];
    })
    .slice(0, MAX_RELATED);

  const pro = (proRelated[key] ?? [])
    .flatMap((name) => {
      const info = proComponents[name];
      if (!info) return [];
      return [
        {
          dark: info.dark,
          external: true,
          href: info.href,
          key: `pro-${info.name}`,
          light: info.light,
          pro: true,
          status: info.status,
          title: info.title,
        } satisfies RelatedTile,
      ];
    })
    .slice(0, MAX_RELATED);

  return [...free, ...pro];
}

