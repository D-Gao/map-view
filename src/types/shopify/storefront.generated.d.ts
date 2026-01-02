/* eslint-disable */
import type * as StorefrontTypes from './storefront.types';

export type CartCreateMutationVariables = StorefrontTypes.Exact<{
  input: StorefrontTypes.CartInput;
}>;

export type CartCreateMutation = {
  cartCreate?: StorefrontTypes.Maybe<{
    cart?: StorefrontTypes.Maybe<
      Pick<StorefrontTypes.Cart, 'id' | 'checkoutUrl'> & {
        lines: {
          edges: Array<{
            node:
              | (Pick<StorefrontTypes.CartLine, 'id' | 'quantity'> & {
                  merchandise: Pick<StorefrontTypes.ProductVariant, 'id' | 'title'> & {
                    image?: StorefrontTypes.Maybe<Pick<StorefrontTypes.Image, 'url' | 'altText'>>;
                    product: Pick<StorefrontTypes.Product, 'id' | 'title' | 'handle'>;
                  };
                })
              | (Pick<StorefrontTypes.ComponentizableCartLine, 'id' | 'quantity'> & {
                  merchandise: Pick<StorefrontTypes.ProductVariant, 'id' | 'title'> & {
                    image?: StorefrontTypes.Maybe<Pick<StorefrontTypes.Image, 'url' | 'altText'>>;
                    product: Pick<StorefrontTypes.Product, 'id' | 'title' | 'handle'>;
                  };
                });
          }>;
        };
        buyerIdentity: Pick<StorefrontTypes.CartBuyerIdentity, 'email' | 'phone' | 'countryCode'>;
      }
    >;
    userErrors: Array<Pick<StorefrontTypes.CartUserError, 'field' | 'message'>>;
  }>;
};

export type CartLinesAddMutationVariables = StorefrontTypes.Exact<{
  cartId: StorefrontTypes.Scalars['ID']['input'];
  lines: Array<StorefrontTypes.CartLineInput> | StorefrontTypes.CartLineInput;
}>;

export type CartLinesAddMutation = {
  cartLinesAdd?: StorefrontTypes.Maybe<{
    cart?: StorefrontTypes.Maybe<
      Pick<StorefrontTypes.Cart, 'id' | 'checkoutUrl'> & {
        lines: {
          edges: Array<{
            node:
              | (Pick<StorefrontTypes.CartLine, 'id' | 'quantity'> & {
                  merchandise: Pick<StorefrontTypes.ProductVariant, 'id' | 'title'> & {
                    image?: StorefrontTypes.Maybe<Pick<StorefrontTypes.Image, 'url' | 'altText'>>;
                    product: Pick<StorefrontTypes.Product, 'id' | 'title' | 'handle'>;
                  };
                })
              | (Pick<StorefrontTypes.ComponentizableCartLine, 'id' | 'quantity'> & {
                  merchandise: Pick<StorefrontTypes.ProductVariant, 'id' | 'title'> & {
                    image?: StorefrontTypes.Maybe<Pick<StorefrontTypes.Image, 'url' | 'altText'>>;
                    product: Pick<StorefrontTypes.Product, 'id' | 'title' | 'handle'>;
                  };
                });
          }>;
        };
        buyerIdentity: Pick<StorefrontTypes.CartBuyerIdentity, 'email' | 'phone' | 'countryCode'>;
      }
    >;
    userErrors: Array<Pick<StorefrontTypes.CartUserError, 'field' | 'message'>>;
  }>;
};

export type CartLinesRemoveMutationVariables = StorefrontTypes.Exact<{
  cartId: StorefrontTypes.Scalars['ID']['input'];
  lineIds: Array<StorefrontTypes.Scalars['ID']['input']> | StorefrontTypes.Scalars['ID']['input'];
}>;

export type CartLinesRemoveMutation = {
  cartLinesRemove?: StorefrontTypes.Maybe<{
    cart?: StorefrontTypes.Maybe<
      Pick<StorefrontTypes.Cart, 'id' | 'checkoutUrl'> & {
        lines: {
          edges: Array<{
            node:
              | (Pick<StorefrontTypes.CartLine, 'id' | 'quantity'> & {
                  merchandise: Pick<StorefrontTypes.ProductVariant, 'id' | 'title'> & {
                    image?: StorefrontTypes.Maybe<Pick<StorefrontTypes.Image, 'url' | 'altText'>>;
                    product: Pick<StorefrontTypes.Product, 'id' | 'title' | 'handle'>;
                  };
                })
              | (Pick<StorefrontTypes.ComponentizableCartLine, 'id' | 'quantity'> & {
                  merchandise: Pick<StorefrontTypes.ProductVariant, 'id' | 'title'> & {
                    image?: StorefrontTypes.Maybe<Pick<StorefrontTypes.Image, 'url' | 'altText'>>;
                    product: Pick<StorefrontTypes.Product, 'id' | 'title' | 'handle'>;
                  };
                });
          }>;
        };
        buyerIdentity: Pick<StorefrontTypes.CartBuyerIdentity, 'email' | 'phone' | 'countryCode'>;
      }
    >;
    userErrors: Array<Pick<StorefrontTypes.CartUserError, 'field' | 'message'>>;
  }>;
};

export type CartLinesUpdateMutationVariables = StorefrontTypes.Exact<{
  cartId: StorefrontTypes.Scalars['ID']['input'];
  lines: Array<StorefrontTypes.CartLineUpdateInput> | StorefrontTypes.CartLineUpdateInput;
}>;

export type CartLinesUpdateMutation = {
  cartLinesUpdate?: StorefrontTypes.Maybe<{
    cart?: StorefrontTypes.Maybe<
      Pick<StorefrontTypes.Cart, 'id' | 'checkoutUrl'> & {
        lines: {
          edges: Array<{
            node:
              | (Pick<StorefrontTypes.CartLine, 'id' | 'quantity'> & {
                  merchandise: Pick<StorefrontTypes.ProductVariant, 'id' | 'title'> & {
                    image?: StorefrontTypes.Maybe<Pick<StorefrontTypes.Image, 'url' | 'altText'>>;
                    product: Pick<StorefrontTypes.Product, 'id' | 'title' | 'handle'>;
                  };
                })
              | (Pick<StorefrontTypes.ComponentizableCartLine, 'id' | 'quantity'> & {
                  merchandise: Pick<StorefrontTypes.ProductVariant, 'id' | 'title'> & {
                    image?: StorefrontTypes.Maybe<Pick<StorefrontTypes.Image, 'url' | 'altText'>>;
                    product: Pick<StorefrontTypes.Product, 'id' | 'title' | 'handle'>;
                  };
                });
          }>;
        };
        buyerIdentity: Pick<StorefrontTypes.CartBuyerIdentity, 'email' | 'phone' | 'countryCode'>;
      }
    >;
    userErrors: Array<Pick<StorefrontTypes.CartUserError, 'field' | 'message'>>;
  }>;
};

export type CartBuyerIdentityUpdateMutationVariables = StorefrontTypes.Exact<{
  cartId: StorefrontTypes.Scalars['ID']['input'];
  buyerIdentity: StorefrontTypes.CartBuyerIdentityInput;
}>;

export type CartBuyerIdentityUpdateMutation = {
  cartBuyerIdentityUpdate?: StorefrontTypes.Maybe<{
    cart?: StorefrontTypes.Maybe<
      Pick<StorefrontTypes.Cart, 'id' | 'checkoutUrl'> & {
        lines: {
          edges: Array<{
            node:
              | (Pick<StorefrontTypes.CartLine, 'id' | 'quantity'> & {
                  merchandise: Pick<StorefrontTypes.ProductVariant, 'id' | 'title'> & {
                    image?: StorefrontTypes.Maybe<Pick<StorefrontTypes.Image, 'url' | 'altText'>>;
                    product: Pick<StorefrontTypes.Product, 'id' | 'title' | 'handle'>;
                  };
                })
              | (Pick<StorefrontTypes.ComponentizableCartLine, 'id' | 'quantity'> & {
                  merchandise: Pick<StorefrontTypes.ProductVariant, 'id' | 'title'> & {
                    image?: StorefrontTypes.Maybe<Pick<StorefrontTypes.Image, 'url' | 'altText'>>;
                    product: Pick<StorefrontTypes.Product, 'id' | 'title' | 'handle'>;
                  };
                });
          }>;
        };
        buyerIdentity: Pick<StorefrontTypes.CartBuyerIdentity, 'email' | 'phone' | 'countryCode'>;
      }
    >;
    userErrors: Array<Pick<StorefrontTypes.CartUserError, 'field' | 'message'>>;
  }>;
};

export type CartQueryByIdQueryVariables = StorefrontTypes.Exact<{
  cartId: StorefrontTypes.Scalars['ID']['input'];
}>;

export type CartQueryByIdQuery = {
  cart?: StorefrontTypes.Maybe<
    Pick<StorefrontTypes.Cart, 'id' | 'checkoutUrl'> & {
      lines: {
        edges: Array<{
          node:
            | (Pick<StorefrontTypes.CartLine, 'id' | 'quantity'> & {
                merchandise: Pick<StorefrontTypes.ProductVariant, 'id' | 'title'> & {
                  image?: StorefrontTypes.Maybe<Pick<StorefrontTypes.Image, 'url' | 'altText'>>;
                  priceV2: Pick<StorefrontTypes.MoneyV2, 'amount' | 'currencyCode'>;
                  product: Pick<StorefrontTypes.Product, 'id' | 'title' | 'handle'>;
                };
              })
            | (Pick<StorefrontTypes.ComponentizableCartLine, 'id' | 'quantity'> & {
                merchandise: Pick<StorefrontTypes.ProductVariant, 'id' | 'title'> & {
                  image?: StorefrontTypes.Maybe<Pick<StorefrontTypes.Image, 'url' | 'altText'>>;
                  priceV2: Pick<StorefrontTypes.MoneyV2, 'amount' | 'currencyCode'>;
                  product: Pick<StorefrontTypes.Product, 'id' | 'title' | 'handle'>;
                };
              });
        }>;
      };
      buyerIdentity: Pick<StorefrontTypes.CartBuyerIdentity, 'email' | 'phone' | 'countryCode'>;
    }
  >;
};

interface GeneratedQueryTypes {
  '#graphql\n  query cartQueryById($cartId: ID!) {\n    cart(id: $cartId) {\n      id\n      checkoutUrl\n      lines(first: 10) {\n        edges {\n          node {\n            id\n            quantity\n            merchandise {\n              ... on ProductVariant {\n                id\n                title\n                image {\n                  url\n                  altText\n                }\n                priceV2 {\n                  amount\n                  currencyCode\n                }\n                product {\n                  id\n                  title\n                  handle\n                }\n              }\n            }\n          }\n        }\n      }\n      buyerIdentity {\n        email\n        phone\n        countryCode\n      }\n    }\n  }\n': {
    return: CartQueryByIdQuery;
    variables: CartQueryByIdQueryVariables;
  };
}

interface GeneratedMutationTypes {
  '#graphql\n  mutation cartCreate($input: CartInput!) {\n    cartCreate(input: $input) {\n      cart {\n        id\n        checkoutUrl\n        lines(first: 10) {\n          edges {\n            node {\n              id\n              quantity\n              merchandise {\n                ... on ProductVariant {\n                  id\n                  title\n                  image {\n                    url\n                    altText\n                  }\n                  product {\n                    id\n                    title\n                    handle\n                  }\n                }\n              }\n            }\n          }\n        }\n        buyerIdentity {\n          email\n          phone\n          countryCode\n        }\n      }\n      userErrors {\n        field\n        message\n      }\n    }\n  }\n': {
    return: CartCreateMutation;
    variables: CartCreateMutationVariables;
  };
  '#graphql\n  mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {\n    cartLinesAdd(cartId: $cartId, lines: $lines) {\n      cart {\n        id\n        checkoutUrl\n        lines(first: 10) {\n          edges {\n            node {\n              id\n              quantity\n              merchandise {\n                ... on ProductVariant {\n                  id\n                  title\n                  image {\n                    url\n                    altText\n                  }\n                  product {\n                    id\n                    title\n                    handle\n                  }\n                }\n              }\n            }\n          }\n        }\n        buyerIdentity {\n          email\n          phone\n          countryCode\n        }\n      }\n      userErrors {\n        field\n        message\n      }\n    }\n  }\n': {
    return: CartLinesAddMutation;
    variables: CartLinesAddMutationVariables;
  };
  '#graphql\n  mutation cartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {\n    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {\n      cart {\n        id\n        checkoutUrl\n        lines(first: 10) {\n          edges {\n            node {\n              id\n              quantity\n              merchandise {\n                ... on ProductVariant {\n                  id\n                  title\n                  image {\n                    url\n                    altText\n                  }\n                  product {\n                    id\n                    title\n                    handle\n                  }\n                }\n              }\n            }\n          }\n        }\n        buyerIdentity {\n          email\n          phone\n          countryCode\n        }\n      }\n      userErrors {\n        field\n        message\n      }\n    }\n  }\n': {
    return: CartLinesRemoveMutation;
    variables: CartLinesRemoveMutationVariables;
  };
  '#graphql\n  mutation cartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {\n    cartLinesUpdate(cartId: $cartId, lines: $lines) {\n      cart {\n        id\n        checkoutUrl\n        lines(first: 10) {\n          edges {\n            node {\n              id\n              quantity\n              merchandise {\n                ... on ProductVariant {\n                  id\n                  title\n                  image {\n                    url\n                    altText\n                  }\n                  product {\n                    id\n                    title\n                    handle\n                  }\n                }\n              }\n            }\n          }\n        }\n        buyerIdentity {\n          email\n          phone\n          countryCode\n        }\n      }\n      userErrors {\n        field\n        message\n      }\n    }\n  }\n': {
    return: CartLinesUpdateMutation;
    variables: CartLinesUpdateMutationVariables;
  };
  '#graphql\n  mutation cartBuyerIdentityUpdate($cartId: ID!, $buyerIdentity: CartBuyerIdentityInput!) {\n    cartBuyerIdentityUpdate(cartId: $cartId, buyerIdentity: $buyerIdentity) {\n      cart {\n        id\n        checkoutUrl\n        lines(first: 10) {\n          edges {\n            node {\n              id\n              quantity\n              merchandise {\n                ... on ProductVariant {\n                  id\n                  title\n                  image {\n                    url\n                    altText\n                  }\n                  product {\n                    id\n                    title\n                    handle\n                  }\n                }\n              }\n            }\n          }\n        }\n        buyerIdentity {\n          email\n          phone\n          countryCode\n        }\n      }\n      userErrors {\n        field\n        message\n      }\n    }\n  }\n': {
    return: CartBuyerIdentityUpdateMutation;
    variables: CartBuyerIdentityUpdateMutationVariables;
  };
}
declare module '@shopify/storefront-api-client' {
  type InputMaybe<T> = StorefrontTypes.InputMaybe<T>;
  interface StorefrontQueries extends GeneratedQueryTypes {}
  interface StorefrontMutations extends GeneratedMutationTypes {}
}
