<template>
  <div>
    <CodeLight path="button/circle/Demo1">
      <template #tip>
        <!--圆形-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonCircle')">
          <div>通过 <ApiLink name="button" prop="circle" /> 开启圆形按钮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
