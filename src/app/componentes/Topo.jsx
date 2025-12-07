import Link from "next/link"
import estilos from './Topo.module.css';
export default function Topo() {
    return(
      <header className={estilos.topo_container}>
        <div>
          <img src="/logo.png" alt="logomarca"/>
          <nav>
            <Link className={estilos.link_topo} href='/'>Home</Link>
            <Link className={estilos.link_topo}href='/Sabores'>Sabores</Link>
            <Link className={estilos.link_topo}href='/Sobre'>Sobre</Link>
          </nav>
        </div> 
      </header>
    )
  }