<template>
  <div>
    <CodeLight path="textarea/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.textareaSize')">
          <div>通过 <ApiLink name="textarea" prop="size" /> 设置尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
