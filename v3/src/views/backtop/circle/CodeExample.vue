<template>
  <div>
    <CodeLight path="backtop/circle/Demo1">
      <template #tip>
        <!--圆形-->
        <vxe-tip status="primary" :title="$t('app.compMenu.backtopCircle')">
          <div>通过 <ApiLink name="backtop" prop="circle" /> 设置按钮为圆形</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
