import { useForm } from 'react-hook-form';
import AnimatedHeader from '../widgets/AnimatedHeader';
import { FormFieldset } from '../form/FormFieldset';
import { Newsletter } from './Newsletter';

export interface IFooterProps {
}

type FooterFormType = {
    email: string
}

export function Footer (props: IFooterProps) {
  return (
    <footer id="footer" className="footer-section">
        <Newsletter></Newsletter>
    </footer>
);
}
