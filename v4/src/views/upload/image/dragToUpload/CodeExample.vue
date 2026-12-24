<template>
  <div>
    <CodeLight path="upload/image/dragToUpload/Demo1">
      <template #tip>
        <!--拖拽上传-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageDragToUpload')">
          <div>通过参数 <ApiLink name="upload" prop="drag-to-upload" /> 开启拖拽上传功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
