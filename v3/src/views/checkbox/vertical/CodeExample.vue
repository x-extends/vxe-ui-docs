<template>
  <div>
    <CodeLight path="checkbox/vertical/Demo1">
      <template #tip>
        <!--垂直布局-->
        <vxe-tip status="primary" :title="$t('app.compMenu.checkboxVertical')">
          <div>通过 <ApiLink name="checkbox-group" prop="vertical" /> 开启纵向排列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
