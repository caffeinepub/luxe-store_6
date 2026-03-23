# Luxe Store

## Current State
New project. No existing backend or frontend code.

## Requested Changes (Diff)

### Add
- Full product catalog website for clothes and perfumes
- Admin content manager: add, edit, delete products (with image upload, name, category, price, description)
- Public storefront: homepage with hero, category browsing, featured products grid
- Product detail view
- Category filtering (Clothing, Perfumes)
- Authorization (admin login) to protect the content manager
- Blob storage for product images

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Select components: authorization, blob-storage
2. Generate Motoko backend: Product type (id, name, category, price, description, imageId), CRUD operations for products, admin-only write operations
3. Build frontend:
   - Public storefront: hero section, category tiles, product grid, product detail modal
   - Admin panel: login, product list, add/edit/delete product form with image upload
   - Category filter tabs (All, Clothing, Perfumes)
