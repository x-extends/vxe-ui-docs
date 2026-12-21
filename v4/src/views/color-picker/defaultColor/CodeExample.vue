<template>
  <div>
    <CodeLight path="color-picker/defaultColor/Demo1">
      <template #tip>
        <!--默认面板颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.colorPickerDefaultColor')">
          <div>当绑定值为空时，可以通过 <ApiLink name="color-picker" prop="default-color" /> 设置面板的颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
