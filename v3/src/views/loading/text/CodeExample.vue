<template>
  <div>
    <CodeLight path="loading/text/Demo1">
      <template #tip>
        <!--自定义提示-->
        <vxe-tip status="primary" :title="$t('app.compMenu.loadingText')">
          <div>通过 <ApiLink name="loading" prop="text" /> 设置加载提示文字，未设置时使用默认提示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
