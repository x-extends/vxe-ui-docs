<template>
  <div>
    <CodeLight path="gantt/base/autoWidth/Demo1">
      <template #tip>
        <!--自适应列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseAutoWidth')">
          <div>当值设置为 <ApiLink name="gantt" prop="width" />='auto' | <ApiLink name="gantt" prop="min-width" />='auto' 时可以根据内容自适应宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/autoWidth/Demo2">
      <template #tip>
        <!--自适应列宽-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseAutoWidthD21')">
          <div>使用 <ApiLink name="gantt" prop="min-width" />='auto' 方式可以避免宽度不够时不会自动铺满表格</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/autoWidth/Demo3">
      <template #tip>
        <!--自适应列宽-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseAutoWidthD31')">
          <div>对于某些场景，如果希望只对单元格进行自适应列宽，而列头保持自动换行不做设置，可以通过 <ApiLink name="gantt" prop="column-config" />.<ApiLink name="gantt" prop="auto-options" /> 来控制</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
