<template>
  <div>
    <CodeLight path="gantt/merge/header/Demo1">
      <template #tip>
        <!--表头合并-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttMergeHeader')">
          <div>通过设置 <ApiLink name="gantt" prop="merge-header-cells" />={ row: 第几行开始, col: 第几列开始, rowspan: 合并多少行, colspan: 合并多少列 } 配置合并规则</div>
        </vxe-tip>
        <!--由于临时合并的特性-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttMergeHeaderD12')">
          <div>由于临时合并的特性，可以配置 <ApiLink name="gantt" prop="columns-change" /> 事件，在列更新时重新计算合并规则</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/merge/header/Demo2">
      <template #tip>
        <!--自定义分组合并-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttMergeHeaderD21')">
          <div>自定义分组合并，默认是树形分组列头，可以通过 <ApiLink name="gantt" prop="show-custom-header" /> 转为自定义列头，从而实现灵活的列头合并</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
