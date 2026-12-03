import { DEFAULT_SIZE } from "../icons.const";
import { IconProps } from "../icons.types";

export const ViteJs = ({ dynamicClass = "", size = DEFAULT_SIZE }: IconProps) => (
    <img
        alt=""
        className={dynamicClass}
        height={size}
        src="/images/stacks/vitejs.png"
        width={size}
    />
);
