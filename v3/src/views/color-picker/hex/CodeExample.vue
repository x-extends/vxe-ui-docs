<template>
  <div>
    <CodeLight path="color-picker/hex/Demo1">
      <template #tip>
        <!--HEX 类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.colorPickerHex')">
          <div>通过 <ApiLink name="color-picker" prop="type" /> 设置为 HEX 类型</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
