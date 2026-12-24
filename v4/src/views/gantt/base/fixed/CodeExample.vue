<template>
  <div>
    <CodeLight path="gantt/base/fixed/Demo1">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseFixed')">
          <div>冻结列，通过设置 <ApiLink name="gantt" prop="fixed" />=left|right 来启用冻结列<br></div>
          <div>当横向内容过多时，将列冻结在左右两侧<br></div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/fixed/Demo2">
      <template #tip>
        <!--冻结分组表头-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseFixedD21')">
          <div>通过给分组内所有列设置 <ApiLink name="gantt" prop="fixed" /> 实现冻结分组表头，冻结分组时需按组整体设置</div>
        </vxe-tip>
        <!--冻结分组时-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttBaseFixedD22')">
          <div>冻结分组时，必须按照每一组进行冻结</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
