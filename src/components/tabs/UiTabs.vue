<script lang="ts" setup>
  import { useId } from 'vue'

  import UiTab from './UiTab.vue'
  import UiTabList from './UiTabList.vue'
  import UiTabPanel from './UiTabPanel.vue'

  type TabItem = {
    id: string
    tabLabel: string
    disabled?: boolean
  }

  defineProps<{
    tabs: TabItem[]
    tabListLabel: string
  }>()

  const selectedId = defineModel<string>({ required: true })
  const autoId = useId()
  const getTabId = (id: string) => `${autoId}-tab-${id}`
  const getPanelId = (id: string) => `${autoId}-panel-${id}`
</script>

<template>
  <div class="ui-tabs-wrap">
    <UiTabList :tab-list-label="tabListLabel">
      <UiTab
        v-for="tab in tabs"
        :key="tab.id"
        :id="getTabId(tab.id)"
        :selected="selectedId === tab.id"
        :panel-id="getPanelId(tab.id)"
        :disabled="tab.disabled"
        @select="selectedId = tab.id">
        <slot :name="`tab-${tab.id}`">{{ tab.tabLabel }}</slot>
      </UiTab>
    </UiTabList>

    <UiTabPanel
      v-for="tab in tabs"
      :key="tab.id"
      :id="getPanelId(tab.id)"
      :tab-id="getTabId(tab.id)"
      :selected="selectedId === tab.id">
      <slot :name="`panel-${tab.id}`" />
    </UiTabPanel>
  </div>
</template>

<style lang="scss">
  @use '@/styles/02_components/tabs';
</style>
