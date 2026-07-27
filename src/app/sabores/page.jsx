
import estilos from './sabores.module.css';
export default function Sabores(){
    return(
        <>
      <main className={estilos.container_principal}>
        <section className={estilos.secao_banner_sabores}>
          <div className={estilos.titulo_banner_sabores}>
            <h1>NOSSOS SABORES</h1>
          </div>
        </section>

        <section className={estilos.secao_sabores}>
          <h2>SABORES DE SORVETE</h2>
          <div className={estilos.container_sorvetes}>
            <div>
              <img src='/sabor-oreo.png' alt="sorbet de oreo" />
              <h3>Sorvete de Oreo</h3>
              <p>Delicioso sorvete sabor Oreo. Uma explosão de sabor.</p>
            </div>
            <div>
              <img src='/sabor-pistache.png' alt="sorbet de pistache" />
              <h3>Sorvete Pistache</h3>
              <p>Cremoso sorvete sabor pistache com pedacinhos de semente.</p>
            </div>
            <div>
              <img src='/sabor-cookies-avela.png' alt="sorbet de cookie com avelã" />
              <h3>Sorvete Cookies & Avelã</h3>
              <p>O nosso melhor sorvete. Você vai adorar o sabor.</p>
            </div>
            <div>
              <img src='/sorbet-kiwi.png' alt="sorbet de kiwi" />
              <h3>Sorvete de Kiwi</h3>
              <p>
                Delicioso e refrescante sorvete sabor kiwi. Rico em vitamina C.
              </p>
            </div>
            <div>
              <img src='/sorbet-morango.png' alt="sorbet de morango" />
              <h3>Sorvete de Morango</h3>
              <p>Sorvete de morango gourmet. Tradicional e saboroso.</p>
            </div>
            <div>
              <img src='/sorbet-limao.png' alt="sorbet de limão siciliano" />
              <h3>Sorvete de Limão Siciliano</h3>
              <p>
                O incrível sorvete gourmet de limão siciliano vai te encantar.
              </p>
            </div>
          </div>
        </section>
      </main>
    </>
    )
}