<template>
  <div>
    <CodeLight path="image/circle/Demo1">
      <template #tip>
        <!--圆形图片-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageCircle')">
          <div>通过 <ApiLink name="image" prop="circle" /> 开启圆形图片</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
