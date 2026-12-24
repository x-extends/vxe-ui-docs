<template>
  <div>
    <CodeLight path="scrollbar/position/Demo1">
      <template #tip>
        <!--显示位置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.scrollbarPosition')">
          <div>通过 <ApiLink name="scrollbar" prop="x-config" />.<ApiLink name="scrollbar" prop="position" /> 和<ApiLink name="scrollbar" prop="y-config" />.<ApiLink name="scrollbar" prop="position" /> 设置滚动条显示位置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
