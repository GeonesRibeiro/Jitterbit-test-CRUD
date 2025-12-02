import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

const mapIncomingToOrder = (body) => {
    const mapped = {
        orderId: body.numeroPedido,
        value: body.valorTotal,
        creationDate: body.dataCriacao ? new Date(body.dataCriacao) : new Date(),
        items: Array.isArray(body.items) ? body.items.map(i => ({
            productId: Number(i.idItem),
            quantity: Number(i.quantidadeItem),
            price: Number(i.valorItem),
        })) : [],
    };
    return mapped;
};

// Create order
router.post('/order', async (req, res) => {
    try {
        const mapped = mapIncomingToOrder(req.body);
        const order = new Order(mapped);
        const saved = await order.save();
        res.status(201).json({ message: 'Order criada com sucesso', order: saved });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ error: 'OrderId já existe' });
        }
        console.error(err);
        res.status(500).json({ error: 'Erro ao criar order' });
    }
});

// List all orders
router.get('/order/list', async (req, res) => {
    try {
        const orders = await Order.find().sort({ creationDate: -1 });
        res.json(orders);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erro ao listar orders' });
    }
});

// Get order by orderId
router.get('/order/:orderId', async (req, res) => {
    try {
        const { orderId } = req.params;
        const order = await Order.findOne({ orderId });
        if (!order) return res.status(404).json({ error: 'Order não encontrada' });
        res.json(order);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erro ao buscar order' });
    }
});

// Update order by orderId
router.put('/order/:orderId', async (req, res) => {
    try {
        const { orderId } = req.params;
        const mapped = mapIncomingToOrder(req.body);
        const updated = await Order.findOneAndUpdate({ orderId }, mapped, { new: true });
        if (!updated) return res.status(404).json({ error: 'Order não encontrada' });
        res.json({ message: 'Order atualizada com sucesso', order: updated });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erro ao atualizar order' });
    }
});

// Delete order by orderId
router.delete('/order/:orderId', async (req, res) => {
    try {
        const { orderId } = req.params;
        const deleted = await Order.findOneAndDelete({ orderId });
        if (!deleted) return res.status(404).json({ error: 'Order não encontrada' });
        res.json({ message: 'Order deletada com sucesso', order: deleted });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Erro ao deletar order' });
    }
});

export default router;