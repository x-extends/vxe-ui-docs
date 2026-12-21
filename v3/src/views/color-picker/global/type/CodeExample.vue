<template>
  <div>
    <CodeLight path="color-picker/global/type/Demo1">
      <template #tip>
        <!--类型转换-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadGlobalColorType')">
          <div>调用 VxeUI.color.toHexString(color) 方法将颜色值转为 HEX 字符串</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="color-picker/global/type/Demo2">
      <template #tip>
        <!--RGB 字符串-->
        <vxe-tip status="primary" :title="$t('app.compTips.colorPickerGlobalTypeD21')">
          <div>调用 VxeUI.color.toRgbString(color) 方法将颜色值转为 RGB 字符串</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
