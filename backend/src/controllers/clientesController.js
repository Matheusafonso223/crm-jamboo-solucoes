const db = require("../config/db");

const criarCliente = (req, res) => {
  const { nome, email, telefone, empresa } = req.body;

  if (!nome || !email) {
    return res.status(400).json({
      erro: "Nome e email são obrigatórios"
    });
  }

  const sql = `
    INSERT INTO clientes (nome, email, telefone, empresa)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [nome, email, telefone, empresa], (error, result) => {
    if (error) {
      console.error("Erro ao cadastrar cliente:", error);
      return res.status(500).json({
        erro: "Erro ao cadastrar cliente"
      });
    }

    res.status(201).json({
      mensagem: "Cliente cadastrado com sucesso",
      id: result.insertId
    });
  });
};

module.exports = {
  criarCliente
};

const listarClientes = (req, res) => {
  const sql = "SELECT * FROM clientes";

  db.query(sql, (error, results) => {
    if (error) {
      console.error("Erro ao buscar clientes:", error);
      return res.status(500).json({
        erro: "Erro ao buscar clientes"
      });
    }

    res.status(200).json(results);
  });
};

module.exports = {
  criarCliente,
  listarClientes
};

const atualizarCliente = (req, res) => {
  const { id } = req.params;
  const { nome, email, telefone, empresa } = req.body;

  const sql = `
    UPDATE clientes
    SET nome = ?, email = ?, telefone = ?, empresa = ?
    WHERE id = ?
  `;

  db.query(sql, [nome, email, telefone, empresa, id], (error, result) => {
    if (error) {
      console.error("Erro ao atualizar cliente:", error);
      return res.status(500).json({
        erro: "Erro ao atualizar cliente"
      });
    }

    res.status(200).json({
      mensagem: "Cliente atualizado com sucesso"
    });
  });
};

module.exports = {
  criarCliente,
  listarClientes,
  atualizarCliente
};

const deletarCliente = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM clientes WHERE id = ?";

  db.query(sql, [id], (error, result) => {
    if (error) {
      console.error("Erro ao deletar cliente:", error);
      return res.status(500).json({
        erro: "Erro ao deletar cliente"
      });
    }

    res.status(200).json({
      mensagem: "Cliente deletado com sucesso"
    });
  });
};

module.exports = {
  criarCliente,
  listarClientes,
  atualizarCliente,
  deletarCliente
};