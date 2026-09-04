export function unsplashSrc(url: string, width: number) {
  const path = url.split('?')[0]
  return `${path}?auto=format&fit=crop&q=68&w=${width}`
}

export function unsplashSrcset(url: string, widths = [640, 960, 1280, 1680]) {
  return widths.map((width) => `${unsplashSrc(url, width)} ${width}w`).join(', ')
}
