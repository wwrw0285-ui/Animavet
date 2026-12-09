/**
 * Плавная прокрутка к секции. Если секции на текущей странице нет
 * (например, #cremation на посадочной странице) — переходим на главную к этому якорю.
 */
export function goToSection(href: string): void {
  const el = document.querySelector(href);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.location.href = '/' + href;
  }
}

export function isHomePath(): boolean {
  return window.location.pathname === '/' || window.location.pathname === '/index.html';
}
