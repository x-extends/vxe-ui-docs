<template>
  <div>
    <CodeLight path="image/multiple/Demo1">
      <template #tip>
        <!--预览多张图片-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageMultiple')">
          <div>演示 <ApiLink name="image" /> 的预览多张图片</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
