function FormCliente({
  form,
  handleChange,
  handleSubmit,
  editandoId,
  carregando
}) {
  return (
    <div className="card">
      <h2>{editandoId ? "Editar cliente" : "Cadastrar cliente"}</h2>

      <form onSubmit={handleSubmit} className="formulario">
        <input
          type="text"
          name="nome"
          placeholder="Nome"
          value={form.nome}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="E-mail"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="telefone"
          placeholder="Telefone"
          value={form.telefone}
          onChange={handleChange}
        />

        <input
          type="text"
          name="empresa"
          placeholder="Empresa"
          value={form.empresa}
          onChange={handleChange}
        />

        <button type="submit" disabled={carregando}>
          {carregando
            ? "Salvando..."
            : editandoId
            ? "Atualizar Cliente"
            : "Cadastrar Cliente"}
        </button>
      </form>
    </div>
  );
}

export default FormCliente;