<template>
  <div>
    <CodeLight path="gantt/tree/product1/Demo1">
      <template #tip>
        <!--实现产品列表带明细-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeProduct1')">
          <div>通过子任务方式实现产品列表带子产品明细表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
