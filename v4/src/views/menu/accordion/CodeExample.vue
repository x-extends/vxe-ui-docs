<template>
  <div>
    <CodeLight path="menu/accordion/Demo1">
      <template #tip>
        <!--手风琴效果-->
        <vxe-tip status="primary" :title="$t('app.compMenu.menuAccordion')">
          <div>通过 <ApiLink name="menu" prop="accordion" /> 设置单一展开模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
