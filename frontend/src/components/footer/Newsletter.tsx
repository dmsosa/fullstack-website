import { useForm } from 'react-hook-form';
import AnimatedHeader from '../widgets/Headings';
import { FormFieldset } from '../form/FormFieldset';

export interface INewsletterProps {
}

type NewsletterFormType = {
    email: string
}

export function Newsletter (props: INewsletterProps) {
    const { register } = useForm<NewsletterFormType>({
        defaultValues: {
            email: ""
        }
    })
  return (
    <div className='bg-body-tertiary'>
      <AnimatedHeader lines={["Pienso,", " luego existo."]} size={1}></AnimatedHeader>
      <p>Nuestras historias favoritas, entregadas en tu portfolio de proyectos.</p>
      <form action="" className='form-group'>
        <FormFieldset
        id="newsletter-email"
        type='email'
        label='Correo electrónico'
        placeholder="Email"
        {...register("email")}
        >
        </FormFieldset>
        <button className="btn btn-info">
            Suscribirse a nuestra newsletter
        </button>
      </form>
      <p className="body-emphasis text-left">Baja automática después de 60 días de inactividad</p>
    </div>
  );
}
