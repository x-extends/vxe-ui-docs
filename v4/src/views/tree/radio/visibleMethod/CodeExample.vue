<template>
  <div>
    <CodeLight path="tree/radio/visibleMethod/Demo1">
      <template #tip>
        <!--显示隐藏-->
        <vxe-tip status="primary" :title="$t('app.compMenu.treeRadioVisibleMethod')">
          <div>通过 <ApiLink name="tree" prop="radio-config" />.<ApiLink name="tree" prop="visibleMode" /> 设置单选框是否显示，示例中通过按钮组切换全部、第一级与最后一级</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="tree/radio/visibleMethod/Demo2">
      <template #tip>
        <!--自定义判断-->
        <vxe-tip status="primary" :title="$t('app.compTips.treeRadioVisibleMethodD21')">
          <div>通过 <ApiLink name="tree" prop="radio-config" />.<ApiLink name="tree" prop="visibleMethod" /> 自定义单选框是否显示，当需要进行判断逻辑时就非常有用了</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
