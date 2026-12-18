<template>
  <div>
    <div style="position: relative;">
      <div id="bOther2" style="height: 400px;overflow: auto;border: 1px solid red;">
        <div style="height: 150px;">内容111</div>
        <div style="height: 150px;">内容222</div>
        <div style="height: 150px;">内容333</div>
        <div style="height: 150px;">内容444</div>
        <div style="height: 150px;">内容555</div>
        <div style="height: 150px;">内容666</div>
        <div style="height: 150px;">内容777</div>
        <div style="height: 150px;">内容888</div>
      </div>
      <vxe-backtop target="#bOther2" status="primary" right="16" bottom="16" z-index="1"></vxe-backtop>
      <vxe-backtop target="#bOther2" status="success" right="16" bottom="16" z-index="100"></vxe-backtop>
    </div>
  </div>
</template>
