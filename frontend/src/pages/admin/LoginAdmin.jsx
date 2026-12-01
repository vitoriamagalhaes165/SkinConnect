import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import { api } from '../../api.js';
import { useAuth } from '../../auth.jsx';
import { AuthCasca, CampoIcone } from '../../components/AuthPartes.jsx';

export default function LoginAdmin() {
  const { entrar } = useAuth();
  const navegar = useNavigate();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    setErro('');
    setEnviando(true);

    try {
      const dados = await api.post('/auth/admin/login', {
        email,
        senha
      });

      entrar(dados);
      navegar('/admin');
    } catch (err) {
      setErro(err.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <AuthCasca subtitulo="Acesso administrativo">
      <form onSubmit={enviar} className="space-y-4">

        <CampoIcone
          id="email"
          rotulo="E-mail"
          icone={Mail}
          type="email"
          placeholder="Seu e-mail"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <CampoIcone
          id="senha"
          rotulo="Senha"
          icone={Lock}
          type="password"
          placeholder="Sua senha"
          required
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        {erro && (
          <p className="text-sm text-red-500">{erro}</p>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="w-full rounded-xl bg-black py-3 font-semibold text-white disabled:opacity-50"
        >
          {enviando ? 'Entrando...' : 'Entrar como administradora'}
        </button>

      </form>
    </AuthCasca>
  );
}