<template>
  <div>
    <CodeLight path="list/current/base/Demo1">
      <template #tip>
        <!--高亮当前行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listCurrentBase')">
          <div>开启 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="isCurrent" /> 后，点击行会将其标记为当前行并高亮显示，示例中通过按钮演示设置当前行、取消当前行与获取当前行主键</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
