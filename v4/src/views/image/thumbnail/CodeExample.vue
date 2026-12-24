<template>
  <div>
    <CodeLight path="image/thumbnail/Demo1">
      <template #tip>
        <!--预览链接-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageThumbnail')">
          <div>当加载高清图片时，会比较慢，这时预览不需要加载大图，只需要加载轻量级的小图预览，可以通过 <ApiLink name="image" prop="get-thumbnail-url-method" /> 来设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
