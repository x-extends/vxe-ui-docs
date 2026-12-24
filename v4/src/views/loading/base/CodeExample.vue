<template>
  <div>
    <CodeLight path="loading/base/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.loadingBase')">
          <div>通过 <ApiLink name="loading" prop="model-value" /> 控制是否显示加载状态，示例中设置为 true 显示加载中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
