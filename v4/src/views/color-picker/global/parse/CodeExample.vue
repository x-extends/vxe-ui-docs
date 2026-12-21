<template>
  <div>
    <CodeLight path="color-picker/global/parse/Demo1">
      <template #tip>
        <!--解析格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadGlobalColorParse')">
          <div>调用 VxeUI.color.parseColor(color) 方法解析当前颜色格式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="color-picker/global/parse/Demo2">
      <template #tip>
        <!--HEX 格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.colorPickerGlobalParseD21')">
          <div>调用 VxeUI.color.toHex(color) 方法将值解析为 HEX 格式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="color-picker/global/parse/Demo3">
      <template #tip>
        <!--RGB 格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.colorPickerGlobalParseD31')">
          <div>调用 VxeUI.color.toRgb(color) 方法将值解析为 RGB 格式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="color-picker/global/parse/Demo4">
      <template #tip>
        <!--HSL 格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.colorPickerGlobalParseD41')">
          <div>调用 VxeUI.color.toHsl(color) 方法将值解析为 HSL 格式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="color-picker/global/parse/Demo5">
      <template #tip>
        <!--HSV 格式-->
        <vxe-tip status="primary" :title="$t('app.compTips.colorPickerGlobalParseD51')">
          <div>调用 VxeUI.color.toHsv(color) 方法将值解析为 HSV 格式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
