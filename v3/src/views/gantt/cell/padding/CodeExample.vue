<template>
  <div>
    <CodeLight path="gantt/cell/padding/Demo1">
      <template #tip>
        <!--设置单元格边距-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCellPadding')">
          <div>可以通过 <ApiLink name="gantt" prop="cell-config" />.<ApiLink name="gantt" prop="padding" /> 显示单元格边距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/cell/padding/Demo2">
      <template #tip>
        <!--表头单元格边距-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttCellPaddingD21')">
          <div>可以通过 <ApiLink name="gantt" prop="header-cell-config" />.<ApiLink name="gantt" prop="padding" /> 显示表头单元格边距</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/cell/padding/Demo3">
      <template #tip>
        <!--表尾单元格边距-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttCellPaddingD31')">
          <div>可以通过 <ApiLink name="gantt" prop="footer-cell-config" />.<ApiLink name="gantt" prop="padding" /> 显示表尾单元格的边距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
