<template>
  <div>
    <CodeLight path="link/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.linkSize')">
          <div>通过 <ApiLink name="link" prop="size" /> 设置尺寸大小</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
