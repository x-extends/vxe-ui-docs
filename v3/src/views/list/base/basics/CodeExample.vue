<template>
  <div>
    <CodeLight path="list/base/basics/Demo1">
      <template #tip>
        <!--基础-->
        <vxe-tip status="primary" :title="$t('app.compMenu.listBaseBasics')">
          <div>通过 <ApiLink name="list" prop="data" /> 设置列表数据，通过 <ApiLink name="list" prop="row-config" />.<ApiLink name="list" prop="contentField" /> 指定每一行内容需要显示的字段</div>
          <div>通过 <ApiLink name="list" prop="height" /> 设置列表整体高度，通过 <ApiLink name="list" prop="virtual-y-config" />.<ApiLink name="list" prop="enabled" /> 启用纵向虚拟滚动，只渲染可视区域的行，数据量大时也能保持流畅滚动</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Arrow Up ↑ | 匀速向上滚动数据 |
            | Arrow Down ↓ | 匀速向下滚动数据 |
            | Arrow Left ← | 匀速向左滚动数据 |
            | Arrow Right → | 匀速向右滚动数据 |
            | Page Up | 向上翻页滚动 |
            | Page Down | 向下翻页滚动 |
            | Spacebar | 翻页滚动 |
            | Home | 滚动到顶部 |
            | End | 滚动到底部 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
