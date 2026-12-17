const CHAVE = 'bib_livros';

export const livrosDAO = {
  listar: () => JSON.parse(localStorage.getItem(CHAVE) || '[]'),
  salvar: (livro) => {
    const lista = livrosDAO.listar();
    const novo = { ...livro, id: Date.now().toString(36) };
    lista.push(novo);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
    return novo;
  },
  atualizar: (id, dados) => {
    const lista = livrosDAO
      .listar()
      .map((l) => (l.id === id ? { ...dados, id } : l));
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
  excluir: (id) => {
    const lista = livrosDAO.listar().filter((l) => l.id !== id);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
};
