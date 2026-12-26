<script lang="ts" setup>
  import { useId } from 'vue'
  import UiTablist from './UiTablist.vue'
  import UiTabPanel from './UiTabPanel.vue'

  type TabItem = {
    id: string
    tabLabel: string
  }

  defineProps<{
    tabs: TabItem[]
  }>()

  const selectedId = defineModel<string>({ required: true })
  const autoId = useId()
  const getTabId = (id: string) => `${autoId}-tab-${id}`
  const getPanelId = (id: string) => `${autoId}-panel-${id}`
</script>

<template>
  <div class="ui-tabs-wrap">
    <div class="ui-tabs">
      <ul class="tab-list" role="tablist" aria-label="tabs">
        <li v-for="tab in tabs" :key="tab.id" role="presentation">
          <button
            type="button"
            role="tab"
            class="tab-button"
            :id="getTabId(tab.id)"
            :aria-controls="getPanelId(tab.id)"
            :aria-selected="selectedId === tab.id"
            @click="selectedId = tab.id">
            <slot :name="`tab-${tab.id}`">{{ tab.tabLabel }}</slot>
          </button>
        </li>
      </ul>
    </div>

    <div
      class="ui-tabpanel"
      role="tabpanel"
      v-for="tab in tabs"
      :key="tab.id"
      :id="getPanelId(tab.id)"
      :aria-labelledby="getTabId(tab.id)"
      :hidden="selectedId !== tab.id">
      <slot :name="`panel-${tab.id}`" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
  @use '@/styles/02_components/tabs';
</style>
