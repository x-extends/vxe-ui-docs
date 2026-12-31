<template>
  <div>
    <CodeLight path="icon-picker/base/empty/Demo1">
      <template #tip>
        <!--空状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconPickerBaseEmpty')">
          <div>通过 <ApiLink name="icon-picker" prop="empty-text" /> 设置空图标时显示的文字，或通过 <code>#empty</code> 插槽自定义空数据模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
