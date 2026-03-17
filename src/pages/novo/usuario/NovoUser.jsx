import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiUrls } from "../../../apiUrls";
import Loading from '../../../components/loading/Loading';
import { createAxiosConfig } from "../../../createAxiosConfig";
import { requestCreate } from "../../../funcoes/requestCreate";
import { requestDados } from "../../../funcoes/requestDados";
import DescriptionHeader from "../../../components/descriptionHeader/DescriptionHeader";


function NovoUser() {
    const [loading, setLoading] = useState(false);
    const navigation = useNavigate();
    const [turmas, setTurmas] = useState([]);
    const [totalRegistros, setTotalRegistros] = useState(0);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const axiosConfig = createAxiosConfig(setLoading);

    const fetchTurmas = async () => {
        requestDados(axiosConfig, apiUrls.turmasUrl, setLoading, setTurmas, setTotalRegistros, setTotalPaginas);
    }

    useEffect(() => {
        fetchTurmas();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const formValues = Object.fromEntries(formData);
        requestCreate(axiosConfig, apiUrls.userUrl, formValues, setLoading, navigation);
    }
    if (loading) {
        return (
            <Loading />
        )
    }
    return (
        <div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', rowGap: 10, width: 500 }}>
                <input
                    type="text"
                    placeholder="Nome"
                    required
                    style={{ padding: 10 }}
                    name="nome" />
                <input
                    type="email"
                    placeholder="Email"
                    required
                    style={{ padding: 10 }}
                    name="email" />
                <input
                    type="number"
                    placeholder="CPF"
                    required
                    style={{ padding: 10 }}
                    name="cpf" />
                <input
                    type="password"
                    placeholder="Senha"
                    required
                    style={{ padding: 10 }}
                    name="senha" />
                <input
                    type="password"
                    placeholder="Senha"
                    required
                    style={{ padding: 10 }}
                    name="confirmar_senha" />
                <input
                    type="text"
                    placeholder="matricula"
                    required
                    style={{ padding: 10 }}
                    name="matricula" />
                <input
                    type="number"
                    placeholder="semestre"
                    required
                    style={{ padding: 10 }}
                    name="semestre" />
                <input
                    type="text"
                    placeholder="RA"
                    required
                    style={{ padding: 10 }}
                    name="ra" />
                <select style={{ padding: 10 }} name="turma_id">
                    <option value="">Selecione a Turma</option>
                    {turmas.map(turma => (
                        <option key={turma.id} value={turma.id}>
                            {turma.nome}
                        </option>
                    ))}
                </select>
                <select style={{ padding: 10 }} name="tipo">
                    <option value={0}>Aluno</option>
                    <option value={1}>Administrador</option>
                </select>
                <button style={{ padding: 10 }}>Cadastrar</button>
            </form>
        </div>
    );
}

export default NovoUser;
