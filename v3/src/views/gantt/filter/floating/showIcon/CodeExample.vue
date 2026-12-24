<template>
  <div>
    <CodeLight path="gantt/filter/floating/showIcon/Demo1">
      <template #tip>
        <!--显示图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterFloatingShowIcon')">
          <div>通过 <ApiLink name="gantt" prop="filter-config" />.<ApiLink name="gantt" prop="showIcon" /> 来设置是否显示筛选图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
