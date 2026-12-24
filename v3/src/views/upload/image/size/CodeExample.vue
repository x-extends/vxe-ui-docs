<template>
  <div>
    <CodeLight path="upload/image/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageSize')">
          <div>通过 <ApiLink name="upload" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
