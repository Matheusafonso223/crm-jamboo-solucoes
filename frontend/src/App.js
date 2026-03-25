import { useEffect, useState } from "react";
import "./App.css";
import api from "./services/api";
import FormCliente from "./components/FormCliente";
import ListaClientes from "./components/ListaClientes";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [clientes, setClientes] = useState([]);
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    empresa: ""
  });
  const [editandoId, setEditandoId] = useState(null);
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [deletandoId, setDeletandoId] = useState(null);
  async function buscarClientes() {
    try {
      const response = await api.get("/clientes");
      setClientes(response.data);
    } catch (error) {
      console.error("Erro ao buscar clientes:", error);
    }
  }

  useEffect(() => {
    buscarClientes();
  }, []);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setCarregando(true);

    try {
      if (editandoId) {
        await api.put(`/clientes/${editandoId}`, form);
        toast.success("Cliente atualizado com sucesso!");
        setEditandoId(null);
      } else {
        await api.post("/clientes", form);
        toast.success("Cliente cadastrado com sucesso!");
      }

      setForm({
        nome: "",
        email: "",
        telefone: "",
        empresa: ""
      });

      await buscarClientes();
    } catch (error) {
      console.error("Erro ao salvar cliente:", error);
      toast.error("Erro ao salvar cliente.");
    } finally {
      setCarregando(false);
    }
  }

  function editarCliente(cliente) {
    setCarregando(false);

    setForm({
      nome: cliente.nome,
      email: cliente.email,
      telefone: cliente.telefone || "",
      empresa: cliente.empresa || ""
    });

    setEditandoId(cliente.id);
  }

  async function deletarCliente(id) {
  const confirmar = window.confirm("Tem certeza que deseja deletar este cliente?");

  if (!confirmar) return;

  setDeletandoId(id);

  try {
    await api.delete(`/clientes/${id}`);
    await buscarClientes();
    toast.success("Cliente deletado com sucesso!");
  } catch (error) {
    console.error("Erro ao deletar cliente:", error);
    toast.error("Erro ao deletar cliente.");
  } finally {
    setDeletandoId(null);
  }
}

  const clientesFiltrados = clientes.filter((cliente) =>
    cliente.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="container">
      <div className="topo">
        <div className="titulos">
          <h1>Jamboo Soluções</h1>
          <p className="subtitulo">CRM - Sistema de gestão de clientes</p>
        </div>

        <div className="badge">{clientes.length} cliente(s)</div>
      </div>

      <div className="grid">
        <FormCliente
          form={form}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          editandoId={editandoId}
          carregando={carregando}
        />

        <ListaClientes
          clientesFiltrados={clientesFiltrados}
          busca={busca}
          setBusca={setBusca}
          editarCliente={editarCliente}
          deletarCliente={deletarCliente}
          deletandoId={deletandoId}
        />
      </div>

      <ToastContainer />
    </div>
  );
}

export default App;