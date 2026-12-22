<template>
  <div>
    <CodeLight path="divider/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.dividerSize')">
          <div>通过 <ApiLink name="divider" prop="size" /> 来设置尺寸大小</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
