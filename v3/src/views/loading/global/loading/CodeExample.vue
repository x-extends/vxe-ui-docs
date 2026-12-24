<template>
  <div>
    <CodeLight path="loading/global/loading/Demo1">
      <template #tip>
        <!--全局调用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.loadingGlobalLoading')">
          <div>演示 <ApiLink name="loading" /> 的全屏加载中</div>
        </vxe-tip>
        <!--调用方式-->
        <vxe-tip status="success" :title="$t('app.compTips.loadingGlobalLoadingD12')">
          <div>打开加载中：VxeUI.loading.open({})</div>
          <div>关闭加载中：VxeUI.loading.close()</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
