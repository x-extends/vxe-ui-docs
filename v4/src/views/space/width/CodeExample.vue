<template>
  <div>
    <CodeLight path="space/width/Demo1">
      <template #tip>
        <!--宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.spaceWidth')">
          <div>通过 <ApiLink name="space" prop="width" /> 设置宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
