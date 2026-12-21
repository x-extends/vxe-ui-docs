<template>
  <div>
    <CodeLight path="color-picker/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.colorPickerSize')">
          <div>通过 <ApiLink name="color-picker" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
