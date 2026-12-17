const CHAVE = 'bib_autores';

export const autoresDAO = {
  listar: () => JSON.parse(localStorage.getItem(CHAVE) || '[]'),
  salvar: (autor) => {
    const lista = autoresDAO.listar();
    const novo = { ...autor, id: Date.now().toString(36) };
    lista.push(novo);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
    return novo;
  },
  atualizar: (id, dados) => {
    const lista = autoresDAO
      .listar()
      .map((a) => (a.id === id ? { ...dados, id } : a));
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
  excluir: (id) => {
    const lista = autoresDAO.listar().filter((a) => a.id !== id);
    localStorage.setItem(CHAVE, JSON.stringify(lista));
  },
};
