<template>
  <div>
    <CodeLight path="gantt/tree/currentRow/Demo1">
      <template #tip>
        <!--高亮行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeCurrentRow')">
          <div>使用 <ApiLink name="gantt" prop="row-config" />.<ApiLink name="gantt" prop="isCurrent" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/currentRow/Demo2">
      <template #tip>
        <!--是否允许被选择-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeCurrentRowD21')">
          <div>通过设置 <ApiLink name="gantt" prop="current-row-config" />.<ApiLink name="gantt" prop="beforeSelectMethod" /> 来控制是否允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
