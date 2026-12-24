<template>
  <div>
    <CodeLight path="upload/image/directory/Demo1">
      <template #tip>
        <!--文件夹上传-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageDirectory')">
          <div>通过 <ApiLink name="upload" prop="directory" /> 开启文件夹上传，需配合 <ApiLink name="upload" prop="multiple" /> 使用；开启后选择框改为选择文件夹，拖拽文件夹会递归读取内部文件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
