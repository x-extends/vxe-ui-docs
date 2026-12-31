<template>
  <div>
    <CodeLight path="switch/loading/Demo1">
      <template #tip>
        <!--加载状态-->
        <vxe-tip status="primary" :title="$t('app.compMenu.switchLoading')">
          <div>通过 <ApiLink name="switch" prop="loading" /> 设置加载状态，加载中时显示加载图标并禁止切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
