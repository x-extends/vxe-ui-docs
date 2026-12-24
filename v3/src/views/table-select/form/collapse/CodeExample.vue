<template>
  <div>
    <CodeLight path="table-select/form/collapse/Demo1">
      <template #tip>
        <!--折叠表单-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectFormCollapse')">
          <div>通过给表单项设置 <ApiLink name="form" prop="folding" /> 属性默认是不显示的，设置 <ApiLink name="form" prop="collapse-node" /> 为折叠按钮的操作项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
