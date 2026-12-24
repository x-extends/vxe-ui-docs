<template>
  <div>
    <CodeLight path="tag/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tagLoading')">
          <div>通过 <ApiLink name="tag" prop="loading" /> 开启加载状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
