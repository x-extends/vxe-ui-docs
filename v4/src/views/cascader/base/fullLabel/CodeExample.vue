<template>
  <div>
    <CodeLight path="cascader/base/fullLabel/Demo1">
      <template #tip>
        <!--显示完整路径-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cascaderBaseFullLabel')">
          <div>通过设置 <ApiLink name="cascader" prop="show-full-label" /> 显示为完整路径的内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
