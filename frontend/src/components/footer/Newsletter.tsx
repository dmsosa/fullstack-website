import { useForm } from 'react-hook-form';
import Headings from '../widgets/Headings';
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
    <div className='row pt-5 px-5'>
      <div className="col-12">
      <Headings lines={["Pienso,", " luego existo."]} size={2}></Headings>
      <p>Entérate de todas las novedades que publicamos semanalmente.</p>
      </div>
      <div className="col-6">

      <form action="">
        <FormFieldset
        className='mb-3'
        id="newsletter-email"
        type='email'
        label='Correo electrónico'
        placeholder="Email"
        {...register("email")}
        >
        </FormFieldset>
        <button className="btn btn-primary">
            Suscribirse a nuestra newsletter
        </button>
      </form>
      </div>
    </div>
  );
}
