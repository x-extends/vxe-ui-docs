<template>
  <div>
    <CodeLight path="color-picker/showEyeDropper/Demo1" preview-path="/resource/docsImg/color_picker_show_eye_dropper.gif">
      <template #tip>
        <!--显示取色器-->
        <vxe-tip status="primary" :title="$t('app.compMenu.colorPickerShowEyeDropper')">
          <div>通过 <ApiLink name="color-picker" prop="show-eye-dropper" /> 启用取色器功能</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.colorPickerShowEyeDropperD12')">
          <div>需要注意取色器功能仅支持部分浏览器，对于不支持的浏览器该功能将自动关闭</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
