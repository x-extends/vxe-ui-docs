<template>
  <div>
    <CodeLight path="slider/readonly/Demo1">
      <template #tip>
        <!--只读-->
        <vxe-tip status="primary" :title="$t('app.compMenu.sliderReadonly')">
          <div>通过 <ApiLink name="slider" prop="readonly" /> 开启只读状态</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
