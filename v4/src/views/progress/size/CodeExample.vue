<template>
  <div>
    <CodeLight path="progress/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.progressSize')">
          <div>通过 <ApiLink name="progress" prop="size" /> 设置尺寸大小，影响进度文本的字号</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
