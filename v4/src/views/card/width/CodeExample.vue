<template>
  <div>
    <CodeLight path="card/width/Demo1">
      <template #tip>
        <!--宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cardWidth')">
          <div>通过 <ApiLink name="card" prop="width" /> 设置宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
