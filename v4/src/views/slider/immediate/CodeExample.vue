<template>
  <div>
    <CodeLight path="slider/immediate/Demo1">
      <template #tip>
        <!--实时更新-->
        <vxe-tip status="primary" :title="$t('app.compMenu.sliderImmediate')">
          <div>通过 <ApiLink name="slider" prop="immediate" /> 设置实时更新绑定值</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
