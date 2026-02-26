---
description: How to add a new product to the Di Fatima E-commerce store
---

# Workflow: Add a New Product

Follow these steps to successfully add a new product (clothing or jewelry) to the Di Fatima store.

## 1. Prepare Product [ ]
Before touching the system, ensure you have everything ready:
- [ ] **Take photos:** Ensure good lighting and a clean white (or light, elegant) background. The first photo should be the most attractive one.
- [ ] **Weigh product + packaging:** Weigh the item exactly as it will be shipped, in grams.
- [ ] **Measure packaging dimensions (cm):** Measure the Length, Width, and Height of the shipping box/bag.
  > **Note**: Correios requires minimums: Length=15cm, Width=10cm, Height=1cm.
- [ ] **Write description:** Draft an elegant, inviting description highlighting the material, fit, and occasion.

## 2. Access Admin Panel [ ]
Navigate to: `https://www.difatima.com.br/admin/produtos/novo`
(Locally: `http://localhost:3000/admin/produtos/novo`)

## 3. Fill the Form [ ]
Carefully enter the details:
- [ ] **Product Name:** Descriptive and elegant (e.g., "Vestido Longo Flor de Lótus").
- [ ] **Category:** Select appropriately (Vestidos, Blusas, Brincos, etc.).
- [ ] **Price (BRL):** E.g., `159.90`.
- [ ] **Weight (g):** E.g., `350`.
- [ ] **Dimensions (cm):** E.g., `L: 20`, `W: 15`, `H: 5`.
- [ ] **Initial Stock:** Enter the number of items available.
- [ ] **Images:** Upload your optimized photos (max 5MB each). The first one will be the "capa".
- [ ] **Description:** Paste your text.

## 4. Save Product [ ]
Click the **"Salvar Produto"** button. Wait for the success confirmation.

## 5. Test in Public Store [ ]
Always verify how the customer will see it:
- [ ] View the new product page on the live website.
- [ ] Check if the photos look sharp and correctly proportioned.
- [ ] Test the **"Adicionar à Sacola"** (Add to Cart) button.
- [ ] Enter a CEP in the shipping calculator on the product page to verify the weight/dimension data is working with Correios.

### Tips
- **Mistakes?** You can easily edit a product by going to `/admin/produtos` and clicking the "Editar" pencil icon.
- **Photos:** Try compressing photos using tools like TinyPNG before uploading to ensure the site stays fast.
