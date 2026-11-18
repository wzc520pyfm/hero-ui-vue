import {
  computed,
  getCurrentInstance,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
} from "vue";

/** Loading phases aligned with React Stately `useAsyncList`. */
export type AsyncListLoadingState =
  | "idle"
  | "loading"
  | "loadingMore"
  | "filtering"
  | "sorting"
  | "reloading"
  | "error";

export type AsyncListLoadOptions<T, C> = {
  items: T[];
  cursor?: C;
  filterText: string;
  signal: AbortSignal;
  loadingState: AsyncListLoadingState;
};

export type AsyncListLoadResult<T, C> = {
  items: T[];
  cursor?: C;
};

export type AsyncListOptions<T, C = string> = {
  /** Fetch a page. `cursor` is set only for `loadMore`. */
  load: (
    options: AsyncListLoadOptions<T, C>,
  ) => AsyncListLoadResult<T, C> | Promise<AsyncListLoadResult<T, C>>;
  initialFilterText?: string;
  getKey?: (item: T) => string | number;
};

/**
 * Vue port of the `useAsyncList` subset Hero UI docs use
 * (`@react-stately/data`): first page, cursor pagination, and filter reloads.
 * A newer `setFilterText` aborts the in-flight request.
 */
export function useAsyncList<T, C = string>(options: AsyncListOptions<T, C>) {
  const items = ref<T[]>([]) as { value: T[] };
  const cursor = ref<C | undefined>(undefined);
  const filterText = ref(options.initialFilterText ?? "");
  const loadingState = ref<AsyncListLoadingState>("idle");
  const error = ref<Error | undefined>(undefined);
  let controller: AbortController | null = null;
  let request = 0;

  const isLoading = computed(
    () =>
      loadingState.value === "loading" ||
      loadingState.value === "loadingMore" ||
      loadingState.value === "filtering" ||
      loadingState.value === "sorting" ||
      loadingState.value === "reloading",
  );

  async function run(mode: "reload" | "append" | "filter") {
    controller?.abort();
    const next = new AbortController();
    controller = next;
    const id = ++request;
    loadingState.value =
      mode === "append"
        ? "loadingMore"
        : mode === "filter"
          ? "filtering"
          : items.value.length
            ? "reloading"
            : "loading";
    try {
      const result = await options.load({
        items: items.value.slice(),
        cursor: mode === "append" ? (cursor.value as C | undefined) : undefined,
        filterText: filterText.value,
        signal: next.signal,
        loadingState: loadingState.value,
      });
      if (id !== request || next.signal.aborted) return;
      items.value = mode === "append" ? [...items.value, ...result.items] : result.items;
      cursor.value = result.cursor as C | undefined;
      loadingState.value = "idle";
      error.value = undefined;
    } catch (reason) {
      if (id !== request || next.signal.aborted) return;
      error.value = reason instanceof Error ? reason : new Error(String(reason));
      loadingState.value = "error";
    }
  }

  function loadMore() {
    if (isLoading.value || cursor.value == null) return;
    void run("append");
  }

  function setFilterText(value: string) {
    filterText.value = value;
    void run("filter");
  }

  function reload() {
    void run("reload");
  }

  if (getCurrentInstance()) {
    onMounted(() => {
      void run("reload");
    });
    onBeforeUnmount(() => controller?.abort());
  }

  return reactive({
    items,
    filterText,
    loadingState,
    error,
    isLoading,
    loadMore,
    setFilterText,
    reload,
  });
}
