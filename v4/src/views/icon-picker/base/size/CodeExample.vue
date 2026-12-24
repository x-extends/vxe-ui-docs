<template>
  <div>
    <CodeLight path="icon-picker/base/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconPickerBaseSize')">
          <div>通过 <ApiLink name="icon-picker" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
