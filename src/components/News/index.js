import { Card, CardBody, CardContainer, CardImg, NewsContainer, TextCard, TitleNews } from "./styles";
import epicImg from "./img/epic.jpeg"
import monsterImg from "./img/monster.jpeg"
import microsoftImg from "./img/microsoft.jpeg"

const News = () => {
    return (

    <NewsContainer>
      <TitleNews>Últimas Noticias</TitleNews>
      <CardContainer >
        <Card>
          <CardImg src={epicImg}/>
          <CardBody>
            <TextCard>Epic Games es acusada de violar la "Ley de Privacidad Infantil" y le toca devolver dinero a más de 500.000 jugadores de Fortnite
              Epic Games es acusada de violar la "Ley de Privacidad Infantil" y le toca devolver dinero a más de 500.000 jugadores de Fortnite.
              </TextCard>
            <p><small>Last updated 3 mins ago</small></p>
          </CardBody>
        </Card>
        <Card>
          <CardImg src={monsterImg}/>
          <CardBody>
            <TextCard>La respuesta gratis a Monster Hunter renace, pero lo hace tan mal que se hunde en Steam como de lo peor valorado de la tienda
              La respuesta gratis a Monster Hunter renace, pero lo hace tan mal que se hunde en Steam como de lo peor valorado de la tienda.
              </TextCard>
            <p><small>Last updated 3 mins ago</small></p>
          </CardBody>
        </Card>
        <Card>
          <CardImg src={microsoftImg}/>
          <CardBody>
            <TextCard >Microsoft asegura que necesitas 64 GB de RAM para "disfrutar al máximo" de Flight Simulator 2024 y la prueba es una pantalla de carga de diez minutos
              Microsoft asegura que necesitas 64 GB de RAM para "disfrutar al máximo" de Flight Simulator 2024 y la prueba es una pantalla de carga de diez minutos.
              </TextCard>
            <p><small>Last updated 3 mins ago</small></p>
          </CardBody>
        </Card>
      </CardContainer>
    </NewsContainer>
    )
} 




export default News;