<template>
  <div>
    <CodeLight path="upload/image/types/Demo1">
      <template #tip>
        <!--指定文件类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageTypes')">
          <div>自定义图片格式，默认支持 jpg, jpeg, png, gif 图片格式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
