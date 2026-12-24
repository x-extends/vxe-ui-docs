<template>
  <div>
    <CodeLight path="scrollbar/loading/Demo1">
      <template #tip>
        <!--加载中-->
        <vxe-tip status="primary" :title="$t('app.compMenu.scrollbarLoading')">
          <div>设置 <ApiLink name="scrollbar" prop="loading" /> 显示加载中</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
