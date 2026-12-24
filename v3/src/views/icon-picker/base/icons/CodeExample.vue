<template>
  <div>
    <CodeLight path="icon-picker/base/icons/Demo1">
      <template #tip>
        <!--内置图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconPickerBaseIcons')">
          <div>支持内置图标</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="icon-picker/base/icons/Demo2">
      <template #tip>
        <!--自定义图标配置-->
        <vxe-tip status="primary" :title="$t('app.compTips.iconPickerBaseIconsD21')">
          <div>通过自定义图标配置实现个性化展示，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
