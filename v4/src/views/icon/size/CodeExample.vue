<template>
  <div>
    <CodeLight path="icon/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.iconSize')">
          <div>通过 <ApiLink name="icon" prop="size" /> 来设置尺寸大小</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
