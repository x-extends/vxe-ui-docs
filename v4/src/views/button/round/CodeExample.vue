<template>
  <div>
    <CodeLight path="button/round/Demo1">
      <template #tip>
        <!--圆角-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonRound')">
          <div>通过 <ApiLink name="button" prop="round" /> 开启圆角样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
