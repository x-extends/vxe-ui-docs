<template>
  <div>
    <CodeLight path="upload/image/dragSort/Demo1">
      <template #tip>
        <!--拖拽调整顺序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.uploadImageDragSort')">
          <div>演示 <ApiLink name="upload" /> 的拖拽调整顺序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
