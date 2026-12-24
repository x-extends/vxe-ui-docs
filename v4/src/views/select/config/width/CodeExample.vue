<template>
  <div>
    <CodeLight path="select/config/width/Demo1">
      <template #tip>
        <!--宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.selectConfigWidth')">
          <div>通过 <ApiLink name="select" prop="width" /> 设置宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
