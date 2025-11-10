const API_CONFIG = {
  BASE_URL: 'http://localhost:5000/api',
  SIMULATE_API: true,
  TIMEOUT: 30000,
  ENDPOINTS: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    REFRESH: '/auth/refresh',
    UPDATE_PROFILE: '/auth/profile',
    CHANGE_PASSWORD: '/auth/password',
    
    PRODUCTS: '/products',
    PRODUCT_BY_ID: '/products/:id',
    PRODUCTS_BY_CATEGORY: '/products/category/:category',
    SEARCH_PRODUCTS: '/products/search',
    
    CART: '/cart',
    ADD_TO_CART: '/cart/add',
    UPDATE_CART_ITEM: '/cart/update/:itemId',
    REMOVE_FROM_CART: '/cart/remove/:itemId',
    CLEAR_CART: '/cart/clear',
    
    ORDERS: '/orders',
    ORDER_BY_ID: '/orders/:id',
    CANCEL_ORDER: '/orders/:id/cancel',
    ADMIN_ORDERS: '/admin/orders',
    UPDATE_ORDER_STATUS: '/admin/orders/:id/status',
    
    CREATE_PAYMENT_INTENT: '/payment/create-intent',
    PAYMENT_WEBHOOK: '/payment/webhook',
    PAYMENT_CONFIG: '/payment/config',
    
    PRODUCT_REVIEWS: '/reviews/product/:productId',
    CREATE_REVIEW: '/reviews',
    UPDATE_REVIEW: '/reviews/:id',
    DELETE_REVIEW: '/reviews/:id',
    MARK_HELPFUL: '/reviews/:id/helpful',
    
    WISHLIST: '/wishlist',
    ADD_TO_WISHLIST: '/wishlist/add/:productId',
    REMOVE_FROM_WISHLIST: '/wishlist/remove/:productId',
    
    ADDRESSES: '/addresses',
    UPDATE_ADDRESS: '/addresses/:id',
    DELETE_ADDRESS: '/addresses/:id',
    SET_DEFAULT_ADDRESS: '/addresses/:id/default'
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = API_CONFIG;
}