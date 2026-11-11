<script setup lang="ts">
import { computed, ref } from "vue";
import {
  Button,
  ButtonGroup,
  Card,
  Chip,
  CloseButton,
  Skeleton,
  ToggleButton,
  ToggleButtonGroup,
  Badge,
  Spinner,
  Alert,
  Separator,
  Surface,
  ScrollShadow,
  Link,
  Kbd,
  Typography,
  Avatar,
  AvatarGroup,
  Label,
  Description,
  ErrorMessage,
  Fieldset,
  Form,
  Input,
  TextArea,
  TextField,
  InputGroup,
  SearchField,
  NumberField,
  InputOTP,
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioGroup,
  Switch,
  SwitchGroup,
  Slider,
  type ButtonSlotState,
} from "@hero-ui-vue/vue";

const isDark = ref(false);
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
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle("dark", isDark.value);
}

async function onUploadPress() {
  pending.value = true;
  await new Promise((resolve) => setTimeout(resolve, 1400));
  pending.value = false;
}
</script>

<template>
  <div class="min-h-dvh bg-background text-foreground">
    <header class="border-b border-border">
      <div class="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <div>
          <p class="text-xs font-medium tracking-wide text-muted uppercase">Hero UI Vue MVP</p>
          <h1 class="text-lg font-semibold">Playground</h1>
        </div>
        <Button variant="tertiary" size="sm" @press="toggleTheme">
          {{ isDark ? "浅色" : "深色" }}
        </Button>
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

</main>
  </div>
</template>
