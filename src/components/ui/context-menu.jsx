import * as React from "react";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { clsx } from "clsx";
import {
  Copy,
  Trash2,
  Layers,
  Lock,
  Unlock,
  Move,
  ChevronRight,
  Group,
  Ungroup,
} from "lucide-react";

export const Menu = ContextMenuPrimitive.Root;
export const MenuTrigger = ContextMenuPrimitive.Trigger;

export const MenuContent = React.forwardRef(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Content
    ref={ref}
    className={clsx(
      "z-50 min-w-[180px] rounded-md border bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-lg ring-1 ring-black/5 p-1",
      className
    )}
    {...props}
  />
));
MenuContent.displayName = "MenuContent";

export const MenuItem = React.forwardRef(({ icon: Icon, className, inset, ...props }, ref) => (
  <ContextMenuPrimitive.Item
    ref={ref}
    className={clsx(
      "flex items-center gap-2 px-2 py-1.5 text-sm rounded-sm cursor-pointer select-none transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-700 focus:outline-none",
      inset && "pl-8",
      className
    )}
    {...props}
  >
    {Icon && <Icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />}
    {props.children}
  </ContextMenuPrimitive.Item>
));
MenuItem.displayName = "MenuItem";

export const MenuSeparator = ContextMenuPrimitive.Separator;

export const MenuLabel = React.forwardRef(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Label
    ref={ref}
    className={clsx(
      "px-2 py-1 text-xs text-zinc-500 dark:text-zinc-400",
      className
    )}
    {...props}
  />
));
MenuLabel.displayName = "MenuLabel";

export const MenuSub = ContextMenuPrimitive.Sub;
export const MenuSubTrigger = React.forwardRef(({ icon: Icon, className, ...props }, ref) => (
  <ContextMenuPrimitive.SubTrigger
    ref={ref}
    className={clsx(
      "flex items-center justify-between gap-2 px-2 py-1.5 text-sm rounded-sm cursor-pointer select-none transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-700 focus:outline-none",
      className
    )}
    {...props}
  >
    <div className="flex items-center gap-2">
      {Icon && <Icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />}
      {props.children}
    </div>
    <ChevronRight className="h-4 w-4 text-zinc-400" />
  </ContextMenuPrimitive.SubTrigger>
));
MenuSubTrigger.displayName = "MenuSubTrigger";

export const MenuSubContent = React.forwardRef(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.SubContent
    ref={ref}
    className={clsx(
      "z-50 min-w-[180px] rounded-md border bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-lg ring-1 ring-black/5 p-1",
      className
    )}
    {...props}
  />
));
MenuSubContent.displayName = "MenuSubContent";
