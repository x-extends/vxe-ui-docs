<template>
  <div>
    <CodeLight path="divider/vertical/Demo1">
      <template #tip>
        <!--垂直分割线-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dividerVertical')">
          <div>通过 <ApiLink name="divider" prop="vertical" /> 渲染垂直分割线，适用于行内内容的分隔</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
