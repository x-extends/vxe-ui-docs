<template>
  <div>
    <CodeLight path="upload/file/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadFileSize')">
          <div>通过 <ApiLink name="upload" prop="size" /> 设置尺寸</div>
        </vxe-tip>
        <!--全局函数对象-->
        <vxe-tip status="success" :title="$t('app.compTips.uploadFileSizeD12')">
          <div>全局函数对象： </div>
          <div>读取本地文件：VxeUI.readFile({}) </div>
          <div>保存文件到本地：VxeUI.saveFile({}) </div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
