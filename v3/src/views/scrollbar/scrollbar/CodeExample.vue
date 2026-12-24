<template>
  <div>
    <CodeLight path="scrollbar/scrollbar/Demo1">
      <template #tip>
        <!--禁用滚动条-->
        <vxe-tip status="primary" :title="$t('app.compMenu.scrollbarScrollbar')">
          <div>通过 <ApiLink name="scrollbar" prop="x-config" />.<ApiLink name="scrollbar" prop="visible" /> 和 <ApiLink name="scrollbar" prop="y-config" />.<ApiLink name="scrollbar" prop="visible" /> 来禁用滚动条</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
