/** Resource chips. Styles, Figma, Storybook, and React Aria link out to the official references. Source is this Vue port. */
export interface ComponentResource {
  figma?: string;
  storybook?: string;
  reactAria?: string;
  styles?: string;
  source?: string;
}

export const componentResources: Record<string, ComponentResource> = {
  "accordion": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-navigation-accordion--docs",
    "reactAria": "https://react-aria.adobe.com/Disclosure",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/accordion.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/accordion/Accordion.ts"
  },
  "alert-dialog": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-overlays-alertdialog--docs",
    "reactAria": "https://react-aria.adobe.com/AlertDialog",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/alert-dialog.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/alert-dialog/AlertDialog.ts"
  },
  "alert": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-feedback-alert--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/alert.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/alert/Alert.ts"
  },
  "autocomplete": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-pickers-autocomplete--docs",
    "reactAria": "https://react-aria.adobe.com/Select",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/autocomplete.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/autocomplete/Autocomplete.ts"
  },
  "avatar-group": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-media-avatargroup--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/avatar-group.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/avatar-group/AvatarGroup.ts"
  },
  "avatar": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-media-avatar--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/avatar.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/avatar/Avatar.ts"
  },
  "badge": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-data-display-badge--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/badge.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/badge/Badge.ts"
  },
  "breadcrumbs": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-navigation-breadcrumbs--docs",
    "reactAria": "https://react-aria.adobe.com/Breadcrumbs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/breadcrumbs.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/breadcrumbs/Breadcrumbs.ts"
  },
  "button-group": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-buttons-buttongroup--docs",
    "reactAria": "https://react-aria.adobe.com/Button",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/button-group.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/button-group/ButtonGroup.ts"
  },
  "button": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-buttons-button--docs",
    "reactAria": "https://react-aria.adobe.com/Button",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/button.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/button/Button.ts"
  },
  "calendar": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-date-and-time-calendar--docs",
    "reactAria": "https://react-aria.adobe.com/Calendar",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/calendar.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/calendar/Calendar.ts"
  },
  "card": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-layout-card--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/card.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/card/Card.ts"
  },
  "checkbox-group": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-forms-checkboxgroup--docs",
    "reactAria": "https://react-aria.adobe.com/CheckboxGroup",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/checkbox-group.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/checkbox-group/CheckboxGroup.ts"
  },
  "checkbox": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-forms-checkbox--docs",
    "reactAria": "https://react-aria.adobe.com/CheckboxField",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/checkbox.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/checkbox/Checkbox.ts"
  },
  "chip": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-data-display-chip--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/chip.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/chip/Chip.ts"
  },
  "close-button": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-buttons-closebutton--docs",
    "reactAria": "https://react-aria.adobe.com/Button",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/close-button.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/close-button/CloseButton.ts"
  },
  "color-area": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-colors-colorarea--docs",
    "reactAria": "https://react-aria.adobe.com/ColorArea",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/color-area.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/color-area/ColorArea.ts"
  },
  "color-field": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-colors-colorfield--docs",
    "reactAria": "https://react-aria.adobe.com/ColorField",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/color-field.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/color-field/ColorField.ts"
  },
  "color-picker": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-pickers-colorpicker--docs",
    "reactAria": "https://react-aria.adobe.com/ColorPicker",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/color-picker.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/color-picker/ColorPicker.ts"
  },
  "color-slider": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-colors-colorslider--docs",
    "reactAria": "https://react-aria.adobe.com/ColorSlider",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/color-slider.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/color-slider/ColorSlider.ts"
  },
  "color-swatch-picker": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-colors-colorswatchpicker--docs",
    "reactAria": "https://react-aria.adobe.com/ColorSwatchPicker",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/color-swatch-picker.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/color-swatch-picker/ColorSwatchPicker.ts"
  },
  "color-swatch": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-colors-colorswatch--docs",
    "reactAria": "https://react-aria.adobe.com/ColorSwatch",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/color-swatch.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/color-swatch/ColorSwatch.ts"
  },
  "combo-box": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-pickers-combobox--docs",
    "reactAria": "https://react-aria.adobe.com/ComboBox",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/combo-box.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/combo-box/ComboBox.ts"
  },
  "date-field": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-date-and-time-datefield--docs",
    "reactAria": "https://react-aria.adobe.com/DateField",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/date-field.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/date-field/DateField.ts"
  },
  "date-picker": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-date-and-time-datepicker--docs",
    "reactAria": "https://react-aria.adobe.com/DatePicker",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/date-picker.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/date-picker/DatePicker.ts"
  },
  "date-range-picker": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-date-and-time-daterangepicker--docs",
    "reactAria": "https://react-aria.adobe.com/DateRangePicker",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/date-range-picker.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/date-range-picker/DateRangePicker.ts"
  },
  "description": {
    "reactAria": "https://react-aria.adobe.com/TextField",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/description.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/description/Description.ts"
  },
  "disclosure-group": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-navigation-disclosuregroup--docs",
    "reactAria": "https://react-aria.adobe.com/DisclosureGroup",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/disclosure-group.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/disclosure-group/DisclosureGroup.ts"
  },
  "disclosure": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-navigation-disclosure--docs",
    "reactAria": "https://react-aria.adobe.com/Disclosure",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/disclosure.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/disclosure/Disclosure.ts"
  },
  "drawer": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-overlays-drawer--docs",
    "reactAria": "https://react-aria.adobe.com/Modal",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/drawer.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/drawer/Drawer.ts"
  },
  "dropdown": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-collections-dropdown--docs",
    "reactAria": "https://react-aria.adobe.com/Menu",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/dropdown.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/dropdown/Dropdown.ts"
  },
  "error-message": {
    "reactAria": "https://react-aria.adobe.com/TagGroup",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/error-message.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/error-message/ErrorMessage.ts"
  },
  "field-error": {
    "reactAria": "https://react-aria.adobe.com/FieldError",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/field-error.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/field-error/FieldError.ts"
  },
  "fieldset": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-forms-fieldset--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/fieldset.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/fieldset/Fieldset.ts"
  },
  "form": {
    "reactAria": "https://react-aria.adobe.com/https://react-spectrum.adobe.com/react-aria/Form.html",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/form/Form.ts"
  },
  "input-group": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-forms-inputgroup--docs",
    "reactAria": "https://react-aria.adobe.com/Group",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/input-group.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/input-group/Affix.ts"
  },
  "input-otp": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-forms-inputotp--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/input-otp.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/input-otp/InputOTP.ts"
  },
  "input": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-forms-input--docs",
    "reactAria": "https://react-aria.adobe.com/Input",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/input.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/input/Input.ts"
  },
  "kbd": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-typography-kbd--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/kbd.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/kbd/Kbd.ts"
  },
  "label": {
    "reactAria": "https://react-aria.adobe.com/TextField",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/label.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/label/Label.ts"
  },
  "link": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-navigation-link--docs",
    "reactAria": "https://react-aria.adobe.com/Link",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/link.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/link/Link.ts"
  },
  "list-box": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-collections-listbox--docs",
    "reactAria": "https://react-aria.adobe.com/ListBox",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/list-box.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/list-box/ListBox.ts"
  },
  "meter": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-feedback-meter--docs",
    "reactAria": "https://react-aria.adobe.com/Meter",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/meter.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/meter/Meter.ts"
  },
  "modal": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-modal--docs",
    "reactAria": "https://react-aria.adobe.com/Modal",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/modal.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/modal/Modal.ts"
  },
  "number-field": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-forms-numberfield--docs",
    "reactAria": "https://react-aria.adobe.com/NumberField",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/number-field.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/number-field/NumberField.ts"
  },
  "pagination": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-navigation-pagination--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/pagination.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/pagination/Pagination.ts"
  },
  "popover": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-overlays-popover--docs",
    "reactAria": "https://react-aria.adobe.com/Popover",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/popover.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/popover/Popover.ts"
  },
  "progress-bar": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-feedback-progressbar--docs",
    "reactAria": "https://react-aria.adobe.com/ProgressBar",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/progress-bar.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/progress-bar/ProgressBar.ts"
  },
  "progress-circle": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-feedback-progresscircle--docs",
    "reactAria": "https://react-aria.adobe.com/ProgressBar",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/progress-circle.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/progress-circle/ProgressCircle.ts"
  },
  "radio-group": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-forms-radiogroup--docs",
    "reactAria": "https://react-aria.adobe.com/RadioField",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/radio-group.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/radio-group/RadioGroup.ts"
  },
  "range-calendar": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-date-and-time-rangecalendar--docs",
    "reactAria": "https://react-aria.adobe.com/RangeCalendar",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/range-calendar.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/range-calendar/RangeCalendar.ts"
  },
  "scroll-shadow": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-utilities-scrollshadow--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/scroll-shadow.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/scroll-shadow/ScrollShadow.ts"
  },
  "search-field": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-forms-searchfield--docs",
    "reactAria": "https://react-aria.adobe.com/SearchField",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/search-field.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/search-field/SearchField.ts"
  },
  "select": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-pickers-select--docs",
    "reactAria": "https://react-aria.adobe.com/Select",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/select.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/select/Select.ts"
  },
  "separator": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-layout-separator--docs",
    "reactAria": "https://react-aria.adobe.com/Separator",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/separator.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/separator/Separator.ts"
  },
  "sheet": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-overlays-sheet--docs",
    "reactAria": "https://react-aria.adobe.com/Sheet",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/sheet.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/sheet/Sheet.ts"
  },
  "skeleton": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-feedback-skeleton--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/skeleton.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/skeleton/Skeleton.ts"
  },
  "slider": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-controls-slider--docs",
    "reactAria": "https://react-aria.adobe.com/Slider",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/slider.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/slider/Slider.ts"
  },
  "spinner": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-feedback-spinner--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/spinner.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/spinner/Spinner.ts"
  },
  "surface": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-surface--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/surface.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/surface/Surface.ts"
  },
  "switch": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-controls-switch--docs",
    "reactAria": "https://react-aria.adobe.com/Switch",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/switch.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/switch/Switch.ts"
  },
  "table": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-data-display-table--docs",
    "reactAria": "https://react-aria.adobe.com/Table",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/table.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/table/Table.ts"
  },
  "tabs": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-navigation-tabs--docs",
    "reactAria": "https://react-aria.adobe.com/Tabs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/tabs.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/tabs/Tabs.ts"
  },
  "tag-group": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-collections-taggroup--docs",
    "reactAria": "https://react-aria.adobe.com/TagGroup",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/tag-group.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/tag-group/TagGroup.ts"
  },
  "text-area": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-forms-textarea--docs",
    "reactAria": "https://react-aria.adobe.com/TextArea",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/textarea.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/textarea/TextArea.ts"
  },
  "text-field": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-forms-textfield--docs",
    "reactAria": "https://react-aria.adobe.com/TextField",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/textfield.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/textfield/TextField.ts"
  },
  "time-field": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-date-and-time-timefield--docs",
    "reactAria": "https://react-aria.adobe.com/TimeField",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/time-field.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/time-field/TimeField.ts"
  },
  "toast": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-feedback-toast--docs",
    "reactAria": "https://react-aria.adobe.com/Toast",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/toast.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/toast/Toast.ts"
  },
  "toggle-button-group": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-buttons-togglebuttongroup--docs",
    "reactAria": "https://react-aria.adobe.com/ToggleButtonGroup",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/toggle-button-group.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/toggle-button-group/Separator.ts"
  },
  "toggle-button": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-buttons-togglebutton--docs",
    "reactAria": "https://react-aria.adobe.com/ToggleButton",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/toggle-button.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/toggle-button/ToggleButton.ts"
  },
  "toolbar": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-layout-toolbar--docs",
    "reactAria": "https://react-aria.adobe.com/Toolbar",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/toolbar.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/toolbar/Toolbar.ts"
  },
  "tooltip": {
    "figma": "https://www.figma.com/community/file/1546526812159103429",
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-overlays-tooltip--docs",
    "reactAria": "https://react-aria.adobe.com/Tooltip",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/tooltip.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/tooltip/Tooltip.ts"
  },
  "typography": {
    "storybook": "https://storybook-v3.heroui.com/?path=/docs/components-typography--docs",
    "styles": "https://github.com/heroui-inc/heroui/tree/v3/packages/styles/components/typography.css",
    "source": "https://github.com/wzc520pyfm/hero-ui-vue/blob/main/packages/vue/src/typography/Typography.ts"
  }
};
