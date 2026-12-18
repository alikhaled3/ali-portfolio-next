// Files in /public are not prefixed with basePath automatically, so wrap
// every public path ("/projects-images/x.png", "/Ali_Khaled_CV.pdf") in asset().
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
