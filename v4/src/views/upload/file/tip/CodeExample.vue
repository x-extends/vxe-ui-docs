<template>
  <div>
    <CodeLight path="upload/file/tip/Demo1">
      <template #tip>
        <!--提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadFileTip')">
          <div>通过自定义插槽实现提示语，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="upload/file/tip/Demo2">
      <template #tip>
        <!--自定义插槽模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.uploadFileTipD21')">
          <div>通过自定义插槽实现内容，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
