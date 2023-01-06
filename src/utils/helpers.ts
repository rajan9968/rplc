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
