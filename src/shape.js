import { mount } from "./utils";

function shape(context, name, ...rest) {
  const { group, rc } = context;
  // 动态调用rough的方法 根据type传入对应所需的参数 返回手绘风格的SVG元素
  const el = rc[name](...rest);

  // 把绘制好的手绘SVG元素挂载到group分组节点上
  mount(group, el);
  return el;
}

export function line(context, attributes) {
  const { x1, y1, x2, y2, ...options } = attributes;
  return shape(context, "line", x1, y1, x2, y2, options);
}

export function rect(context, attributes) {
  const { width, height, x, y, ...options } = attributes;
  const x1 = width > 0 ? x : x + width;
  const y1 = height > 0 ? y : y + height;
  return shape(
    context,
    "rectangle",
    x1,
    y1,
    Math.abs(width),
    Math.abs(height),
    options,
  );
}

export function path(context, attributes) {
  const { d, ...options } = attributes;
  const path = Array.isArray(d) ? d.flat().join(" ") : d;
  return shape(context, "path", path, options);
}

export function circle(context, attributes) {
  const { cx, cy, r, fill, ...options } = attributes;
  const roughFill = fill === "transparent" ? undefined : fill;
  return shape(context, "circle", cx, cy, r * 2, {
    ...options,
    fill: roughFill,
  });
}