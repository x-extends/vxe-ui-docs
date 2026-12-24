<template>
  <div>
    <CodeLight path="gantt/other/productPlan/Demo1">
      <template #tip>
        <!--商品计划进度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttOtherProductPlan')">
          <div>以商品上市计划为例，展示从需求确认到上架销售的完整排程</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
