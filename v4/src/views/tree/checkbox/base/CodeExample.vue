<template>
  <div>
    <CodeLight path="tree/checkbox/base/Demo1">
      <template #tip>
        <!--多选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeCheckboxBase')">
          <div>通过 <ApiLink name="tree" prop="show-checkbox" /> 开启树节点的复选框功能，通过 <ApiLink name="tree" prop="check-node-keys" /> 双向绑定选中的节点主键</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
