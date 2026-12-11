// Browser project with the documented types setting: schema types in the frontend
/** @typedef {import('@vario-software/types/schema/erp').components['schemas']['erp-product-Article']} Article */

/**
 * @param {Article} article
 */
export function articleLabel(article)
{
  // @ts-expect-error unknown field must fail
  article.fieldThatDoesNotExist;

  return document.title + String(article.id);
}
