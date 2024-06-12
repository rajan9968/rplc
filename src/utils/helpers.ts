import { URLParamsType } from "../types/helpers";

export const setParamsToUrl = (
  inputUrl: URL | string,
  params?: URLParamsType[]
) => {
  const url = new URL(inputUrl);
  params?.map((p) => {
    if (p.value) {
      url.searchParams.set(p.key, p.value.toString());
    }
  });
  return url.toString();
};
export const downloadCSV = (data: string, filename: string) => {
  const blob = new Blob([data], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${filename}.csv`;
  a.click();
  window.URL.revokeObjectURL(url);
};
