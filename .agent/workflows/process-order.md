---
description: How to process a customer order
---

# Workflow: Process an Order

Follow these steps to process a customer's order from payment to delivery.

## 1. Receive Notification [ ]
- [ ] Check email for new purchase alerts ("Novo Pedido na Di Fatima!").

## 2. Access Admin Panel [ ]
Navigate to: `https://www.difatima.com.br/admin/pedidos`
- [ ] Locate the order mentioned in the notification.

## 3. Verify Payment [ ]
Check the payment status tag:
- 🟢 **Paid** (Pago): Proceed to the next step.
- 🟡 **Pending** (Pendente): Wait. The customer might still pay the PIX or the card is still processing. You can contact them after 24h if it remains pending.
- 🔴 **Failed** (Falhou): Contact customer to offer assistance.

## 4. Prepare Shipment [ ]
- [ ] **Separate products:** Pick the exact items from stock.
- [ ] **Package items:** Wrap them beautifully (tissue paper, Di Fatima sticker, thank you note).
- [ ] **Calculate actual shipping:** Weigh the final package. If the size/weight drastically changed and Correios charges more than the estimate, evaluate absorbing the cost or (rarely) courteously notifying the customer via WhatsApp.

### WhatsApp Template (If needed)
> "Olá [Nome], tudo bem? Aqui é da Di Fátima! Seu pedido #[Pedido] já está sendo embalado com muito carinho. Tivemos uma pequena atualização no envio, mas não se preocupe..."

## 5. Ship via Correios [ ]
- [ ] Take the package to the nearest Post Office (Correios).
- [ ] Pay for the shipment and get the **Tracking Code (Código de Rastreio)**.

## 6. Update Order [ ]
Return to the admin panel (`/admin/pedidos/[id]`):
- [ ] Change the order status to **"Enviado"** (Shipped).
- [ ] Enter the **Tracking Code** in the provided field.
- [ ] Click Save. The system will automatically email the customer with the tracking info!

## 7. Follow Up [ ]
- [ ] Every couple of days, check the tracking status.
- [ ] Once Correios marks it as delivered, change the order status to **"Entregue"** (Delivered).

### Handling Returns
If the customer wants a return, guide them to send the product back. Once received in perfect condition, process the refund via Stripe Dashboard and mark the order as **"Devolvido"**.
