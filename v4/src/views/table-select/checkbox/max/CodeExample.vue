<template>
  <div>
    <CodeLight path="table-select/checkbox/max/Demo1">
      <template #tip>
        <!--最大可选数量-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSelectCheckboxMax')">
          <div>通过 <ApiLink name="table-select" prop="max" /> 限制最大可选数量，支持逐项勾选及全选，超出时提示并保留前 max 项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
