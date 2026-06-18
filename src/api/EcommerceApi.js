const currencyInfo = {
  code: "ZAR",
  locale: "en-ZA",
};

const products = [
  {
    id: "breakfast-wrap",
    title: "Breakfast Wrap",
    subtitle: "Egg, cheese, tomato, and hash brown in a toasted wrap.",
    description:
      "<p>A warm grab-and-go breakfast with fresh ingredients and a crisp finish.</p>",
    ribbon_text: "Popular",
    purchasable: true,
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80",
    images: [
      {
        url: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=80",
      },
    ],
    additional_info: [],
    variants: [
      {
        id: "breakfast-wrap-standard",
        title: "Standard",
        price_in_cents: 4995,
        sale_price_in_cents: null,
        currency_info: currencyInfo,
        inventory_quantity: 18,
        manage_inventory: true,
      },
    ],
  },
  {
    id: "chicken-salad-bowl",
    title: "Chicken Salad Bowl",
    subtitle: "Grilled chicken, greens, corn, tomato, and house dressing.",
    description:
      "<p>A balanced lunch bowl with grilled chicken and a bright house dressing.</p>",
    ribbon_text: "Fresh",
    purchasable: true,
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    images: [
      {
        url: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
      },
    ],
    additional_info: [],
    variants: [
      {
        id: "chicken-salad-bowl-regular",
        title: "Regular",
        price_in_cents: 6995,
        sale_price_in_cents: null,
        currency_info: currencyInfo,
        inventory_quantity: 12,
        manage_inventory: true,
      },
      {
        id: "chicken-salad-bowl-large",
        title: "Large",
        price_in_cents: 8495,
        sale_price_in_cents: 7995,
        currency_info: currencyInfo,
        inventory_quantity: 8,
        manage_inventory: true,
      },
    ],
  },
  {
    id: "berry-smoothie",
    title: "Berry Smoothie",
    subtitle: "Mixed berries, yoghurt, and honey.",
    description:
      "<p>A chilled smoothie blended with berries, yoghurt, and a touch of honey.</p>",
    ribbon_text: null,
    purchasable: true,
    image:
      "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=900&q=80",
    images: [
      {
        url: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=900&q=80",
      },
    ],
    additional_info: [],
    variants: [
      {
        id: "berry-smoothie-350ml",
        title: "350 ml",
        price_in_cents: 3995,
        sale_price_in_cents: null,
        currency_info: currencyInfo,
        inventory_quantity: 25,
        manage_inventory: true,
      },
    ],
  },
];

const withFormattedPrices = (product) => ({
  ...product,
  variants: product.variants.map((variant) => ({
    ...variant,
    price_formatted: formatCurrency(variant.price_in_cents, variant.currency_info),
    sale_price_formatted:
      variant.sale_price_in_cents == null
        ? null
        : formatCurrency(variant.sale_price_in_cents, variant.currency_info),
  })),
});

export function formatCurrency(amountInCents, info = currencyInfo) {
  return new Intl.NumberFormat(info.locale ?? "en-ZA", {
    style: "currency",
    currency: info.code ?? "ZAR",
  }).format((amountInCents ?? 0) / 100);
}

export async function getProducts() {
  return {
    products: products.map(withFormattedPrices),
  };
}

export async function getProduct(productId) {
  const product = products.find((item) => item.id === productId);

  if (!product) {
    throw new Error("Product not found");
  }

  return withFormattedPrices(product);
}

export async function getProductQuantities({ product_ids: productIds = [] } = {}) {
  const variants = products
    .filter((product) => productIds.length === 0 || productIds.includes(product.id))
    .flatMap((product) =>
      product.variants.map((variant) => ({
        id: variant.id,
        inventory_quantity: variant.inventory_quantity,
      })),
    );

  return { variants };
}

export async function initializeCheckout() {
  return {
    url: `${window.location.origin}/checkout`,
  };
}
