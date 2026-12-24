<template>
  <div>
    <CodeLight path="upload/image/circle/Demo1">
      <template #tip>
        <!--圆形图片-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageCircle')">
          <div>通过 <ApiLink name="upload" prop="image-config" />.<ApiLink name="upload" prop="circle" /> 来设置为圆形图片</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
