<template>
  <div>
    <CodeLight path="gantt/template/default/Demo1">
      <template #tip>
        <!--自定义单元格模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttTemplateDefault')">
          <div>单元格模板，使用插槽 <ApiLink name="column" prop="default" /> 来自定义模板</div>
        </vxe-tip>
        <!--自定义单元格模板-->
        <vxe-tip status="success" :title="$t('app.compTips.ganttTemplateDefaultD12')">
          <div>渲染性能：提前转换好数据给data=[{...}]（最优） > <ApiLink name="column" prop="formatter" />格式化，field值发生变化时调用（优） > <ApiLink name="column" prop="slots" />自定义插槽模板，实时响应调用（差）</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/template/default/Demo2">
      <template #tip>
        <!--自定义单元格模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttTemplateDefaultD21')">
          <div>使用 JSX <ApiLink name="column" prop="default" /> 来自定义模板<br></div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
