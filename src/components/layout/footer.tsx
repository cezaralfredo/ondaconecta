import { Separator } from '@/components/ui/separator'
import Logo from '@/components/logo'

const Footer = () => {
  return (
    <footer>
      <div className='mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 max-md:flex-col sm:px-6 sm:py-6 md:gap-6 md:py-8 lg:px-8'>
        <a href='/' className='flex items-center'>
          <Logo />
        </a>
        <div className='flex flex-wrap items-center justify-center gap-x-3 gap-y-2 whitespace-nowrap sm:gap-5 text-sm'>
          <a
            href='/categorias'
            className='text-muted-foreground hover:text-foreground opacity-80 transition-opacity duration-300 hover:opacity-100 font-medium'
          >
            Categorias
          </a>
          <a
            href='/ferramentas'
            className='text-muted-foreground hover:text-foreground opacity-80 transition-opacity duration-300 hover:opacity-100'
          >
            Ferramentas Úteis
          </a>
          <a
            href='/quem-somos'
            className='text-muted-foreground hover:text-foreground opacity-80 transition-opacity duration-300 hover:opacity-100'
          >
            Quem Somos
          </a>
          <a
            href='/contato'
            className='text-muted-foreground hover:text-foreground opacity-80 transition-opacity duration-300 hover:opacity-100'
          >
            Contato
          </a>
          <a
            href='/servicos-ia'
            className='text-muted-foreground hover:text-foreground opacity-70 transition-opacity duration-300 hover:opacity-100'
          >
            Soluções de IA
          </a>
          <a
            href='/termos-de-uso'
            className='text-muted-foreground hover:text-foreground opacity-80 transition-opacity duration-300 hover:opacity-100'
          >
            Termos de Uso
          </a>
          <a
            href='/privacidade'
            className='text-muted-foreground hover:text-foreground opacity-80 transition-opacity duration-300 hover:opacity-100'
          >
            Privacidade
          </a>
        </div>
      </div>

      <Separator />

      <div className='mx-auto flex max-w-7xl justify-center px-4 py-8 sm:px-6 lg:px-8'>
        <p className='flex items-center gap-1 text-center font-medium text-balance max-sm:flex-col text-xs sm:text-sm text-muted-foreground'>
          <span>
            {`©${new Date().getFullYear()}`}{' '}
            <a className='hover:underline font-semibold text-foreground' href='/'>
              Onda Conecta
            </a>{' '}
            &{' '}
            <a
              className='hover:underline font-semibold text-foreground'
              href='https://anauedesign.com.br'
              target='_blank'
              rel='noopener noreferrer'
            >
              Anauê Design, Marketing e IA
            </a>
            .
          </span>
          <span> Guias práticos e tecnologia explicada sem enrolação.</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer
