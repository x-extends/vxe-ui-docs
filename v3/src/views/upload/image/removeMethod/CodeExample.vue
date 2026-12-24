<template>
  <div>
    <CodeLight path="upload/image/removeMethod/Demo1">
      <template #tip>
        <!--删除图片-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageRemoveMethod')">
          <div>当图片上传到服务器时，在前端点击删除除了本地删除之外，服务端也需要一起删除，这时候可以用 <ApiLink name="upload" prop="remove-method" /> 自定义删除方法来处理</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
