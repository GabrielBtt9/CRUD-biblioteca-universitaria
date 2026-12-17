import React, { useEffect, useState } from 'react';
import {
  Card,
  Form,
  Input,
  Button,
  Table,
  Space,
  Popconfirm,
  Row,
  Col,
  message,
} from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { alunosDAO } from '../dao/alunosDAO';

export default function AlunosPage() {
  const [form] = Form.useForm();
  const [alunos, setAlunos] = useState([]);
  const [editId, setEditId] = useState(null);

  const carregar = () => setAlunos(alunosDAO.listar());
  useEffect(() => {
    carregar();
  }, []);

  const onFinish = (values) => {
    if (editId) {
      alunosDAO.atualizar(editId, values);
      message.success('Aluno atualizado!');
    } else {
      alunosDAO.salvar(values);
      message.success('Aluno cadastrado!');
    }
    form.resetFields();
    setEditId(null);
    carregar();
  };

  const editar = (aluno) => {
    setEditId(aluno.id);
    form.setFieldsValue(aluno);
  };

  const excluir = (id) => {
    alunosDAO.excluir(id);
    message.success('Aluno excluído!');
    carregar();
  };

  const colunas = [
    { title: 'Nome', dataIndex: 'nome', key: 'nome' },
    { title: 'Matrícula', dataIndex: 'matricula', key: 'matricula' },
    { title: 'Curso', dataIndex: 'curso', key: 'curso' },
    {
      title: 'Ações',
      key: 'acoes',
      render: (_, r) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => editar(r)} />
          <Popconfirm title="Excluir aluno?" onConfirm={() => excluir(r.id)}>
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <Card title={editId ? 'Editar Aluno' : 'Cadastrar Aluno'}>
        <Form form={form} layout="vertical" onFinish={onFinish}>
          <Row gutter={16}>
            <Col xs={24} sm={10}>
              <Form.Item label="Nome" name="nome" rules={[{ required: true }]}>
                <Input placeholder="Nome completo" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={6}>
              <Form.Item
                label="Matrícula"
                name="matricula"
                rules={[{ required: true }]}
              >
                <Input placeholder="Ex: 202600123" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8}>
              <Form.Item
                label="Curso"
                name="curso"
                rules={[{ required: true }]}
              >
                <Input placeholder="Ex: Engenharia de Software" />
              </Form.Item>
            </Col>
          </Row>
          <Space>
            <Button type="primary" htmlType="submit">
              {editId ? 'Salvar Alterações' : 'Cadastrar'}
            </Button>
            {editId && (
              <Button
                onClick={() => {
                  setEditId(null);
                  form.resetFields();
                }}
              >
                Cancelar
              </Button>
            )}
          </Space>
        </Form>
      </Card>

      <Card title="Alunos Cadastrados">
        <Table
          rowKey="id"
          columns={colunas}
          dataSource={alunos}
          pagination={{ pageSize: 5 }}
          scroll={{ x: 'max-content' }}
        />
      </Card>
    </Space>
  );
}
