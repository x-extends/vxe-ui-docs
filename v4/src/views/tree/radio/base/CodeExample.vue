<template>
  <div>
    <CodeLight path="tree/radio/base/Demo1">
      <template #tip>
        <!--单选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeRadioBase')">
          <div>通过 <ApiLink name="tree" prop="show-radio" /> 开启单选框，通过 <ApiLink name="tree" prop="key-field" /> 指定主键字段名，选中的节点主键通过 <ApiLink name="tree" prop="check-node-key" /> 双向绑定</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
