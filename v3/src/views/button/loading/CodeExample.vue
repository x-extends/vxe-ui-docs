<template>
  <div>
    <CodeLight path="button/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.buttonLoading')">
          <div>通过 <ApiLink name="button" prop="loading" /> 开启加载状态</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="button/loading/Demo2">
      <template #tip>
        <!--普通按钮的加载状态-->
        <vxe-tip status="primary" :title="$t('app.compTips.buttonLoadingD21')">
          <div>通过 <ApiLink name="button" prop="loading" /> 开启加载状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
