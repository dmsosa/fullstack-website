import { useForm } from 'react-hook-form';
import AnimatedHeader from '../widgets/Headings';
import { FormFieldset } from '../form/FormFieldset';
import { Newsletter } from './Newsletter';
import { Navbar } from 'react-bootstrap';
import { SocialIconsList } from '../widgets/SocialIconsList';
import { Link } from 'react-router';
import { BrandLogo } from '../widgets/BrandLogo';

export interface IFooterProps {
}

type FooterFormType = {
    email: string
}

export function Footer (props: IFooterProps) {
  return (
    <footer id="footer" className="bg-dark text-light container-fluid footer-section p-5">
        <Newsletter></Newsletter>
        <div className="row mt-5">
            <div className="col-md-6">
                <BrandLogo dark={true}></BrandLogo>
                <h2 className='fs-1'>Una visión independiente para la cultura,</h2>
                <h3 className=''>arquitectura y el día a día.</h3>
            </div>
            <div className="col-md-3">
                <ul className="list-unstyled mt-5 px-2 py-1 justify-content-center justify-content-md-center align-items-center align-items-md-start d-flex flex-md-column flex-row gap-2">
                    <li className="nav-item"><Link className="nav-link fw-bold inter" to={'/'}>Inicio</Link></li>
                    <li className="nav-item"><Link className="nav-link fw-bold inter" to={'/socias'}>Encuéntranos</Link></li>
                    <li className="nav-item"><Link className="nav-link fw-bold inter" to={'/contacto'}>Contacto</Link></li>
                </ul>
            </div>
            <div className="col-md-3">
                <ul className="list-unstyled mt-5 px-2 py-1 justify-content-center justify-content-md-center align-items-center align-items-md-start d-flex flex-md-column flex-row gap-2">
                    <li className="nav-item"><Link className="nav-link fw-bold inter" to={'/'}>Noticias</Link></li>
                    <li className="nav-item"><Link className="nav-link fw-bold inter" to={'/socias'}>Quiénes Somos</Link></li>
                    <li className="nav-item"><Link className="nav-link fw-bold inter" to={'/contacto'}>Términos y condiciones</Link></li>
                </ul>
            </div>
            <hr className='w-50 mx-auto my-4'/>
            
            <div className="row">
                <div className="d-flex flex-column gap-3 justify-content-center align-items-center">
                    <SocialIconsList list={["instagram", "twitter"]}></SocialIconsList>
                    <p className='body-emphasis'>&#169; 2026, Todos los derechos reservados.</p>
                </div>
            </div>
        </div>
    </footer>
);
}
