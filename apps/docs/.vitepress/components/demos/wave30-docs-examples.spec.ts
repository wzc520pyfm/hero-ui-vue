import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import BreadcrumbsRender from "./breadcrumbs/RenderFunction.vue";
import BreadcrumbsRenderZh from "./breadcrumbs/RenderFunctionZh.vue";
import ComboValidation from "./combo-box/ValidationBehavior.vue";
import ComboValidationZh from "./combo-box/ValidationBehaviorZh.vue";
import ComboCustom from "./combo-box/CustomValidation.vue";
import ComboCustomZh from "./combo-box/CustomValidationZh.vue";
import DateDescription from "./date-field/WithDescription.vue";
import DateDescriptionZh from "./date-field/WithDescriptionZh.vue";
import DateDisabled from "./date-field/Disabled.vue";
import DateForm from "./date-field/FormExample.vue";
import DateFullWidth from "./date-field/FullWidth.vue";
import DateInvalid from "./date-field/Invalid.vue";
import DateOnSurface from "./date-field/OnSurface.vue";

const docsRoot = join(import.meta.dirname, "../../../");

describe("wave 30 docs examples", () => {
  it("ports ComboBox validation behavior and custom validation copy", () => {
    const english = mount(ComboValidation);
    expect(english.text()).toContain("Animal (native)");
    expect(english.text()).toContain("Blocks submission when the value is missing");
    expect(english.text()).toContain("Shows errors in realtime and does not block submission");
    expect(english.text()).toContain("Please fill out this field.");

    const chinese = mount(ComboValidationZh);
    expect(chinese.text()).toContain("动物（原生校验）");
    expect(chinese.text()).toContain("值为空时阻止提交");
    expect(chinese.text()).toContain("实时显示错误，不阻止提交");
    expect(chinese.text()).toContain("Please fill out this field.");

    expect(mount(ComboCustom).text()).toContain("Favorite Animal");
    expect(mount(ComboCustomZh).text()).toContain("最喜欢的动物");
  });

  it("maps the breadcrumbs render function onto as and data-custom", () => {
    const english = mount(BreadcrumbsRender);
    const list = english.get("[data-slot='breadcrumbs']");
    expect(list.element.tagName).toBe("OL");
    expect(list.attributes("data-custom")).toBe("foo");
    expect(list.attributes("as")).toBeUndefined();
    const items = english.findAll("[data-slot='breadcrumbs-item']");
    expect(items).toHaveLength(4);
    expect(items[0].element.tagName).toBe("LI");
    expect(items[0].attributes("data-custom")).toBe("bar");
    expect(english.text()).toContain("Laptop");

    expect(mount(BreadcrumbsRenderZh).text()).toContain("笔记本电脑");
  });

  it("ports the date-field examples the public API can express", () => {
    expect(mount(DateDescription).text()).toContain("Enter your date of birth");
    expect(mount(DateDescriptionZh).text()).toContain("输入出生日期");
    expect(mount(DateInvalid).text()).toContain("Please enter a valid date");
    expect(mount(DateDisabled).text()).toContain("This date field is disabled");
    expect(mount(DateFullWidth).text()).toContain("Date");
    expect(mount(DateOnSurface).text()).toContain("Appointment date");
    const form = mount(DateForm);
    expect(form.text()).toContain("Appointment date");
    expect(form.get("button").attributes("disabled")).toBeDefined();
  });

  it("wires the new examples on the English and Chinese pages", () => {
    const combo = readFileSync(join(docsRoot, "vue/components/combo-box.md"), "utf8");
    const comboZh = readFileSync(join(docsRoot, "zh/vue/components/combo-box.md"), "utf8");
    expect(combo).toContain('<Demo name="combo-box/ValidationBehavior" />');
    expect(combo).toContain('<Demo name="combo-box/CustomValidation" />');
    expect(comboZh).toContain('<Demo name="combo-box/ValidationBehaviorZh" />');
    expect(comboZh).toContain('<Demo name="combo-box/CustomValidationZh" />');
    expect(combo).not.toContain("are not public ComboBox props");

    const crumbs = readFileSync(join(docsRoot, "vue/components/breadcrumbs.md"), "utf8");
    const crumbsZh = readFileSync(join(docsRoot, "zh/vue/components/breadcrumbs.md"), "utf8");
    expect(crumbs).toContain('<Demo name="breadcrumbs/RenderFunction" />');
    expect(crumbsZh).toContain('<Demo name="breadcrumbs/RenderFunctionZh" />');

    const date = readFileSync(join(docsRoot, "vue/components/date-field.md"), "utf8");
    const dateZh = readFileSync(join(docsRoot, "zh/vue/components/date-field.md"), "utf8");
    for (const name of [
      "WithPrefixIcon",
      "Variants",
      "OnSurface",
      "WithDescription",
      "Required",
      "Disabled",
      "FullWidth",
      "Invalid",
      "FormExample",
      "WithValidation",
    ]) {
      expect(date).toContain(`<Demo name="date-field/${name}" />`);
      expect(dateZh).toContain(`<Demo name="date-field/${name}Zh" />`);
    }
  });
});
