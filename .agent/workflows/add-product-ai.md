---
description: How to process a new product with AI-optimized photography and register it
---

# Workflow: Add Product with AI Photography

This workflow processes a user-provided product photo using the `fotografia-produtos` skill, and then creates or updates the product in the system.

## Trigger & Inputs
**Required:**
1. Actionable photo of the product (can be amateur/low-quality)
2. `Nome`: Product name
3. `Categoria`: One of the supported categories (brincos, colares, aneis, pulseiras, conjuntos-joias, vestidos, blusas, calcas, conjuntos-roupas)
4. `Preço`: Product price in BRL
5. `Descrição`: Exact text provided by the user

**Optional:**
- Weight, Dimensions, Colors, Materials, Sizes, etc.

## Steps

### Step 1: Process Image via AI [ ]
1. Use the specific prompt for the requested `Categoria` found in `.agent/skills/fotografia-produtos/prompts/`.
2. Generate an optimized version of the provided photo.
    - Ensure strict adherence to the prompt details (white/light grey background, centered, high quality).
3. Save the resulting image to the local public assets directory or prepare it for upload.

### Step 2: Register Product Internally [ ]
1. Create/Update the product entry in the database (or internal system/mock system, depending on setup).
2. Use the **exact descriptions** provided by the user. Do not invent details.
3. Attach the newly generated optimized photo.
4. If optional fields (weight, sizes, etc.) were missing in the input, proceed normally leaving them empty or using default minimums. 

### Step 3: Update Site [ ]
1. Ensure the new internal record is published to the live/local site.
2. Verify that the correct optimized image displays on the frontend.
