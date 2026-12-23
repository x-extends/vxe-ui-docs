<template>
  <div>
    <CodeLight path="list/radio/base/Demo1">
      <template #tip>
        <!--单选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listRadioBase')">
          <div>开启 <ApiLink name="list" prop="show-radio" /> 显示单选框，通过 <ApiLink name="list" prop="check-row-key" /> 绑定选中的行主键，示例中初始选中了主键为 10007 的行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
