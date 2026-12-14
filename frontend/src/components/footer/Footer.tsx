import { Link } from 'react-router';
import { Newsletter } from './Newsletter';
import { SocialIconsList } from '../widgets/SocialIconsList';
import { BrandLogo } from '../widgets/BrandLogo';
import { websiteData } from '../../data/website';

export function Footer () {
  const { footerRoutes } = websiteData;
  const firstColumn = footerRoutes.slice(0, 3);
  const secondColumn = footerRoutes.slice(3);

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
                    {firstColumn.map((route) => (
                        <li className="nav-item" key={route.url}>
                            <Link className="nav-link fw-bold inter" to={route.url}>{route.label}</Link>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="col-md-3">
                <ul className="list-unstyled mt-5 px-2 py-1 justify-content-center justify-content-md-center align-items-center align-items-md-start d-flex flex-md-column flex-row gap-2">
                    {secondColumn.map((route) => (
                        <li className="nav-item" key={route.url}>
                            <Link className="nav-link fw-bold inter" to={route.url}>{route.label}</Link>
                        </li>
                    ))}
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
