import { useMemo } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { Page } from "@/spa/page";

function searchToObject(search: URLSearchParams) {
  const out: Record<string, string> = {};
  search.forEach((value, key) => {
    out[key] = value;
  });
  return out;
}

export function ParamPage({
  module,
}: {
  module: () => Promise<{ default: (props?: object) => unknown }>;
}) {
  const params = useParams();
  const [search] = useSearchParams();
  const props = useMemo(
    () => ({
      params: Promise.resolve(params),
      searchParams: Promise.resolve(searchToObject(search)),
    }),
    [params, search],
  );
  return <Page module={module} props={props} />;
}
