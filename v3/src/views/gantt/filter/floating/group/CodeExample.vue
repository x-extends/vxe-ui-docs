<template>
  <div>
    <CodeLight path="gantt/filter/floating/group/Demo1">
      <template #tip>
        <!--分组表头-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFilterFloatingGroup')">
          <div>分组表头场景下通过 <ApiLink name="gantt" prop="floating-filter-config" /> 开启浮动筛选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
