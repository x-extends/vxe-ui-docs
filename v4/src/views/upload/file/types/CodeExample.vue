<template>
  <div>
    <CodeLight path="upload/file/types/Demo1">
      <template #tip>
        <!--指定文件类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadFileTypes')">
          <div>通过自定义插槽实现文件格式，可按需替换默认渲染内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
