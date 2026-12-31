<template>
  <div>
    <CodeLight path="slider/marks/Demo1">
      <template #tip>
        <!--刻度标记-->
        <vxe-tip status="primary" :title="$t('app.compMenu.sliderMarks')">
          <div>通过 <ApiLink name="slider" prop="marks" /> 设置刻度标记，键为刻度值，值为文字或包含 <code>label</code>、<code>style</code> 的配置项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
