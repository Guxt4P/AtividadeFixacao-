import { Post } from './components/Post';

function App() {
  return (
    <div style={{ backgroundColor: '#121212', minHeight: '100vh', padding: '20px' }}>
      <header style={{ textAlign: 'center', color: 'white', marginBottom: '40px' }}>
        <h1>Meu Portfólio de Atividades</h1>
        <p>Desenvolvedor: Gustavo Peres</p>
      </header>

      <main>
        <Post 
          image="https://logos-world.net/wp-content/uploads/2020/04/Guns-N-Roses-Logo-700x394.png"
          description="Atividade de Hooks"
          content="Nesta atividade pratiquei o uso de useState para gerenciar curtidas em tempo real do Guns n Rose."
        />
        
        <Post 
          image="https://logos-world.net/wp-content/uploads/2020/06/AC-DC-Logo-700x394.png"
          description="Projeto Layout Responsivo"
          content="Estruturação de componentes React com CSS customizado para diferentes telas do app do AC/DC."
        />
      </main>
    </div>
  );
}

export default App;