<template>
  <div>
    <CodeLight path="layout/base/Demo1">
      <template #tip>
        <!--基础布局-->
        <vxe-tip status="primary" :title="$t('app.compMenu.layoutBase')">
          <div>整个页面不固定，随滚动条而滚动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
