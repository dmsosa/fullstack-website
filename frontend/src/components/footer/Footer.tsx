import { useForm } from 'react-hook-form';
import AnimatedHeader from '../widgets/Headings';
import { FormFieldset } from '../form/FormFieldset';
import { Newsletter } from './Newsletter';
import { Navbar } from 'react-bootstrap';
import { SocialIconsList } from '../widgets/SocialIconsList';

export interface IFooterProps {
}

type FooterFormType = {
    email: string
}

export function Footer (props: IFooterProps) {
  return (
    <footer id="footer" className="footer-section">
        <Newsletter></Newsletter>
        <div className="bg-dark color-white">
            <div className="footer-description">
                <h2 className='fs-1'>Una visión independiente para la cultura,</h2>
                <h3 className=''>arquitectura y el día a día.</h3>
            </div>
            <ul className="list-unstyled px-2 py-1 justify-content-center align-items-center d-flex gap-5">
                <li className="nav-item">Inicio</li>
                <li className="nav-item">Contacto</li>
                <li className="nav-item">Quiénes Somos</li>
            </ul>
            <hr className='w-50 mx-auto my-4'/>
            <div className="d-flex flex-column gap-3 justify-content-center align-items-center">
                <SocialIconsList list={["instagram", "twitter"]}></SocialIconsList>
                <p className='body-emphasis'>&#169; 2026, Todos los derechos reservados.</p>
            </div>
        </div>
    </footer>
);
}
