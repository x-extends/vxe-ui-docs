<template>
  <div>
    <CodeLight path="gantt/tree/currentColumn/Demo1">
      <template #tip>
        <!--高亮列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTreeCurrentColumn')">
          <div>通过设置 <ApiLink name="gantt" prop="column-config" />.<ApiLink name="gantt" prop="isCurrent" /> 参数</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/tree/currentColumn/Demo2">
      <template #tip>
        <!--是否允许被选择-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTreeCurrentColumnD21')">
          <div>通过设置 <ApiLink name="gantt" prop="current-column-config" />.<ApiLink name="gantt" prop="beforeSelectMethod" /> 来控制是否允许被选择</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
