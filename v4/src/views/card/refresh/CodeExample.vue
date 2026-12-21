<template>
  <div>
    <CodeLight path="card/refresh/Demo1">
      <template #tip>
        <!--实现可刷新-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cardRefresh')">
          <div>演示 <ApiLink name="card" /> 的可刷新效果，点击刷新按钮触发 <ApiLink name="card" prop="loading" /> 加载状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
