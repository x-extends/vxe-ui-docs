<template>
  <div>
    <CodeLight path="gantt/validate/template/edit/Demo1">
      <template #tip>
        <!--自定义编辑模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttValidateTemplateEdit')">
          <div>通过插槽自定义编辑态的模板内容</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.ganttValidateTemplateEditD12')">
          <div>使用自定义渲染需要配合 <ApiLink name="gantt" prop="updateStatus" /> 方法使用，在对应单元格的值发生改变时调用更新校验状态。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
