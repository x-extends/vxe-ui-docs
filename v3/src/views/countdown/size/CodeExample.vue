<template>
  <div>
    <CodeLight path="countdown/size/Demo1">
      <template #tip>
        <!--尺寸大小-->
        <vxe-tip status="primary" :title="$t('app.compMenu.countdownSize')">
          <div>通过 <ApiLink name="countdown" prop="size" /> 设置尺寸大小，支持 xlarge、large、medium、small、mini，未设置时使用默认尺寸</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
