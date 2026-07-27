/**
 * Путь к файлу из public/ с учётом base.
 *
 * Vite подставляет base только в те ссылки, которые видит сам (импорты,
 * index.html). Строки вида "/img/foo.webp" внутри JSX он не трогает, поэтому
 * на GitHub Pages они уезжали в корень домена мимо подпапки /polimerprom/.
 */
export function asset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
