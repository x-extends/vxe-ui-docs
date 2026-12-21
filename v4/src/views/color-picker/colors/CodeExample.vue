<template>
  <div>
    <CodeLight path="color-picker/colors/Demo1">
      <template #tip>
        <!--自定义快捷颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.colorPickerColors')">
          <div>通过 <ApiLink name="color-picker" prop="colors" /> 设置自定义快捷颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="color-picker/colors/Demo2">
      <template #tip>
        <!--颜色列表-->
        <vxe-tip status="primary" :title="$t('app.compTips.colorPickerColorsD21')">
          <div>也可以使用 rgb 类型颜色列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
