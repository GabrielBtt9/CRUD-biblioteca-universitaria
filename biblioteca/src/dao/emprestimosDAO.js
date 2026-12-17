const CHAVE = 'bib_emprestimos';

export const emprestimosDAO = {
  listar: () => JSON.parse(localStorage.getItem(CHAVE) || '[]'),
  salvar: (emprestimo) => {
    const lista = emprestimosDAO.listar();
    const novo = { ...emprestimo, id: Date.now().toString(36) };
    lista.push(novo);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
    return novo;
  },
  atualizar: (id, dados) => {
    const lista = emprestimosDAO
      .listar()
      .map((e) => (e.id === id ? { ...dados, id } : e));
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
  excluir: (id) => {
    const lista = emprestimosDAO.listar().filter((e) => e.id !== id);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
};
