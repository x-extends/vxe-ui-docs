<template>
  <div>
    <CodeLight path="gantt/base/seq/Demo1">
      <template #tip>
        <!--序号-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttBaseSeq')">
          <div>设置 <ApiLink name="gantt" prop="type" />=<ApiLink name="gantt" prop="seq" /> 开启序号列</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.ganttBaseSeqD12')">
          <div>行数据对象索引说明：</div>
          <div>rowIndex：指向 <ApiLink name="gantt" prop="data" /> 中的索引，对应方法 <ApiLink name="gantt" prop="getRowIndex" /></div>
          <div>$rowIndex：指向 Element dom 渲染中的实际行索引，对应方法 <ApiLink name="gantt" prop="getVMRowIndex" /></div>
          <div>_rowIndex：指向当前表格数据的索引，对应方法 <ApiLink name="gantt" prop="getVTRowIndex" /></div>
          <div>列配置对象索引说明：</div>
          <div>columnIndex：指向 <ApiLink name="gantt" prop="columns" /> 中的索引，对应方法 <ApiLink name="gantt" prop="getColumnIndex" /></div>
          <div>$columnIndex：指向 Element dom 渲染中的实际列索引，对应方法 <ApiLink name="gantt" prop="getVMColumnIndex" /></div>
          <div>_columnIndex：指向当前表格列的索引，对应方法 <ApiLink name="gantt" prop="getVTColumnIndex" /></div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/seq/Demo2">
      <template #tip>
        <!--序号-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseSeqD21')">
          <div>使用 <ApiLink name="gantt" prop="seq-config" />.<ApiLink name="gantt" prop="startIndex" /> 自定义起始序号</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/base/seq/Demo3">
      <template #tip>
        <!--序号-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttBaseSeqD31')">
          <div>使用 <ApiLink name="gantt" prop="seq-config" />.<ApiLink name="gantt" prop="seqMethod" /> 自定义方法</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
