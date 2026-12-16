/** Prefixes a /public path with the deployment sub-path (empty on a normal domain). */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;
