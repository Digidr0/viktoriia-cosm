import { HugeiconsIcon } from "@hugeicons/react";

// Thin wrapper over HugeiconsIcon. The icons it replaces (antd) sized
// themselves from the surrounding font-size and painted with the current text
// colour; defaulting to size="1em" and colour="currentColor" keeps that
// behaviour so existing layouts are unchanged. Import only the icon data you
// need from @hugeicons/core-free-icons at the call site, so tree-shaking drops
// the rest of the set from the bundle.
export default function Icon({
  icon,
  size = "1em",
  color = "currentColor",
  strokeWidth = 1.8,
  style,
  ...rest
}) {
  return (
    <HugeiconsIcon
      icon={icon}
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      // The renderer sets colour as an svg presentation attribute, which any
      // CSS colour rule (e.g. antd's menu item colour) overrides. Inline style
      // wins over those rules, so a fixed colour like the header flame sticks.
      style={{ color, ...style }}
      {...rest}
    />
  );
}
