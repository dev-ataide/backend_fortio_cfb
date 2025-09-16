const db = require("../config/firebase");
const clientesCollection = db.collection("clientes");

exports.criarCliente = async (req, res) => {
  try {
    const data = req.body;
    const clienteRef = await clientesCollection.add(data);
    res.status(201).json({ id: clienteRef.id, ...data });
  } catch (error) {
    res.status(500).json({ error: "Erro ao cadastrar cliente" });
  }
};

exports.listarClientes = async (req, res) => {
  try {
    const snapshot = await clientesCollection.get();
    const clientes = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: "Erro ao listar clientes" });
  }
};


exports.getClientePorId = async (req, res) => {
  try {
    const doc = await clientesCollection.doc(req.params.id).get();
    if (!doc.exists) {
      return res.status(404).json({ error: "Cliente não encontrado" });
    }
    res.json({ id: doc.id, ...doc.data() });
  } catch (error) {
    res.status(500).json({ error: "Erro ao buscar cliente" });
  }
};

exports.deletarCliente = async (req, res) => {
  try {
    await clientesCollection.doc(req.params.id).delete();
    res.json({ message: "Cliente deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ error: "Erro ao deletar cliente" });
  }
};
