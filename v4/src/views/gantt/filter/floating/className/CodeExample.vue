<template>
  <div>
    <CodeLight path="gantt/filter/floating/className/Demo1">
      <template #tip>
        <!--自定义样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterFloatingClassName')">
          <div>通过 <ApiLink name="gantt" prop="floating-filter-config" />.<ApiLink name="gantt" prop="cellClassName" /> 来给筛选控件添加 class 修改样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
