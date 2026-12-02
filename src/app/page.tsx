"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { Package, Plus, Search, Pencil, Trash2, RefreshCw, Boxes, Tag, AlertCircle } from "lucide-react";
import { Produto, produtosApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle
} from "@/components/ui/dialog";

export default function Home() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");
  const [modalAberto, setModalAberto] = useState(false);
  const [produtoEditando, setProdutoEditando] = useState<Produto | null>(null);
  const [nome, setNome] = useState("");
  const [marca, setMarca] = useState("");

  const carregarProdutos = useCallback(async () => {
    setCarregando(true);
    setErro("");
    try {
      const dados = await produtosApi.listar();
      setProdutos(Array.isArray(dados) ? dados : []);
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível carregar os produtos.");
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => { void carregarProdutos(); }, [carregarProdutos]);

  const produtosFiltrados = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase("pt-BR");
    if (!termo) return produtos;
    return produtos.filter(p =>
      p.nome.toLocaleLowerCase("pt-BR").includes(termo) ||
      p.marca.toLocaleLowerCase("pt-BR").includes(termo) ||
      p.id.toLocaleLowerCase("pt-BR").includes(termo)
    );
  }, [produtos, busca]);

  function abrirNovo() {
    setProdutoEditando(null);
    setNome("");
    setMarca("");
    setErro("");
    setModalAberto(true);
  }

  function abrirEdicao(produto: Produto) {
    setProdutoEditando(produto);
    setNome(produto.nome);
    setMarca(produto.marca);
    setErro("");
    setModalAberto(true);
  }

  async function salvar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!nome.trim() || !marca.trim()) return;
    setSalvando(true);
    setErro("");
    try {
      const dados = { nome: nome.trim(), marca: marca.trim() };
      if (produtoEditando) await produtosApi.atualizar(produtoEditando.id, dados);
      else await produtosApi.criar(dados);
      setModalAberto(false);
      await carregarProdutos();
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível salvar o produto.");
    } finally {
      setSalvando(false);
    }
  }

  async function excluir(produto: Produto) {
    const confirmado = window.confirm(`Deseja realmente excluir "${produto.nome}"?`);
    if (!confirmado) return;
    setErro("");
    try {
      await produtosApi.excluir(produto.id);
      setProdutos(atual => atual.filter(p => p.id !== produto.id));
    } catch (e) {
      setErro(e instanceof Error ? e.message : "Não foi possível excluir o produto.");
    }
  }

  return (
    <main className="min-h-screen">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm"><Package size={23} /></div>
          <div><p className="text-lg font-bold tracking-tight">Product<span className="text-blue-600">Hub</span></p><p className="text-xs text-muted-foreground">API Client · MockAPI</p></div>
          <div className="ml-auto hidden items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 sm:flex"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Gerenciador de produtos</div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">Painel de controle</p><h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Produtos</h1><p className="mt-2 text-muted-foreground">Cadastre, consulte, edite e remova seus produtos.</p></div>
          <Button onClick={abrirNovo} className="shadow-sm"><Plus size={17} /> Novo produto</Button>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">Produtos cadastrados</span><Boxes className="text-blue-600" size={20} /></div><p className="mt-3 text-3xl font-bold">{produtos.length}</p></div>
          <div className="rounded-xl border bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><span className="text-sm text-muted-foreground">Marcas diferentes</span><Tag className="text-violet-600" size={20} /></div><p className="mt-3 text-3xl font-bold">{new Set(produtos.map(p => p.marca.toLocaleLowerCase("pt-BR"))).size}</p></div>
        </div>

        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
            <div><h2 className="font-semibold">Lista de produtos</h2><p className="text-sm text-muted-foreground">{produtosFiltrados.length} resultado(s)</p></div>
            <div className="flex gap-2">
              <div className="relative flex-1 sm:w-72"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} /><Input value={busca} onChange={e => setBusca(e.target.value)} placeholder="Buscar por nome ou marca..." className="pl-9" /></div>
              <Button variant="outline" size="icon" onClick={() => void carregarProdutos()} aria-label="Atualizar lista"><RefreshCw size={16} /></Button>
            </div>
          </div>

          {erro && <div className="mx-4 mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"><AlertCircle size={17} className="mt-0.5 shrink-0" />{erro}</div>}

          {carregando ? <div className="p-12 text-center text-sm text-muted-foreground">Carregando produtos...</div> :
            produtosFiltrados.length === 0 ? <div className="p-12 text-center"><div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100"><Package className="text-slate-500" /></div><p className="font-medium">Nenhum produto encontrado</p><p className="mt-1 text-sm text-muted-foreground">{busca ? "Tente outro termo de busca." : "Comece adicionando seu primeiro produto."}</p></div> :
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted-foreground"><tr><th className="px-5 py-3 font-semibold">ID</th><th className="px-5 py-3 font-semibold">Nome</th><th className="px-5 py-3 font-semibold">Marca</th><th className="px-5 py-3 text-right font-semibold">Ações</th></tr></thead>
                <tbody className="divide-y">
                  {produtosFiltrados.map(produto => <tr key={produto.id} className="transition-colors hover:bg-slate-50/80">
                    <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-muted-foreground">{produto.id}</td>
                    <td className="whitespace-nowrap px-5 py-4 font-medium">{produto.nome}</td>
                    <td className="whitespace-nowrap px-5 py-4"><span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">{produto.marca}</span></td>
                    <td className="whitespace-nowrap px-5 py-4"><div className="flex justify-end gap-1"><Button variant="ghost" size="icon" onClick={() => abrirEdicao(produto)} aria-label={`Editar ${produto.nome}`}><Pencil size={16} /></Button><Button variant="ghost" size="icon" onClick={() => void excluir(produto)} aria-label={`Excluir ${produto.nome}`} className="text-red-600 hover:bg-red-50 hover:text-red-700"><Trash2 size={16} /></Button></div></td>
                  </tr>)}
                </tbody>
              </table>
            </div>}
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">Dados armazenados no MockAPI · Operações REST</p>
      </section>

      <Dialog open={modalAberto} onOpenChange={setModalAberto}>
        <DialogContent>
          <DialogHeader><DialogTitle>{produtoEditando ? "Editar produto" : "Novo produto"}</DialogTitle><DialogDescription>{produtoEditando ? "Altere os dados do produto selecionado." : "Preencha os campos para cadastrar um produto."}</DialogDescription></DialogHeader>
          <form onSubmit={salvar} className="space-y-4">
            <div className="space-y-2"><Label htmlFor="nome">Nome do produto</Label><Input id="nome" value={nome} onChange={e => setNome(e.target.value)} placeholder="Ex.: Smartphone Galaxy" required maxLength={100} /></div>
            <div className="space-y-2"><Label htmlFor="marca">Marca</Label><Input id="marca" value={marca} onChange={e => setMarca(e.target.value)} placeholder="Ex.: Samsung" required maxLength={80} /></div>
            {erro && <p className="text-sm text-red-600">{erro}</p>}
            <div className="flex justify-end gap-2 pt-2"><Button type="button" variant="outline" onClick={() => setModalAberto(false)}>Cancelar</Button><Button type="submit" disabled={salvando || !nome.trim() || !marca.trim()}>{salvando ? "Salvando..." : produtoEditando ? "Salvar alterações" : "Cadastrar produto"}</Button></div>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}
