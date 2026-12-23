<template>
  <div>
    <CodeLight path="icon/animation/Demo1">
      <template #tip>
        <!--效果-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconAnimation')">
          <div>通过 <ApiLink name="icon" prop="roll" /> 设置旋转效果</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
