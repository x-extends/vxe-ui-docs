<template>
  <div>
    <CodeLight path="gantt/filter/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterIcon')">
          <div>通过 <ApiLink name="gantt" prop="filter-config" />.<ApiLink name="gantt" prop="icon" /> 自定义筛选按钮图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
