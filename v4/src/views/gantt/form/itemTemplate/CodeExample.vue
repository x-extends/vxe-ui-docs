<template>
  <div>
    <CodeLight path="gantt/form/itemTemplate/Demo1">
      <template #tip>
        <!--自定义项插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.ganttFormItemTemplate')">
          <div>通过 <ApiLink name="gantt" prop="form-config" /> 中配置项的 <code>slots.default</code> 自定义表单组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
