<template>
  <div>
    <CodeLight path="gantt/cell/height/Demo1">
      <template #tip>
        <!--设置行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttCellHeight')">
          <div>可以通过 <ApiLink name="gantt" prop="cell-config" />.<ApiLink name="gantt" prop="height" /> 设置所有单元格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/cell/height/Demo2">
      <template #tip>
        <!--表头单元格高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttCellHeightD21')">
          <div>可以通过 <ApiLink name="gantt" prop="header-cell-config" />.<ApiLink name="gantt" prop="height" /> 设置所有表头单元格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/cell/height/Demo3">
      <template #tip>
        <!--表尾单元格高度-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttCellHeightD31')">
          <div>可以通过 <ApiLink name="gantt" prop="footer-cell-config" />.<ApiLink name="gantt" prop="height" /> 设置所有表尾单元格高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
