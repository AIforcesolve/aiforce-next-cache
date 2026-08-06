function cacheKey(route) {
  return route;
}
function shouldRevalidate(_route) {
  return true; // BUG: always revalidate
}
module.exports = { cacheKey, shouldRevalidate };
