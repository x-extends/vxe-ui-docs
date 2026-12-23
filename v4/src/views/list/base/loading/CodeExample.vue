<template>
  <div>
    <CodeLight path="list/base/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listBaseLoading')">
          <div>通过 <ApiLink name="list" prop="loading" /> 显示加载中状态，示例中通过开关动态切换</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
