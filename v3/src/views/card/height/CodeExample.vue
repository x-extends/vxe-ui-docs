<template>
  <div>
    <CodeLight path="card/height/Demo1">
      <template #tip>
        <!--高度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cardHeight')">
          <div>通过 <ApiLink name="card" prop="height" /> 设置高度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
