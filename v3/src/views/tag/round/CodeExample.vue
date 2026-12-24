<template>
  <div>
    <CodeLight path="tag/round/Demo1">
      <template #tip>
        <!--圆角-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tagRound')">
          <div>通过 <ApiLink name="tag" prop="round" /> 开启圆角样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
