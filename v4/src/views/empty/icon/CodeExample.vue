<template>
  <div>
    <CodeLight path="empty/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.emptyIcon')">
          <div>通过 <ApiLink name="empty" prop="icon" /> 设置空数据图标，未设置时使用默认图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
