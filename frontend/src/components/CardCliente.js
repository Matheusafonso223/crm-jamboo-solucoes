function CardCliente({ cliente, editarCliente, deletarCliente,deletando }) {
  return (
    <div className="card-cliente">
      <h3>{cliente.nome}</h3>
      <p><strong>Email:</strong> {cliente.email}</p>
      <p><strong>Telefone:</strong> {cliente.telefone}</p>
      <p><strong>Empresa:</strong> {cliente.empresa}</p>

      <div className="acoes">
        <button
          type="button"
          className="btn-editar"
          onClick={() => editarCliente(cliente)}
          disabled={deletando === cliente.id}
        >
          {deletando === cliente.id ? "Deletando" : "Deletar"}
          Editar
        </button>

        <button
          type="button"
          className="btn-deletar"
          onClick={() => deletarCliente(cliente.id)}
        >
          Deletar
        </button>
      </div>
    </div>
  );
}

export default CardCliente;