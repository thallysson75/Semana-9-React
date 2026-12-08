import Card from './components/Card.jsx'
import Button from './components/Button.jsx'
import Badge from './components/Badge.jsx'
import Input from './components/Input.jsx'
import Alert from './components/Alert.jsx'

function App() {
  return (
    <>
      <header className="bg-slate-900 p-6 text-center text-white">
        <h1 className="text-2xl font-bold">Biblioteca UI</h1>
      </header>
      <main className="mx-auto max-w-xl space-y-4 p-4">
        <Card titulo="Botões">
          <div className="flex flex-wrap gap-2">
            <Button variant="primary">Salvar</Button>
            <Button variant="secondary">Cancelar</Button>
            <Button variant="danger">Excluir</Button>
          </div>
        </Card>
        <Card titulo="Badges">
          <div className="flex gap-2">
            <Badge variant="blue">React</Badge>
            <Badge variant="green">Tailwind</Badge>
          </div>
        </Card>
        <Card titulo="Input">
          <Input label="Nome" placeholder="Digite seu nome" />
        </Card>
        <Card titulo="Alertas">
          <Alert variant="success">Dados salvos com sucesso.</Alert>
          <Alert variant="error">Não foi possível salvar.</Alert>
          <Alert variant="warning">Revise os campos antes de enviar.</Alert>
        </Card>
      </main>
      <footer className="p-4 text-center text-sm text-slate-500">
        Atividade de Engenharia de Software
      </footer>
    </>
  )
}

export default App
