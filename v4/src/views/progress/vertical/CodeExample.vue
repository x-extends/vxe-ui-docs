<template>
  <div>
    <CodeLight path="progress/vertical/Demo1">
      <template #tip>
        <!--垂直布局-->
        <vxe-tip status="primary" :title="$t('app.compMenu.progressVertical')">
          <div>通过 <ApiLink name="progress" prop="vertical" /> 设置垂直布局，此时 <ApiLink name="progress" prop="width" /> 作为高度使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
