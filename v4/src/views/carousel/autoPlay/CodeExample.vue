<template>
  <div>
    <CodeLight path="carousel/autoPlay/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自动切换">
          <div>可以通过 <ApiLink name="carousel" prop="interval" /> 指定自动切换的时间</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="carousel/autoPlay/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="纵向排版">
          <div>通过 <ApiLink name="carousel" prop="auto-play" /> 设置自动播放</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
