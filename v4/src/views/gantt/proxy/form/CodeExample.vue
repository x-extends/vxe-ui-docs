<template>
  <div>
    <CodeLight path="gantt/proxy/form/Demo1">
      <template #tip>
        <!--集成表单查询-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttProxyForm')">
          <div>只需要通过 <ApiLink name="gantt" prop="form-config" />.items 配置表单项并通过 <ApiLink name="gantt" prop="proxy-config" />.form 启用表单数据代理，就可以非常简单的渲染一个查询表单。</div>
          <div>如果需要默认值，还可以通过 <ApiLink name="form-item" prop="item-render" />.<ApiLink name="form-item" prop="defaultValue" /> 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/proxy/form/Demo2">
      <template #tip>
        <!--集成表单查询-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttProxyFormD21')">
          <div>通过设置 <ApiLink name="form-item" prop="item-render" />.<ApiLink name="form-item" prop="changeToSubmit" /> 是否在 change 时自动提交,该参数对于下拉选项类型的控件就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/proxy/form/Demo3">
      <template #tip>
        <!--集成表单查询-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttProxyFormD31')">
          <div>默认情况下，提交表单是 reload 默认会重置表格条件，如果希望只查询，不清除表格条件，可以通过 <ApiLink name="gantt" prop="proxy-config" />.<ApiLink name="gantt" prop="formOptions" />.<ApiLink name="gantt" prop="submitMode" /> 修改为 query</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="gantt/proxy/form/Demo4">
      <template #tip>
        <!--集成表单查询-->
        <vxe-tip status="primary" :title="$t('app.compTips.ganttProxyFormD41')">
          <div>默认情况下，重置表单会同时重置表单和表格条件，如果希望只重置表单，不清除表格条件，可以通过 <ApiLink name="gantt" prop="proxy-config" />.<ApiLink name="gantt" prop="formOptions" />.<ApiLink name="gantt" prop="resetMode" /> 修改为 reset_form</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
