'use client';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object().shape({
  nom: yup.string().min(4, "Minimum 4 caractères").required("Nom est requis"),
  email: yup.string().email("Email invalide").required("Email est requis"),
  telephone: yup.string().required("Téléphone est requis"),
  message: yup.string().max(30, "Maximum 30 caractères").required("Message est requis"),
});

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => alert("Message envoyé avec succès !");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block font-semibold">Nom :</label>
        <input {...register("nom")} className="w-full p-2 border rounded-lg" />
        <p className="text-red-500 text-xs">{errors.nom?.message}</p>
      </div>
      <div>
        <label className="block font-semibold">Email :</label>
        <input {...register("email")} className="w-full p-2 border rounded-lg" />
        <p className="text-red-500 text-xs">{errors.email?.message}</p>
      </div>
      <div>
        <label className="block font-semibold">Téléphone :</label>
        <input {...register("telephone")} className="w-full p-2 border rounded-lg" />
        <p className="text-red-500 text-xs">{errors.telephone?.message}</p>
      </div>
      <div>
        <label className="block font-semibold">Message :</label>
        <textarea {...register("message")} className="w-full p-2 border rounded-lg h-24" />
        <p className="text-red-500 text-xs">{errors.message?.message}</p>
      </div>
      <button type="submit" className="w-full bg-secondary text-white py-2 rounded-lg hover:bg-green-700">
        Envoyer
      </button>
    </form>
  );
}