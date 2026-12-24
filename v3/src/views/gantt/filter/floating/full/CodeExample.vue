<template>
  <div>
    <CodeLight path="gantt/filter/floating/full/Demo1" preview-path="/resource/docsImg/table_filter_floating_full.gif">
      <template #tip>
        <!--完整筛选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterFloatingFull')">
          <div>通过 <ApiLink name="gantt" prop="floating-filter-config" />.<ApiLink name="gantt" prop="enabled" /> 来启用浮动筛选,再对指定列设置 <ApiLink name="gantt" prop="floating-filters" /> 来开启筛选渲染</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
