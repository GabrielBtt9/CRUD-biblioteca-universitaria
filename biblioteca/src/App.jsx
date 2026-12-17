import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useLocation,
} from 'react-router-dom';
import { Layout, Menu } from 'antd';
import {
  BookOutlined,
  EditOutlined,
  UserOutlined,
  SwapOutlined,
  BarChartOutlined,
} from '@ant-design/icons';

import AutoresPage from './pages/AutoresPage';
import LivrosPage from './pages/LivrosPage';
import AlunosPage from './pages/AlunosPage';
import EmprestimosPage from './pages/EmprestimosPage';
import RelatorioPage from './pages/RelatorioPage';

const { Header, Content, Footer } = Layout;

function AppLayout() {
  const location = useLocation();
  const items = [
    {
      key: '/autores',
      icon: <EditOutlined />,
      label: <Link to="/autores">Autores</Link>,
    },
    {
      key: '/livros',
      icon: <BookOutlined />,
      label: <Link to="/livros">Livros</Link>,
    },
    {
      key: '/alunos',
      icon: <UserOutlined />,
      label: <Link to="/alunos">Alunos</Link>,
    },
    {
      key: '/emprestimos',
      icon: <SwapOutlined />,
      label: <Link to="/emprestimos">Empréstimos</Link>,
    },
    {
      key: '/relatorio',
      icon: <BarChartOutlined />,
      label: <Link to="/relatorio">Relatório</Link>,
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            color: '#fff',
            fontWeight: 700,
            fontSize: 18,
            whiteSpace: 'nowrap',
          }}
        >
          Biblioteca Universitária
        </div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={items}
          style={{ minWidth: 500, justifyContent: 'flex-end' }}
        />
      </Header>

      <Content
        style={{
          padding: '24px 48px',
          maxWidth: 1100,
          width: '100%',
          margin: '0 auto',
        }}
      >
        <Routes>
          <Route path="/" element={<Navigate to="/autores" replace />} />
          <Route path="/autores" element={<AutoresPage />} />
          <Route path="/livros" element={<LivrosPage />} />
          <Route path="/alunos" element={<AlunosPage />} />
          <Route path="/emprestimos" element={<EmprestimosPage />} />
          <Route path="/relatorio" element={<RelatorioPage />} />
        </Routes>
      </Content>

      <Footer style={{ textAlign: 'center' }}>
        Sistema de Biblioteca Universitária
      </Footer>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
