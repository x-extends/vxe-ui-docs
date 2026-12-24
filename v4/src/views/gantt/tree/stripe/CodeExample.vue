<template>
  <div>
    <CodeLight path="gantt/tree/stripe/Demo1">
      <template #tip>
        <!--斑马线样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeStripe')">
          <div>斑马线样式，通过设置 <ApiLink name="gantt" prop="stripe" /> 参数</div>
        </vxe-tip>
        <!--斑马线样式注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttTreeStripeD12')">
          <div>需要注意斑马线样式仅支持 <ApiLink name="gantt" prop="tree-config" />.<ApiLink name="gantt" prop="transform" /> 平级结构</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/stripe/Demo2">
      <template #tip>
        <!--斑马线样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeStripeD21')">
          <div>使用 <ApiLink name="gantt" prop="row-config" />.<ApiLink name="gantt" prop="isHover" /> 属性启用 hover 行高亮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
