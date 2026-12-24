<template>
  <div>
    <CodeLight path="space/fill/Demo1">
      <template #tip>
        <!--填充容器-->
        <vxe-tip status="primary" :title="$t('app.compMenu.spaceFill')">
          <div>通过 <ApiLink name="space" prop="fill" /> 设置子项填充铺满</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
