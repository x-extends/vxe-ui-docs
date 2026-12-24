<template>
  <div>
    <CodeLight path="icon-picker/base/customIcon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconPickerBaseCustomIcon')">
          <div>也可以使用任意自定义的 class 图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
