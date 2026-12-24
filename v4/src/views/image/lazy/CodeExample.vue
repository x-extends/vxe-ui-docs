<template>
  <div>
    <CodeLight path="image/lazy/Demo1">
      <template #tip>
        <!--懒加载-->
        <vxe-tip status="primary" :title="$t('app.compMenu.imageLazy')">
          <div>通过 <ApiLink name="image" prop="loading" /> 开启懒加载后，只有当图片被滚动到可视区时，才会请求加载图片</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
