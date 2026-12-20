<template>
  <div>
    <CodeLight path="list/checkbox/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="多选">
          <div>开启 <ApiLink name="list" prop="show-checkbox" /> 显示复选框，通过 <ApiLink name="list" prop="check-row-keys" /> 绑定选中的行主键，示例中初始选中了主键为 10007 的行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
