<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { applyTheme, readThemeMode, resolveDark } from "./theme";
import {
  Accordion,
  Alert,
  AlertDialog,
  Autocomplete,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumbs,
  Button,
  ButtonGroup,
  Calendar,
  Card,
  Checkbox,
  CheckboxGroup,
  Chip,
  CloseButton,
  ColorArea,
  ColorField,
  ColorPicker,
  ColorSlider,
  ColorSwatch,
  ColorSwatchPicker,
  ComboBox,
  DateField,
  DatePicker,
  DateRangePicker,
  Description,
  Disclosure,
  DisclosureGroup,
  Drawer,
  Dropdown,
  ErrorMessage,
  Fieldset,
  Form,
  Input,
  InputGroup,
  InputOTP,
  Kbd,
  Label,
  Link,
  ListBox,
  Meter,
  Modal,
  NumberField,
  Pagination,
  parseColor,
  Popover,
  ProgressBar,
  ProgressCircle,
  Radio,
  RadioGroup,
  RangeCalendar,
  ScrollShadow,
  SearchField,
  Select,
  Separator,
  Sheet,
  Skeleton,
  Slider,
  Spinner,
  Surface,
  Switch,
  SwitchGroup,
  Table,
  Tabs,
  Tag,
  TagGroup,
  TextArea,
  TextField,
  TimeField,
  toast,
  Toast,
  ToggleButton,
  ToggleButtonGroup,
  Toolbar,
  Tooltip,
  Typography,
  useFilter,
  type ButtonSlotState,
  type Color,
  type Selection,
  type SortDescriptor,
} from "@hero-ui-vue/vue";

const isDark = ref(true);
const pending = ref(false);
const lastPress = ref("尚未按下");
const closeCount = ref(0);
const liked = ref(false);
const formatKeys = ref(new Set<string>(["bold"]));
const email = ref("");
const bio = ref("");
const username = ref("");
const search = ref("");
const quantity = ref<number | undefined>(2);
const otp = ref("");
const toppings = ref<string[]>(["cheese"]);
const plan = ref("free");
const notifications = ref(true);
const sliderValue = ref(40);
const disclosureExpanded = ref(true);
const disclosureGroupKeys = ref(new Set<string | number>(["preview"]));
const paginationPage = ref(1);
const { contains } = useFilter({ sensitivity: "base" });
const colorValue = ref<Color | null>(parseColor("#0485F7"));
const tablePeople = [
  { id: "1", name: "Kate Moore", role: "CEO" },
  { id: "2", name: "John Doe", role: "Engineer" },
  { id: "3", name: "Jane Smith", role: "Designer" },
  { id: "4", name: "Robert Chen", role: "Product Manager" },
];
const tableSelectedKeys = ref<Selection>(new Set());
const tableSort = ref<SortDescriptor>({ column: "name", direction: "ascending" });
const sortedTablePeople = computed(() => {
  const { column, direction } = tableSort.value;
  const factor = direction === "ascending" ? 1 : -1;
  return [...tablePeople].sort((a, b) => {
    const left = String(a[column as keyof typeof a] ?? "");
    const right = String(b[column as keyof typeof b] ?? "");
    return left.localeCompare(right) * factor;
  });
});
const liveState = ref<ButtonSlotState>({
  isPressed: false,
  isHovered: false,
  isFocused: false,
  isFocusVisible: false,
  isDisabled: false,
  isPending: false,
});

const activeAttrs = computed(() => {
  const s = liveState.value;
  const attrs = ["data-slot=button"];
  if (s.isPressed) attrs.push('data-pressed="true"');
  if (s.isHovered) attrs.push('data-hovered="true"');
  if (s.isFocused) attrs.push('data-focused="true"');
  if (s.isFocusVisible) attrs.push('data-focus-visible="true"');
  if (s.isDisabled) attrs.push('data-disabled="true"');
  if (s.isPending) attrs.push('data-pending="true"');
  return attrs.join("  ");
});

function track(state: ButtonSlotState) {
  liveState.value = state;
  return "";
}

const cardVariants = ["default", "secondary", "tertiary", "transparent"] as const;

function toggleTheme() {
  isDark.value = applyTheme(isDark.value ? "light" : "dark");
}

onMounted(() => {
  isDark.value = resolveDark(readThemeMode());
  document.documentElement.classList.toggle("dark", isDark.value);
  document.documentElement.setAttribute("data-theme", isDark.value ? "dark" : "light");
});

async function onUploadPress() {
  pending.value = true;
  await new Promise((resolve) => setTimeout(resolve, 1400));
  pending.value = false;
}
</script>

<template>
  <div class="min-h-dvh bg-background text-foreground">
    <Toast.Provider />
    <header class="border-b border-border">
      <div class="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <div>
          <p class="text-xs font-medium tracking-wide text-muted uppercase">Hero UI Vue MVP</p>
          <h1 class="text-lg font-semibold">Playground</h1>
        </div>
        <div class="flex items-center gap-3">
          <a class="text-sm font-medium text-muted" href="/">首页</a>
          <a class="text-sm font-medium text-muted" href="/docs/vue/">文档</a>
          <Button variant="tertiary" size="sm" @press="toggleTheme">
            {{ isDark ? "浅色" : "深色" }}
          </Button>
        </div>
      </div>
    </header>

    <main class="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-8">
      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Button</h2>
          <p class="text-sm text-muted">
            官方 <code>buttonVariants</code> + 行为层发出的
            <code>data-pressed</code> / <code>data-hovered</code> /
            <code>data-focus-visible</code> 等属性。
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="tertiary">Tertiary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="danger-soft">Danger Soft</Button>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button is-icon-only aria-label="添加" variant="secondary">+</Button>
          <Button is-disabled>Disabled</Button>
          <Button :is-pending="pending" @press="onUploadPress">
            {{ pending ? "上传中…" : "开始上传" }}
          </Button>
        </div>
        <Button v-slot="state" @press="lastPress = new Date().toLocaleTimeString()">
          {{ track(state) }}
          按我查看状态
        </Button>
        <p class="text-sm text-muted">最近一次 @press：{{ lastPress }}</p>
        <pre class="overflow-x-auto rounded-xl bg-surface-secondary p-3 text-xs">{{ activeAttrs }}</pre>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">ButtonGroup</h2>
          <p class="text-sm text-muted">
            通过上下文把 <code>variant</code> / <code>size</code> / <code>isDisabled</code> 传给直接子级
            <code>Button</code>。分隔线放在按钮内部：<code>ButtonGroup.Separator</code>。
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-4">
          <ButtonGroup variant="tertiary">
            <Button>Previous</Button>
            <Button>
              <ButtonGroup.Separator />
              Next
            </Button>
          </ButtonGroup>
          <ButtonGroup variant="secondary" size="sm">
            <Button>First</Button>
            <Button>
              <ButtonGroup.Separator />
              Second
            </Button>
            <Button>
              <ButtonGroup.Separator />
              Third
            </Button>
          </ButtonGroup>
        </div>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">CloseButton</h2>
          <p class="text-sm text-muted">默认关闭图标；可用插槽替换。<code>onPress</code> 映射为 <code>@press</code>。</p>
        </div>
        <div class="flex items-center gap-3">
          <CloseButton aria-label="关闭演示" @press="closeCount++" />
          <span class="text-sm text-muted">已点击 {{ closeCount }} 次</span>
        </div>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">ToggleButton / ToggleButtonGroup</h2>
          <p class="text-sm text-muted">
            受控选中态用 <code>v-model:is-selected</code>；组合选择用
            <code>v-model:selected-keys</code>（官方 <code>Set</code> / <code>onChange</code> /
            <code>onSelectionChange</code> 的 Vue 写法）。
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <ToggleButton v-model:is-selected="liked">
            {{ liked ? "Liked" : "Like" }}
          </ToggleButton>
          <ToggleButton variant="ghost" is-icon-only aria-label="Bookmark">★</ToggleButton>
        </div>
        <ToggleButtonGroup v-model:selected-keys="formatKeys" selection-mode="multiple">
          <ToggleButton id="bold" is-icon-only aria-label="Bold">B</ToggleButton>
          <ToggleButton id="italic" is-icon-only aria-label="Italic">
            <ToggleButtonGroup.Separator />
            I
          </ToggleButton>
          <ToggleButton id="underline" is-icon-only aria-label="Underline">
            <ToggleButtonGroup.Separator />
            U
          </ToggleButton>
        </ToggleButtonGroup>
        <p class="text-sm text-muted">
          已选：{{ [...formatKeys].join(", ") || "无" }}
        </p>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Badge / Spinner / Alert</h2>
          <p class="text-sm text-muted">Badge 需放在 <code>Badge.Anchor</code> 内定位；空 Badge 为状态圆点。</p>
        </div>
        <div class="flex flex-wrap items-center gap-6">
          <Badge.Anchor>
            <span class="inline-flex size-10 items-center justify-center rounded-full bg-surface-secondary text-sm">A</span>
            <Badge color="danger" size="sm">5</Badge>
          </Badge.Anchor>
          <Badge.Anchor>
            <span class="inline-flex size-10 items-center justify-center rounded-full bg-surface-secondary text-sm">B</span>
            <Badge color="success" placement="bottom-right" size="sm" />
          </Badge.Anchor>
          <Spinner />
          <Spinner color="current" size="sm" />
        </div>
        <Alert status="warning" class="max-w-xl">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Scheduled maintenance</Alert.Title>
            <Alert.Description>Sunday 02:00–06:00 UTC.</Alert.Description>
          </Alert.Content>
        </Alert>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Separator / Surface / ScrollShadow</h2>
        </div>
        <Surface class="flex max-w-md flex-col gap-3 rounded-3xl p-6" variant="secondary">
          <p class="text-sm font-medium">Secondary surface</p>
          <Separator />
          <p class="text-sm text-muted">与 Separator 搭配使用。</p>
        </Surface>
        <div class="flex h-5 items-center gap-4 text-sm">
          <span>Blog</span>
          <Separator orientation="vertical" />
          <span>Docs</span>
        </div>
        <ScrollShadow class="max-h-[160px] max-w-sm p-3">
          <div class="space-y-3 text-sm text-muted">
            <p v-for="n in 8" :key="n">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque sit amet hendrerit risus.
            </p>
          </div>
        </ScrollShadow>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Chip</h2>
          <p class="text-sm text-muted">纯文本会自动包进 <code>Chip.Label</code>（<code>data-slot="chip-label"</code>）。</p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <Chip>Default</Chip>
          <Chip color="accent">Accent</Chip>
          <Chip color="success" variant="primary">
            <Chip.Label>Active</Chip.Label>
          </Chip>
          <Chip color="warning" variant="soft" size="sm">Pending</Chip>
          <Chip color="danger" variant="tertiary">Deprecated</Chip>
        </div>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Card</h2>
          <p class="text-sm text-muted">复合组件：Header / Title / Description / Content / Footer。</p>
        </div>
        <div class="grid gap-4 md:grid-cols-2">
          <Card v-for="variant in cardVariants" :key="variant" :variant="variant">
            <Card.Header>
              <Card.Title>variant = {{ variant }}</Card.Title>
              <Card.Description>语义层级由官方 cardVariants 解释，而不是自造背景色。</Card.Description>
            </Card.Header>
            <Card.Content>
              行为层只负责 <code>data-slot</code>。这一轮 Card 没有 press/overlay 状态。
            </Card.Content>
            <Card.Footer>
              <Button size="sm" variant="secondary">操作</Button>
            </Card.Footer>
          </Card>
        </div>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Skeleton</h2>
          <p class="text-sm text-muted"><code>animationType</code>：shimmer / pulse / none。</p>
        </div>
        <div class="grid gap-6 sm:grid-cols-3">
          <div class="space-y-2">
            <p class="text-xs text-muted">Shimmer</p>
            <div class="space-y-3 rounded-xl p-4 shadow-panel">
              <Skeleton class="h-20 rounded-lg" />
              <Skeleton class="h-3 w-3/5 rounded-lg" />
              <Skeleton class="h-3 w-4/5 rounded-lg" />
            </div>
          </div>
          <div class="space-y-2">
            <p class="text-xs text-muted">Pulse</p>
            <div class="space-y-3 rounded-xl p-4 shadow-panel">
              <Skeleton animation-type="pulse" class="h-20 rounded-lg" />
              <Skeleton animation-type="pulse" class="h-3 w-3/5 rounded-lg" />
              <Skeleton animation-type="pulse" class="h-3 w-4/5 rounded-lg" />
            </div>
          </div>
          <div class="space-y-2">
            <p class="text-xs text-muted">None</p>
            <div class="space-y-3 rounded-xl p-4 shadow-panel">
              <Skeleton animation-type="none" class="h-20 rounded-lg" />
              <Skeleton animation-type="none" class="h-3 w-3/5 rounded-lg" />
              <Skeleton animation-type="none" class="h-3 w-4/5 rounded-lg" />
            </div>
          </div>
        </div>
      </section>
      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Link / Kbd / Typography</h2>
        </div>
        <div class="flex flex-col items-start gap-3">
          <Link href="https://heroui.com" target="_blank" rel="noreferrer">
            HeroUI docs
            <Link.Icon />
          </Link>
          <p class="text-sm">
            打开命令面板：
            <Kbd>
              <Kbd.Abbr key-value="command" />
              <Kbd.Content>K</Kbd.Content>
            </Kbd>
          </p>
          <Typography type="h3">Build better interfaces</Typography>
          <Typography color="muted" type="body-sm">Vue 写法的语义化排版原语。</Typography>
          <Typography.Code>pnpm add @hero-ui-vue/vue</Typography.Code>
        </div>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Avatar / AvatarGroup</h2>
        </div>
        <div class="flex items-center gap-4">
          <Avatar>
            <Avatar.Fallback>JD</Avatar.Fallback>
          </Avatar>
          <Avatar color="accent" variant="soft">
            <Avatar.Fallback>AC</Avatar.Fallback>
          </Avatar>
          <AvatarGroup max="4" size="sm">
            <Avatar><Avatar.Fallback>A</Avatar.Fallback></Avatar>
            <Avatar><Avatar.Fallback>B</Avatar.Fallback></Avatar>
            <Avatar><Avatar.Fallback>C</Avatar.Fallback></Avatar>
            <Avatar><Avatar.Fallback>D</Avatar.Fallback></Avatar>
            <Avatar><Avatar.Fallback>E</Avatar.Fallback></Avatar>
          </AvatarGroup>
        </div>
      </section>
    
      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Form primitives</h2>
          <p class="text-sm text-muted">Label、Description、ErrorMessage、FieldError、Fieldset 与 Form。</p>
        </div>
        <Form class="flex max-w-md flex-col gap-4" @submit.prevent>
          <Fieldset>
            <Fieldset.Legend>Account</Fieldset.Legend>
            <Fieldset.Group class="flex flex-col gap-3">
              <div class="flex flex-col gap-1">
                <Label for="pg-email" is-required>Email</Label>
                <input id="pg-email" class="input input--primary" name="email" type="email" />
                <Description>We'll never share your email.</Description>
              </div>
              <ErrorMessage>This is a low-level ErrorMessage (always visible).</ErrorMessage>
            </Fieldset.Group>
            <Fieldset.Actions>
              <Button size="sm" type="submit">Submit</Button>
            </Fieldset.Actions>
          </Fieldset>
        </Form>
      </section>


      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Text inputs</h2>
        </div>
        <div class="flex max-w-md flex-col gap-4">
          <TextField v-model="email" name="email" class="flex flex-col gap-1">
            <Label is-required>Email</Label>
            <Input type="email" placeholder="you@example.com" />
            <Description>We'll never share your email.</Description>
          </TextField>
          <TextField v-model="bio" class="flex flex-col gap-1">
            <Label>Bio</Label>
            <TextArea rows="3" placeholder="A short bio" />
          </TextField>
          <TextField v-model="username" class="flex flex-col gap-1">
            <Label>Username</Label>
            <InputGroup>
              <InputGroup.Prefix>@</InputGroup.Prefix>
              <InputGroup.Input placeholder="username" />
              <InputGroup.Suffix>.dev</InputGroup.Suffix>
            </InputGroup>
          </TextField>
        </div>
      </section>


      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Search / Number / OTP</h2>
        </div>
        <div class="flex max-w-md flex-col gap-4">
          <SearchField v-model="search" aria-label="Search">
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="Search" />
              <SearchField.ClearButton />
            </SearchField.Group>
          </SearchField>
          <NumberField v-model="quantity" locale="en-US" :min-value="0" :max-value="99">
            <Label>Quantity</Label>
            <NumberField.Group>
              <NumberField.DecrementButton />
              <NumberField.Input />
              <NumberField.IncrementButton />
            </NumberField.Group>
          </NumberField>
          <InputOTP v-model="otp" :max-length="4" aria-label="OTP">
            <InputOTP.Group>
              <InputOTP.Slot :index="0" />
              <InputOTP.Slot :index="1" />
              <InputOTP.Separator />
              <InputOTP.Slot :index="2" />
              <InputOTP.Slot :index="3" />
            </InputOTP.Group>
          </InputOTP>
        </div>
      </section>


      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Choice controls</h2>
        </div>
        <div class="flex max-w-md flex-col gap-4">
          <CheckboxGroup v-model="toppings" name="toppings">
            <Label>Toppings</Label>
            <Checkbox value="cheese">
              <Checkbox.Content>
                <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
                Cheese
              </Checkbox.Content>
            </Checkbox>
            <Checkbox value="tomato">
              <Checkbox.Content>
                <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
                Tomato
              </Checkbox.Content>
            </Checkbox>
          </CheckboxGroup>
          <RadioGroup v-model="plan" name="plan">
            <Label>Plan</Label>
            <Radio value="free">
              <Radio.Content>
                <Radio.Control><Radio.Indicator /></Radio.Control>
                Free
              </Radio.Content>
            </Radio>
            <Radio value="pro">
              <Radio.Content>
                <Radio.Control><Radio.Indicator /></Radio.Control>
                Pro
              </Radio.Content>
            </Radio>
          </RadioGroup>
          <SwitchGroup>
            <Switch v-model:is-selected="notifications" name="notifications">
              <Switch.Content>
                <Switch.Control><Switch.Thumb /></Switch.Control>
                Notifications
              </Switch.Content>
            </Switch>
          </SwitchGroup>
        </div>
      </section>

    <section class="demo-section">
      <h2>Slider</h2>
      <div class="row" style="max-width: 20rem; flex-direction: column; align-items: stretch; gap: 1.5rem;">
        <Slider v-model="sliderValue">
          <Slider.Output />
          <Slider.Track>
            <Slider.Fill />
            <Slider.Thumb />
          </Slider.Track>
        </Slider>
        <Slider :default-value="[20, 80]">
          <Slider.Output />
          <Slider.Track>
            <Slider.Fill />
            <Slider.Thumb :index="0" />
            <Slider.Thumb :index="1" />
          </Slider.Track>
        </Slider>
        <Slider :default-value="40" :step="25">
          <Slider.Output />
          <Slider.Track>
            <Slider.Fill />
            <Slider.Thumb />
            <Slider.Steps />
            <Slider.Marks>
              <Slider.Mark :value="0" />
              <Slider.Mark :value="50" />
              <Slider.Mark :value="100" />
            </Slider.Marks>
          </Slider.Track>
        </Slider>
      </div>
    </section>


      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Navigation (batch 3)</h2>
          <p class="text-sm text-muted">
            Disclosure / DisclosureGroup、Accordion、Tabs、Breadcrumbs、Pagination。
          </p>
        </div>
        <Disclosure v-model:is-expanded="disclosureExpanded" class="max-w-md">
          <Disclosure.Heading>
            <Button slot="trigger" variant="secondary">
              What is Hero UI Vue?
              <Disclosure.Indicator />
            </Button>
          </Disclosure.Heading>
          <Disclosure.Content>
            <Disclosure.Body class="shadow-panel rounded-3xl bg-surface p-4 text-sm text-muted">
              A Vue port of official Hero UI components, using official styles only.
            </Disclosure.Body>
          </Disclosure.Content>
        </Disclosure>
        <DisclosureGroup v-model:expanded-keys="disclosureGroupKeys" class="max-w-md">
          <Disclosure id="preview">
            <Disclosure.Heading>
              <Button slot="trigger" variant="tertiary" class="w-full">
                Preview
                <Disclosure.Indicator />
              </Button>
            </Disclosure.Heading>
            <Disclosure.Content>
              <Disclosure.Body class="p-3 text-sm text-muted">
                Expand another item, or keep this one open.
              </Disclosure.Body>
            </Disclosure.Content>
          </Disclosure>
          <Disclosure id="details">
            <Disclosure.Heading>
              <Button slot="trigger" variant="tertiary" class="w-full">
                Details
                <Disclosure.Indicator />
              </Button>
            </Disclosure.Heading>
            <Disclosure.Content>
              <Disclosure.Body class="p-3 text-sm text-muted">
                DisclosureGroup uses <code>v-model:expanded-keys</code>.
              </Disclosure.Body>
            </Disclosure.Content>
          </Disclosure>
        </DisclosureGroup>
        <Accordion class="w-full max-w-md">
          <Accordion.Item>
            <Accordion.Heading>
              <Accordion.Trigger>
                How do I install it?
                <Accordion.Indicator />
              </Accordion.Trigger>
            </Accordion.Heading>
            <Accordion.Panel>
              <Accordion.Body>Use the workspace package <code>@hero-ui-vue/vue</code> from this monorepo.</Accordion.Body>
            </Accordion.Panel>
          </Accordion.Item>
          <Accordion.Item>
            <Accordion.Heading>
              <Accordion.Trigger>
                Are official styles used?
                <Accordion.Indicator />
              </Accordion.Trigger>
            </Accordion.Heading>
            <Accordion.Panel>
              <Accordion.Body>Yes. Components use official <code>@heroui/styles</code> only.</Accordion.Body>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
        <Tabs class="w-full max-w-md">
          <Tabs.ListContainer>
            <Tabs.List aria-label="Options">
              <Tabs.Tab id="overview">Overview<Tabs.Indicator /></Tabs.Tab>
              <Tabs.Tab id="analytics">Analytics<Tabs.Indicator /></Tabs.Tab>
              <Tabs.Tab id="reports">Reports<Tabs.Indicator /></Tabs.Tab>
            </Tabs.List>
          </Tabs.ListContainer>
          <Tabs.Panel class="pt-4" id="overview"><p class="text-sm">View your project overview.</p></Tabs.Panel>
          <Tabs.Panel class="pt-4" id="analytics"><p class="text-sm">Track your metrics.</p></Tabs.Panel>
          <Tabs.Panel class="pt-4" id="reports"><p class="text-sm">Generate reports.</p></Tabs.Panel>
        </Tabs>
        <Breadcrumbs>
          <Breadcrumbs.Item href="#">Home</Breadcrumbs.Item>
          <Breadcrumbs.Item href="#">Products</Breadcrumbs.Item>
          <Breadcrumbs.Item>Laptop</Breadcrumbs.Item>
        </Breadcrumbs>
        <Pagination class="justify-start">
          <Pagination.Content>
            <Pagination.Item>
              <Pagination.Previous :is-disabled="paginationPage === 1" @press="paginationPage -= 1">
                <Pagination.PreviousIcon />
                <span>Previous</span>
              </Pagination.Previous>
            </Pagination.Item>
            <Pagination.Item v-for="p in 3" :key="p">
              <Pagination.Link :is-active="p === paginationPage" @press="paginationPage = p">
                {{ p }}
              </Pagination.Link>
            </Pagination.Item>
            <Pagination.Item>
              <Pagination.Next :is-disabled="paginationPage === 3" @press="paginationPage += 1">
                <span>Next</span>
                <Pagination.NextIcon />
              </Pagination.Next>
            </Pagination.Item>
          </Pagination.Content>
        </Pagination>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Overlays (batch 4)</h2>
          <p class="text-sm text-muted">
            AlertDialog、Drawer、Modal、Popover、Sheet、Toast、Tooltip。根节点已挂载
            <code>Toast.Provider</code>。
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <AlertDialog>
            <Button variant="danger">Delete project</Button>
            <AlertDialog.Backdrop>
              <AlertDialog.Container>
                <AlertDialog.Dialog class="sm:max-w-[360px]">
                  <AlertDialog.CloseTrigger />
                  <AlertDialog.Header>
                    <AlertDialog.Icon />
                    <AlertDialog.Heading>Delete project?</AlertDialog.Heading>
                  </AlertDialog.Header>
                  <AlertDialog.Body>
                    <p>This action cannot be undone.</p>
                  </AlertDialog.Body>
                  <AlertDialog.Footer>
                    <Button slot="close" variant="secondary">Cancel</Button>
                    <Button slot="close" variant="danger">Delete</Button>
                  </AlertDialog.Footer>
                </AlertDialog.Dialog>
              </AlertDialog.Container>
            </AlertDialog.Backdrop>
          </AlertDialog>
          <Drawer>
            <Button variant="secondary">Open Drawer</Button>
            <Drawer.Backdrop>
              <Drawer.Content>
                <Drawer.Dialog>
                  <Drawer.Handle />
                  <Drawer.CloseTrigger />
                  <Drawer.Header>
                    <Drawer.Heading>Drawer title</Drawer.Heading>
                  </Drawer.Header>
                  <Drawer.Body>
                    <p>Slide-out panel for supplementary content.</p>
                  </Drawer.Body>
                  <Drawer.Footer>
                    <Button slot="close" variant="secondary">Cancel</Button>
                    <Button slot="close">Save</Button>
                  </Drawer.Footer>
                </Drawer.Dialog>
              </Drawer.Content>
            </Drawer.Backdrop>
          </Drawer>
          <Modal>
            <Button variant="secondary">Open Modal</Button>
            <Modal.Backdrop>
              <Modal.Container>
                <Modal.Dialog class="sm:max-w-[360px]">
                  <Modal.CloseTrigger />
                  <Modal.Header>
                    <Modal.Heading>Welcome to Hero UI Vue</Modal.Heading>
                  </Modal.Header>
                  <Modal.Body>
                    <p>A Vue port of official Hero UI components.</p>
                  </Modal.Body>
                  <Modal.Footer>
                    <Button class="w-full" slot="close">Continue</Button>
                  </Modal.Footer>
                </Modal.Dialog>
              </Modal.Container>
            </Modal.Backdrop>
          </Modal>
          <Popover>
            <Button>Open Popover</Button>
            <Popover.Content class="max-w-64">
              <Popover.Dialog>
                <Popover.Heading>Popover Title</Popover.Heading>
                <p class="mt-2 text-sm text-muted">Any content can go here.</p>
              </Popover.Dialog>
            </Popover.Content>
          </Popover>
          <Sheet>
            <Sheet.Trigger>
              <Button variant="secondary">Open sheet</Button>
            </Sheet.Trigger>
            <Sheet.Backdrop>
              <Sheet.Content>
                <Sheet.Dialog>
                  <Sheet.Handle />
                  <Sheet.CloseTrigger />
                  <Sheet.Header>
                    <Sheet.Heading>Details</Sheet.Heading>
                  </Sheet.Header>
                  <Sheet.Body>Sheet content</Sheet.Body>
                  <Sheet.Footer>
                    <Sheet.Close>
                      <Button>Done</Button>
                    </Sheet.Close>
                  </Sheet.Footer>
                </Sheet.Dialog>
              </Sheet.Content>
            </Sheet.Backdrop>
          </Sheet>
          <Button size="sm" variant="secondary" @press="toast('Saved')">Show toast</Button>
          <Tooltip :delay="0">
            <Button variant="secondary">Hover me</Button>
            <Tooltip.Content>
              <p>This is a tooltip</p>
            </Tooltip.Content>
          </Tooltip>
        </div>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Collections (batch 5)</h2>
          <p class="text-sm text-muted">
            ListBox、TagGroup、Select、ComboBox、Autocomplete、Dropdown。Dropdown 需要显式
            <code>Dropdown.Trigger</code>。
          </p>
        </div>
        <div class="flex flex-col gap-6">
          <ListBox aria-label="Users" class="max-w-xs">
            <ListBox.Item id="bob" text-value="Bob">
              <Label>Bob</Label>
              <Description>bob@example.com</Description>
              <ListBox.ItemIndicator />
            </ListBox.Item>
            <ListBox.Item id="ana" text-value="Ana">
              <Label>Ana</Label>
              <Description>ana@example.com</Description>
              <ListBox.ItemIndicator />
            </ListBox.Item>
          </ListBox>
          <TagGroup>
            <Label>Categories</Label>
            <TagGroup.List>
              <Tag id="news">News</Tag>
              <Tag id="travel">Travel</Tag>
              <Tag id="food">Food</Tag>
            </TagGroup.List>
          </TagGroup>
          <div class="flex flex-wrap items-end gap-4">
            <Select class="w-56">
              <Label>Animal</Label>
              <Select.Trigger>
                <Select.Value />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Popover>
                <ListBox>
                  <ListBox.Item id="select-cat">Cat</ListBox.Item>
                  <ListBox.Item id="select-dog">Dog</ListBox.Item>
                  <ListBox.Item id="select-kangaroo">Kangaroo</ListBox.Item>
                </ListBox>
              </Select.Popover>
            </Select>
            <ComboBox class="w-56">
              <Label>Animal</Label>
              <ComboBox.InputGroup>
                <Input placeholder="Select an animal" />
                <ComboBox.Trigger />
              </ComboBox.InputGroup>
              <ComboBox.Popover>
                <ListBox>
                  <ListBox.Item id="combo-cat">Cat</ListBox.Item>
                  <ListBox.Item id="combo-dog">Dog</ListBox.Item>
                  <ListBox.Item id="combo-kangaroo">Kangaroo</ListBox.Item>
                </ListBox>
              </ComboBox.Popover>
            </ComboBox>
            <Autocomplete class="w-56">
              <Label>Animal</Label>
              <Autocomplete.Trigger>
                <Autocomplete.Value />
                <Autocomplete.Indicator />
              </Autocomplete.Trigger>
              <Autocomplete.Popover>
                <Autocomplete.Filter :filter="contains">
                  <SearchField aria-label="Filter">
                    <SearchField.Group>
                      <SearchField.SearchIcon />
                      <SearchField.Input placeholder="Search..." />
                    </SearchField.Group>
                  </SearchField>
                  <ListBox>
                    <ListBox.Item id="auto-cat">Cat<ListBox.ItemIndicator /></ListBox.Item>
                    <ListBox.Item id="auto-dog">Dog<ListBox.ItemIndicator /></ListBox.Item>
                    <ListBox.Item id="auto-kangaroo">Kangaroo<ListBox.ItemIndicator /></ListBox.Item>
                  </ListBox>
                </Autocomplete.Filter>
              </Autocomplete.Popover>
            </Autocomplete>
            <Dropdown>
              <Dropdown.Trigger>
                <Button>Actions</Button>
              </Dropdown.Trigger>
              <Dropdown.Popover>
                <Dropdown.Menu>
                  <Dropdown.Item id="new">New file</Dropdown.Item>
                  <Dropdown.Item id="open">Open</Dropdown.Item>
                  <Dropdown.Item id="delete" variant="danger">Delete</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown.Popover>
            </Dropdown>
          </div>
        </div>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Dates (batch 6)</h2>
          <p class="text-sm text-muted">
            Calendar、RangeCalendar、DateField、TimeField、DatePicker、DateRangePicker。
          </p>
        </div>
        <div class="flex flex-wrap items-start gap-8">
          <Calendar locale="en-US" aria-label="Appointment date">
            <Calendar.Header>
              <Calendar.Heading />
              <Calendar.NavButton slot="previous" />
              <Calendar.NavButton slot="next" />
            </Calendar.Header>
            <Calendar.Grid>
              <Calendar.GridHeader v-slot="{ day }">
                <Calendar.HeaderCell>{{ day }}</Calendar.HeaderCell>
              </Calendar.GridHeader>
              <Calendar.GridBody v-slot="{ date }">
                <Calendar.Cell :date="date" />
              </Calendar.GridBody>
            </Calendar.Grid>
          </Calendar>
          <RangeCalendar locale="en-US" aria-label="Trip dates">
            <RangeCalendar.Header>
              <RangeCalendar.Heading />
              <RangeCalendar.NavButton slot="previous" />
              <RangeCalendar.NavButton slot="next" />
            </RangeCalendar.Header>
            <RangeCalendar.Grid>
              <RangeCalendar.GridHeader v-slot="{ day }">
                <RangeCalendar.HeaderCell>{{ day }}</RangeCalendar.HeaderCell>
              </RangeCalendar.GridHeader>
              <RangeCalendar.GridBody v-slot="{ date }">
                <RangeCalendar.Cell :date="date" />
              </RangeCalendar.GridBody>
            </RangeCalendar.Grid>
          </RangeCalendar>
        </div>
        <div class="flex flex-wrap items-end gap-4">
          <DateField locale="en-US" :should-force-leading-zeros="true">
            <Label>Birth date</Label>
            <DateField.Group>
              <DateField.Input v-slot="{ segment }">
                <DateField.Segment :segment="segment" />
              </DateField.Input>
            </DateField.Group>
          </DateField>
          <TimeField locale="en-US" :hour-cycle="24" :should-force-leading-zeros="true">
            <Label>Meeting time</Label>
            <TimeField.Group>
              <TimeField.Input v-slot="{ segment }">
                <TimeField.Segment :segment="segment" />
              </TimeField.Input>
            </TimeField.Group>
          </TimeField>
          <DatePicker locale="en-US" :should-force-leading-zeros="true">
            <Label>Appointment</Label>
            <DateField.Group>
              <DateField.Input v-slot="{ segment }">
                <DateField.Segment :segment="segment" />
              </DateField.Input>
              <DateField.Suffix>
                <DatePicker.Trigger>
                  <DatePicker.TriggerIndicator />
                </DatePicker.Trigger>
              </DateField.Suffix>
            </DateField.Group>
            <DatePicker.Popover>
              <Calendar locale="en-US" aria-label="Choose date">
                <Calendar.Header>
                  <Calendar.Heading />
                  <Calendar.NavButton slot="previous" />
                  <Calendar.NavButton slot="next" />
                </Calendar.Header>
                <Calendar.Grid>
                  <Calendar.GridHeader v-slot="{ day }">
                    <Calendar.HeaderCell>{{ day }}</Calendar.HeaderCell>
                  </Calendar.GridHeader>
                  <Calendar.GridBody v-slot="{ date }">
                    <Calendar.Cell :date="date" />
                  </Calendar.GridBody>
                </Calendar.Grid>
              </Calendar>
            </DatePicker.Popover>
          </DatePicker>
          <DateRangePicker locale="en-US" :should-force-leading-zeros="true">
            <Label>Trip dates</Label>
            <DateField.Group>
              <DateField.InputContainer>
                <DateField.Input v-slot="{ segment }" :slot="'start'">
                  <DateField.Segment :segment="segment" />
                </DateField.Input>
                <DateRangePicker.RangeSeparator />
                <DateField.Input v-slot="{ segment }" :slot="'end'">
                  <DateField.Segment :segment="segment" />
                </DateField.Input>
              </DateField.InputContainer>
              <DateField.Suffix>
                <DateRangePicker.Trigger>
                  <DateRangePicker.TriggerIndicator />
                </DateRangePicker.Trigger>
              </DateField.Suffix>
            </DateField.Group>
            <DateRangePicker.Popover>
              <RangeCalendar locale="en-US" aria-label="Choose trip dates">
                <RangeCalendar.Header>
                  <RangeCalendar.Heading />
                  <RangeCalendar.NavButton slot="previous" />
                  <RangeCalendar.NavButton slot="next" />
                </RangeCalendar.Header>
                <RangeCalendar.Grid>
                  <RangeCalendar.GridHeader v-slot="{ day }">
                    <RangeCalendar.HeaderCell>{{ day }}</RangeCalendar.HeaderCell>
                  </RangeCalendar.GridHeader>
                  <RangeCalendar.GridBody v-slot="{ date }">
                    <RangeCalendar.Cell :date="date" />
                  </RangeCalendar.GridBody>
                </RangeCalendar.Grid>
              </RangeCalendar>
            </DateRangePicker.Popover>
          </DateRangePicker>
        </div>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Colors (batch 7)</h2>
          <p class="text-sm text-muted">
            ColorSwatch、ColorSwatchPicker、ColorArea、ColorSlider、ColorField、ColorPicker。
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <ColorSwatch color-name="Blue" color="#0485F7" />
          <ColorSwatch color-name="Red" color="#EF4444" />
          <ColorSwatch color-name="Green" color="#10B981" />
        </div>
        <ColorSwatchPicker>
          <ColorSwatchPicker.Item v-for="c in ['#F43F5E', '#8B5CF6', '#3B82F6', '#10B981']" :key="c" :color="c">
            <ColorSwatchPicker.Swatch />
            <ColorSwatchPicker.Indicator />
          </ColorSwatchPicker.Item>
        </ColorSwatchPicker>
        <div class="flex flex-wrap items-start gap-6">
          <ColorArea default-value="rgb(116, 52, 255)">
            <ColorArea.Thumb />
          </ColorArea>
          <ColorSlider channel="hue" default-value="hsl(0, 100%, 50%)" class="w-full max-w-xs">
            <Label>Hue</Label>
            <ColorSlider.Output />
            <ColorSlider.Track>
              <ColorSlider.Thumb />
            </ColorSlider.Track>
          </ColorSlider>
        </div>
        <div class="flex flex-wrap items-end gap-4">
          <ColorField class="w-[280px]" name="color" v-model="colorValue">
            <Label>Color</Label>
            <ColorField.Group>
              <ColorField.Prefix>
                <ColorSwatch :color="colorValue ?? undefined" size="xs" />
              </ColorField.Prefix>
              <ColorField.Input />
            </ColorField.Group>
          </ColorField>
          <ColorPicker default-value="#0485F7">
            <ColorPicker.Trigger>
              <ColorSwatch size="lg" />
              <Label>Pick a color</Label>
            </ColorPicker.Trigger>
            <ColorPicker.Popover>
              <ColorArea
                aria-label="Color area"
                class="max-w-full"
                color-space="hsb"
                x-channel="saturation"
                y-channel="brightness"
              >
                <ColorArea.Thumb />
              </ColorArea>
              <ColorSlider channel="hue" class="gap-1 px-1" color-space="hsb">
                <Label>Hue</Label>
                <ColorSlider.Output class="text-muted" />
                <ColorSlider.Track>
                  <ColorSlider.Thumb />
                </ColorSlider.Track>
              </ColorSlider>
            </ColorPicker.Popover>
          </ColorPicker>
        </div>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Feedback &amp; Toolbar (batch 8)</h2>
          <p class="text-sm text-muted">Meter、ProgressBar、ProgressCircle、Toolbar。</p>
        </div>
        <Meter :value="60" class="w-full max-w-md">
          <Label>Storage</Label>
          <Meter.Output />
          <Meter.Track>
            <Meter.Fill />
          </Meter.Track>
        </Meter>
        <ProgressBar :value="60" class="w-full max-w-md">
          <Label>Loading</Label>
          <ProgressBar.Output />
          <ProgressBar.Track>
            <ProgressBar.Fill />
          </ProgressBar.Track>
        </ProgressBar>
        <ProgressCircle aria-label="Loading" :value="60">
          <ProgressCircle.Track>
            <ProgressCircle.TrackCircle />
            <ProgressCircle.FillCircle />
          </ProgressCircle.Track>
        </ProgressCircle>
        <Toolbar aria-label="Text formatting">
          <ToggleButtonGroup aria-label="Text style" selection-mode="multiple">
            <ToggleButton id="pg-toolbar-bold" is-icon-only aria-label="Bold">B</ToggleButton>
            <ToggleButton id="pg-toolbar-italic" is-icon-only aria-label="Italic">
              <ToggleButtonGroup.Separator />
              I
            </ToggleButton>
            <ToggleButton id="pg-toolbar-underline" is-icon-only aria-label="Underline">
              <ToggleButtonGroup.Separator />
              U
            </ToggleButton>
          </ToggleButtonGroup>
          <Separator />
          <ButtonGroup>
            <Button is-icon-only aria-label="Copy" variant="secondary">Copy</Button>
            <ButtonGroup.Separator />
            <Button is-icon-only aria-label="Cut" variant="secondary">Cut</Button>
          </ButtonGroup>
        </Toolbar>
      </section>

      <section class="space-y-4">
        <div>
          <h2 class="text-base font-semibold">Table (batch 9)</h2>
          <p class="text-sm text-muted">
            同时演示行选择（<code>v-model:selected-keys</code> +
            <code>Checkbox slot="selection"</code>）和排序（<code>v-model:sort-descriptor</code>）。
          </p>
        </div>
        <Table>
          <Table.ScrollContainer>
            <Table.Content
              aria-label="Team"
              selection-mode="multiple"
              v-model:selected-keys="tableSelectedKeys"
              v-model:sort-descriptor="tableSort"
            >
              <Table.Header>
                <Table.Column id="select">
                  <Checkbox slot="selection">
                    <Checkbox.Content>
                      <Checkbox.Control>
                        <Checkbox.Indicator />
                      </Checkbox.Control>
                    </Checkbox.Content>
                  </Checkbox>
                </Table.Column>
                <Table.Column id="name" is-row-header allows-sorting>
                  <template #default="{ sortDirection }">
                    <Table.SortableColumnHeader :sort-direction="sortDirection">Name</Table.SortableColumnHeader>
                  </template>
                </Table.Column>
                <Table.Column id="role" allows-sorting>
                  <template #default="{ sortDirection }">
                    <Table.SortableColumnHeader :sort-direction="sortDirection">Role</Table.SortableColumnHeader>
                  </template>
                </Table.Column>
              </Table.Header>
              <Table.Body :items="sortedTablePeople">
                <template #default="person">
                  <Table.Row :id="person.id" :text-value="person.name">
                    <Table.Cell>
                      <Checkbox slot="selection">
                        <Checkbox.Content>
                          <Checkbox.Control>
                            <Checkbox.Indicator />
                          </Checkbox.Control>
                        </Checkbox.Content>
                      </Checkbox>
                    </Table.Cell>
                    <Table.Cell>{{ person.name }}</Table.Cell>
                    <Table.Cell>{{ person.role }}</Table.Cell>
                  </Table.Row>
                </template>
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
        <p class="text-sm text-muted">
          已选：{{ tableSelectedKeys === "all" ? "all" : [...tableSelectedKeys].join(", ") || "无" }}
        </p>
      </section>

</main>
  </div>
</template>
