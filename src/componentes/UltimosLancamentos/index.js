import styled from 'styled-components'
import Aranha from '../../imagens/Homem aranha.webp'
import Antes from '../../imagens/Culpa.jpg'
import Super from '../../imagens/Supergirl.jpg'

const lancamentos = [
    { nome: 'Homem Aranha', id: 1, src: Aranha },
    { nome: 'Como era Antes de Você', id: 2, src: Antes },
    { nome: 'Supergirl', id: 4, src: Super }
]
const LancamentosContainer = styled.section`
background-color: #f5f5f5;
padding: 50px 0;
text-align: center;
`
const Titulo = styled.h2`
color: #111;
font-size: 32px;
`
const Filmes = styled.div`
display: flex;
justify-content: center;
gap: 30px;
flex-wrap: wrap;
`
const FilmeCard = styled.div`
background-color: #fff;
width: 180px;
padding: 20px;

border-radius: 10px;
`
const Capa = styled.img`
width: 100px;
`
function UltimosLancamentos() {
    return (
        <LancamentosContainer>
            <Titulo>Novos Lançamentos</Titulo>
            <Filmes>
                {lancamentos.map(filme => (
                    <FilmeCard>
                        <Capa src={filme.src} alt={filme.nome} />
                        <p>{filme.nome}</p>
                    </FilmeCard>
                ))}
            </Filmes>
        </LancamentosContainer>
    )
}
export default UltimosLancamentos