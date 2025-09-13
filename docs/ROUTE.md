# 🛍️ E-Commerce API Routes (Complete CRUD)

This document lists RESTful API endpoints for the e-commerce application.  
Endpoints are grouped by resource — public and admin actions are indicated. Use authentication (JWT/session) for protected routes and RBAC for admin-only actions.

---

## 🔑 Quick Notes
- Replace `:id` with resource ID.  
- Use query params for lists: `?page=1&limit=20&sort=price_asc&q=shirt&category=5&brand=3&price_min=100&price_max=200&in_stock=true`.  
- Admin endpoints are prefixed with `/api/admin` (recommended).  
- Use HTTPS in production. Protect write endpoints with authentication & authorization.  
- Soft delete pattern recommended: `DELETE` = soft, `POST /:id/restore` = restore, `DELETE /:id/permanent` = hard delete.

---

## 📦 Products
| Method | Endpoint | Description |
|---|---:|---|
| GET | `/api/products` | List products (filters, pagination, sort) |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/admin/products` | **Create product** (admin) |
| PUT | `/api/admin/products/:id` | **Replace product** (admin) |
| PATCH | `/api/admin/products/:id` | **Update product** (admin, partial) |
| DELETE | `/api/admin/products/:id` | **Soft-delete product** (admin) |
| POST | `/api/admin/products/:id/restore` | Restore soft-deleted product |
| DELETE | `/api/admin/products/:id/permanent` | Hard delete (admin) |
| POST | `/api/admin/products/bulk` | Bulk create/update products (admin) |
| PUT | `/api/admin/products/bulk` | Bulk update (admin) |
| DELETE | `/api/admin/products/bulk` | Bulk delete (admin) |
| GET | `/api/products/:id/stock` | Get stock info |
| PUT | `/api/admin/products/:id/stock` | Update stock (admin) |

---

## 🗂️ Categories & Brands & Attributes
| Method | Endpoint | Description |
|---|---:|---|
| GET | `/api/categories` | List categories |
| GET | `/api/categories/:id` | Category details |
| POST | `/api/admin/categories` | Create category (admin) |
| PUT/PATCH | `/api/admin/categories/:id` | Update category |
| DELETE | `/api/admin/categories/:id` | Delete category |
| GET | `/api/brands` | List brands |
| POST | `/api/admin/brands` | Create brand |
| ... | `/api/admin/brands/:id` | CRUD for brand (similar to categories) |
| GET | `/api/attributes` | List attributes (size, color...) |
| POST | `/api/admin/attributes` | Create attribute |
| ... | `/api/admin/attributes/:id` | CRUD for attribute & values |

---

## 🖼️ Media (Images / Files)
| Method | Endpoint | Description |
|---|---:|---|
| POST | `/api/media` | Upload file (image) |
| GET | `/api/media` | List uploaded media |
| GET | `/api/media/:id` | Get media metadata |
| DELETE | `/api/media/:id` | Delete media |
| POST | `/api/media/bulk` | Bulk upload/delete (admin) |

---

## 👤 Auth & Users
| Method | Endpoint | Description |
|---|---:|---|
| POST | `/api/auth/signup` | Signup |
| POST | `/api/auth/login` | Login (returns token/session) |
| POST | `/api/auth/logout` | Logout |
| POST | `/api/auth/refresh` | Refresh token |
| GET | `/api/users/me` | Get profile (auth) |
| PUT/PATCH | `/api/users/me` | Update profile |
| PUT | `/api/users/me/change-password` | Change password |
| POST | `/api/auth/forgot-password` | Request reset |
| POST | `/api/auth/reset-password` | Reset password (token) |
| GET | `/api/admin/users` | List users (admin) |
| POST | `/api/admin/users` | Create user (admin) |
| GET | `/api/admin/users/:id` | Get user (admin) |
| PUT/PATCH | `/api/admin/users/:id` | Update user (admin) |
| DELETE | `/api/admin/users/:id` | Delete user (admin) |

---

## 🏠 Addresses (User's address book)
| Method | Endpoint | Description |
|---|---:|---|
| GET | `/api/users/me/addresses` | List my addresses |
| POST | `/api/users/me/addresses` | Add new address |
| GET | `/api/users/me/addresses/:id` | Get address |
| PUT/PATCH | `/api/users/me/addresses/:id` | Update address |
| DELETE | `/api/users/me/addresses/:id` | Delete address |
| PUT | `/api/users/me/addresses/:id/default` | Set default address |

---

## 🛒 Cart (as resource: cart items)
| Method | Endpoint | Description |
|---|---:|---|
| GET | `/api/cart` | Get current cart (user/session) |
| POST | `/api/cart/items` | Add item to cart `{ productId, qty, variantId }` |
| PUT/PATCH | `/api/cart/items/:id` | Update cart item quantity/options |
| DELETE | `/api/cart/items/:id` | Remove cart item |
| POST | `/api/cart/clear` | Clear cart |
| POST | `/api/cart/apply-coupon` | Apply coupon to cart |
| POST | `/api/cart/merge` | Merge guest cart into user cart (on login) |

---

## ❤️ Wishlist
| Method | Endpoint | Description |
|---|---:|---|
| GET | `/api/wishlist` | Get wishlist (user) |
| POST | `/api/wishlist` | Add to wishlist `{ productId }` |
| DELETE | `/api/wishlist/:id` | Remove from wishlist |

---

## ✍️ Reviews & Ratings
| Method | Endpoint | Description |
|---|---:|---|
| GET | `/api/products/:id/reviews` | List reviews for product |
| POST | `/api/products/:id/reviews` | Add review (auth) `{ rating, title, body }` |
| GET | `/api/reviews/:id` | Get single review |
| PUT/PATCH | `/api/reviews/:id` | Update review (author/admin) |
| DELETE | `/api/reviews/:id` | Delete review (author/admin) |
| POST | `/api/admin/reviews/bulk` | Bulk moderate/delete reviews (admin) |

---

## 🎟️ Coupons & Discounts
| Method | Endpoint | Description |
|---|---:|---|
| GET | `/api/coupons` | List coupons (admin/public filter) |
| POST | `/api/admin/coupons` | Create coupon (admin) |
| PUT/PATCH | `/api/admin/coupons/:id` | Update coupon |
| DELETE | `/api/admin/coupons/:id` | Delete coupon |
| POST | `/api/coupons/validate` | Validate coupon for cart `{ code, cartTotal }` |

---

## 🚚 Shipping Methods & Rates
| Method | Endpoint | Description |
|---|---:|---|
| GET | `/api/shipping-methods` | List shipping methods & rates |
| POST | `/api/admin/shipping-methods` | Create shipping method (admin) |
| PUT | `/api/admin/shipping-methods/:id` | Update shipping method |
| DELETE | `/api/admin/shipping-methods/:id` | Delete shipping method |
| POST | `/api/shipping/calculate` | Calculate shipping for cart/address |

---

## 💳 Payments & Webhooks
| Method | Endpoint | Description |
|---|---:|---|
| POST | `/api/payments/create` | Create payment session (gateway) |
| POST | `/api/payments/verify` | Verify payment (gateway callback) |
| GET | `/api/payments/success` | Redirect after success (frontend) |
| GET | `/api/payments/failure` | Redirect on failure |
| POST | `/api/webhooks/payments` | Webhook endpoint for gateway notifications |
| GET | `/api/admin/payments` | Admin: list payments |

---

## 🧾 Orders (user + admin)
| Method | Endpoint | Description |
|---|---:|---|
| POST | `/api/orders` | **Create order / checkout** (from cart) |
| GET | `/api/orders` | Get my orders (auth) |
| GET | `/api/orders/:id` | Get order details (auth) |
| GET | `/api/orders/:id/track` | Track order status |
| DELETE | `/api/orders/:id` | Cancel order (if eligible) |
| GET | `/api/admin/orders` | Admin: list all orders |
| GET | `/api/admin/orders/:id` | Admin: order details |
| PUT/PATCH | `/api/admin/orders/:id/status` | Update status (processing, shipped, delivered, refunded) |
| POST | `/api/admin/orders/:id/ship` | Mark shipped / add tracking number |
| POST | `/api/admin/orders/:id/refund` | Issue refund (admin) |
| GET | `/api/admin/orders/:id/invoice` | Generate/download invoice (PDF) |

---

## 🔔 Notifications / Emails / SMS
| Method | Endpoint | Description |
|---|---:|---|
| POST | `/api/notifications/email` | Send transactional email (internal/admin) |
| POST | `/api/notifications/sms` | Send SMS (order updates) |
| GET | `/api/users/me/notifications` | User notifications list |
| PUT | `/api/users/me/notifications/:id/read` | Mark notification read |

---

## 📊 Admin / Analytics
| Method | Endpoint | Description |
|---|---:|---|
| GET | `/api/admin/analytics/sales` | Sales reports (range) |
| GET | `/api/admin/analytics/top-products` | Top selling products |
| GET | `/api/admin/analytics/customers` | Customer reports |

---

## ⚙️ Utility & Misc
| Method | Endpoint | Description |
|---|---:|---|
| GET | `/api/config` | Public site config (currencies, supported methods) |
| GET | `/api/health` | Health check |
| POST | `/api/import/products` | CSV import (admin) |
| GET | `/api/export/orders` | Export orders CSV (admin) |

---

## ✅ Example Payloads

**Create Product (admin)**
```json
POST /api/admin/products
{
  "title": "Classic T-Shirt",
  "slug": "classic-tshirt",
  "description": "100% cotton",
  "price": 499,
  "salePrice": 399,
  "sku": "TSHIRT-001",
  "brandId": 3,
  "categoryIds": [1, 5],
  "attributes": [{ "attrId": 1, "value": "M" }, { "attrId": 2, "value": "Black" }],
  "images": [123, 124],        // media IDs
  "stock": 150,
  "isActive": true
}
