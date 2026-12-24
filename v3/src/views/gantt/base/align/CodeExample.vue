<template>
  <div>
    <CodeLight path="gantt/base/align/Demo1">
      <template #tip>
        <!--对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseAlign')">
          <div>通过 <ApiLink name="column" prop="align" /> 设置指定列的对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/align/Demo2">
      <template #tip>
        <!--整体对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseAlignD21')">
          <div>通过 <ApiLink name="gantt" prop="align" /> 设置表格整体对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/align/Demo3">
      <template #tip>
        <!--表头对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseAlignD31')">
          <div>通过 <ApiLink name="gantt" prop="header-align" /> 设置表头对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/align/Demo4">
      <template #tip>
        <!--表尾对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseAlignD41')">
          <div>通过 <ApiLink name="gantt" prop="footer-align" /> 设置表尾对齐方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
