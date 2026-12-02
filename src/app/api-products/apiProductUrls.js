// Dummy Know More / Product URLs per endpoint — replace with your actual URLs later
export const KNOW_MORE_URLS = {
  // Example: 'mobile-silent-verification': 'https://digitalrakshak.io/products/mobile-silent-verification',
};

export function getKnowMoreUrl(endpointId) {
  return `${process.env.NEXT_PUBLIC_COM_WEBSITE_URL}/${endpointId}`;
}