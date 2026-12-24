<template>
  <div>
    <CodeLight path="icon-picker/base/title/Demo1">
      <template #tip>
        <!--显示图标标题-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconPickerBaseTitle')">
          <div>显示图标标题</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="icon-picker/base/title/Demo2">
      <template #tip>
        <!--自定义图标配置-->
        <vxe-tip status="primary" :title="$t('app.compTips.iconPickerBaseTitleD21')">
          <div>通过自定义图标配置实现个性化展示，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
