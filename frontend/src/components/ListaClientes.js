import CardCliente from "./CardCliente";

function ListaClientes({
  clientesFiltrados,
  busca,
  setBusca,
  editarCliente,
  deletarCliente,
  deletandoId,  

}) {
  return (
    <div className="card">
      <div className="lista-topo">
        <h2>Clientes cadastrados</h2>
        <span className="contador">{clientesFiltrados.length} resultado(s)</span>
      </div>

      <input
        className="busca"
        type="text"
        placeholder="Buscar cliente pelo nome..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      {clientesFiltrados.length === 0 ? (
        <p className="vazio">Nenhum cliente encontrado.</p>
      ) : (
        clientesFiltrados.map((cliente) => (
          <CardCliente
            key={cliente.id}
            cliente={cliente}
            editarCliente={editarCliente}
            deletarCliente={deletarCliente}
            deletandoId={deletandoId}
          />
        ))
      )}
    </div>
  );
}

export default ListaClientes;