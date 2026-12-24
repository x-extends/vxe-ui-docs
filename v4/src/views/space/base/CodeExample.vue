<template>
  <div>
    <CodeLight path="space/base/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.spaceBase')">
          <div>演示 <ApiLink name="space" /> 的间距</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
