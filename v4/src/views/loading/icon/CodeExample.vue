<template>
  <div>
    <CodeLight path="loading/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.loadingIcon')">
          <div>通过 <ApiLink name="loading" prop="icon" /> 设置加载图标，未设置时使用默认图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
