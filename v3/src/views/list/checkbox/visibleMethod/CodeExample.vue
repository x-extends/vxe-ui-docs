<template>
  <div>
    <CodeLight path="list/checkbox/visibleMethod/Demo1">
      <template #tip>
        <!--是否隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listCheckboxVisibleMethod')">
          <div>开启 <ApiLink name="list" prop="show-checkbox" />，通过 <ApiLink name="list" prop="checkbox-config" />.<ApiLink name="list" prop="visibleMethod" /> 自定义复选框是否显示，示例中只有主键为 10004、10005 的行显示复选框</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
