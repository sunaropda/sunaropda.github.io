<script lang="ts" setup>
  import { computed, useId } from 'vue'

  import UiTab from './UiTab.vue'
  import UiTabList from './UiTabList.vue'
  import UiTabPanel from './UiTabPanel.vue'

  import type { Orientation } from './UiTabList.vue'

  type TabItem = {
    id: string
    tabLabel: string
    disabled?: boolean
  }

  const props = withDefaults(
    defineProps<{
      tabs: TabItem[]
      tabListLabel: string
      orientation?: Orientation
    }>(),
    {
      orientation: 'horizontal',
    }
  )

  const selectedId = defineModel<string>({ required: true })
  const autoId = useId()
  const getTabId = (id: string) => `${autoId}-tab-${id}`
  const getPanelId = (id: string) => `${autoId}-panel-${id}`

  /* --- 키보드 조작 (방향키) --- */
  const enabledTabs = computed(() => props.tabs.filter((tab) => !tab.disabled))

  // Tab 키로 들어갈 탭: 선택된 탭, 없으면 첫 번째 활성 탭
  const focusableId = computed(() => {
    const selectedTab = enabledTabs.value.find((tab) => tab.id === selectedId.value)
    return (selectedTab ?? enabledTabs.value[0])?.id
  })

  const handleKeydown = (event: KeyboardEvent) => {
    // Alt+← (뒤로 가기) 같은 단축키는 건드리지 않음
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

    const items = enabledTabs.value
    const currentIndex = items.findIndex((tab) => tab.id === focusableId.value)

    const isVertical = props.orientation === 'vertical'
    const nextKey = isVertical ? 'ArrowDown' : 'ArrowRight'
    const prevKey = isVertical ? 'ArrowUp' : 'ArrowLeft'
    let nextIndex: number

    switch (event.key) {
      case nextKey:
        nextIndex = (currentIndex + 1) % items.length
        break
      case prevKey:
        nextIndex = (currentIndex - 1 + items.length) % items.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = items.length - 1
        break
      default:
        return
    }

    const nextTab = items[nextIndex]
    if (!nextTab) return

    event.preventDefault()
    selectedId.value = nextTab.id
    document.getElementById(getTabId(nextTab.id))?.focus()

    /*
    - enabledTabs: 비활성 탭을 미리 빼 두므로 방향키가 자동으로 건너뜁니다.
    - focusableId: selectedId가 없는 id이거나 비활성 탭이면 모든 탭이 -1이 되어 키보드로 들어갈 수 없습니다. 이때 첫 번째 활성 탭을 대신 씁니다.
    - nextKey / prevKey: 가로 탭은 →/←, 세로 탭은 ↓/↑로 이동합니다.
    - % items.length: 마지막 탭에서 다음 키를 누르면 처음으로 돌아갑니다. 이전 키에서 items.length를 더하는 것은 음수를 막기 위해서입니다.
    - preventDefault(): ↑/↓, Home/End 등을 누를 때 페이지가 스크롤되는 것을 막습니다. 처리하는 키에서만 호출해야 Tab, Enter가 정상 동작합니다.
    */
  }
</script>

<template>
  <div class="ui-tabs">
    <UiTabList :tab-list-label="tabListLabel" :orientation="orientation" @keydown="handleKeydown">
      <UiTab
        v-for="tab in tabs"
        :key="tab.id"
        :id="getTabId(tab.id)"
        :selected="selectedId === tab.id"
        :panel-id="getPanelId(tab.id)"
        :focusable="focusableId === tab.id"
        :disabled="tab.disabled"
        @select="selectedId = tab.id">
        <slot :name="`tab-${tab.id}`">{{ tab.tabLabel }}</slot>
      </UiTab>
    </UiTabList>

    <div class="panel-wrap">
      <UiTabPanel
        v-for="tab in tabs"
        :key="tab.id"
        :id="getPanelId(tab.id)"
        :tab-id="getTabId(tab.id)"
        :selected="selectedId === tab.id">
        <slot :name="`panel-${tab.id}`" />
      </UiTabPanel>
    </div>
  </div>
</template>

<style lang="scss">
  @use '@/styles/02_components/tabs';
</style>
