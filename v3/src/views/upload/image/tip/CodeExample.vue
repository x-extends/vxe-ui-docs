<template>
  <div>
    <CodeLight path="upload/image/tip/Demo1">
      <template #tip>
        <!--提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageTip')">
          <div>通过自定义插槽实现提示语，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="upload/image/tip/Demo2">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.uploadImageTipD21')">
          <div>通过自定义插槽实现内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
