<template>
  <div>
    <CodeLight path="anchor/showMarker/Demo1">
      <template #tip>
        <!--显示标记-->
        <vxe-tip status="primary" :title="$t('app.compMenu.anchorShowMarker')">
          <div>通过 <ApiLink name="anchor" prop="show-marker" /> 设置是否显示右侧标记，设置为 false 时隐藏标记</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
