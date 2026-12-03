import { type ComponentType, type ReactNode, useMemo } from "react";
import { AsyncPage } from "@/spa/async-page";

type SyncPage = ComponentType<object>;
type AsyncPageComponent = (props?: object) => Promise<ReactNode> | ReactNode;

function isAsyncFunction(fn: unknown) {
  return typeof fn === "function" && fn.constructor?.name === "AsyncFunction";
}

export function Page({
  module,
  props,
}: {
  module: () => Promise<{ default: SyncPage | AsyncPageComponent }>;
  props?: object;
}) {
  const load = useMemo(
    () => async () => {
      const mod = await module();
      const Component = mod.default;
      if (isAsyncFunction(Component)) {
        return await (Component as AsyncPageComponent)(props);
      }
      const Sync = Component as SyncPage;
      return <Sync {...(props ?? {})} />;
    },
    [module, props],
  );

  return <AsyncPage load={load} />;
}
